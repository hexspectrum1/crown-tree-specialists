import { configuredCrm, deliverToCrm } from "@/lib/crm/deliver";
import { fields, validate, validatePhotos, type Field } from "@/lib/quote";

export const runtime = "nodejs";

/**
 * Receives a quotation request and delivers it by email (Resend) or webhook, and to a CRM when one is set up.
 * With none configured it answers 503 "not_configured", so the form never claims a delivery that did not happen.
 */
export async function POST(req: Request) {
  // 5 photos of 8MB plus the text fields.
  if (Number(req.headers.get("content-length") ?? 0) > 42 * 1024 * 1024) return Response.json({ code: "too_large" }, { status: 413 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ code: "bad_request" }, { status: 400 });
  }

  const values = Object.fromEntries(fields.map((f) => [f, String(form.get(f) ?? "").trim()])) as Record<Field, string>;
  const photos = form.getAll("photos").filter((x): x is File => x instanceof File && x.size > 0);
  const errors = validate(values);
  const photoError = validatePhotos(photos);
  if (photoError) errors.photos = photoError;
  if (Object.keys(errors).length) return Response.json({ code: "invalid", errors }, { status: 422 });

  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL, QUOTE_WEBHOOK_URL } = process.env;
  const canEmail = RESEND_API_KEY && QUOTE_TO_EMAIL && QUOTE_FROM_EMAIL;
  const crm = configuredCrm();
  if (!canEmail && !QUOTE_WEBHOOK_URL && !crm) return Response.json({ code: "not_configured" }, { status: 503 });

  // Honeypot: people never see this field. Drop the message without telling the bot why.
  if (form.get("website")) return Response.json({ code: "rejected" }, { status: 400 });

  try {
    let res: globalThis.Response | undefined;
    if (canEmail) {
      const attachments = await Promise.all(photos.map(async (p) => ({ filename: p.name.replace(/[^\w.-]+/g, "_"), content: Buffer.from(await p.arrayBuffer()).toString("base64") })));
      res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: QUOTE_FROM_EMAIL,
          to: [QUOTE_TO_EMAIL],
          reply_to: values.email,
          subject: `Quote request: ${values.service.replace(/[\r\n]+/g, " ")}, ${values.postcode.toUpperCase()}`,
          text: fields.map((f) => `${f}: ${values[f]}`).join("\n"),
          attachments,
        }),
        signal: AbortSignal.timeout(25_000),
      });
    } else if (QUOTE_WEBHOOK_URL) {
      const out = new FormData();
      fields.forEach((f) => out.set(f, values[f]));
      photos.forEach((p) => out.append("photos", p, p.name));
      res = await fetch(QUOTE_WEBHOOK_URL, { method: "POST", body: out, signal: AbortSignal.timeout(25_000) });
    }
    if (res && !res.ok) throw new Error(`Delivery responded ${res.status}`);
    if (crm) {
      const lead = { ...values, source: "Website form", status: "New" };
      // Once the inbox has the enquiry, a CRM fault must not make the customer send it twice. Log it instead.
      if (res) await deliverToCrm(crm, lead).catch((e) => console.error("CRM delivery failed:", e instanceof Error ? e.message : e));
      else await deliverToCrm(crm, lead);
    }
    return Response.json({ code: "sent" });
  } catch (err) {
    console.error("Quote delivery failed:", err instanceof Error ? err.message : err);
    return Response.json({ code: "delivery_failed" }, { status: 502 });
  }
}
