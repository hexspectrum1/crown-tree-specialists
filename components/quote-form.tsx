"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown, ImagePlus, LoaderCircle, X } from "lucide-react";
import { ScrollTrigger } from "@/lib/gsap";
import { contactMethods, fields, MAX_PHOTOS, PHOTO_TYPES, propertyTypes, treeCounts, treeHeights, validate, validatePhotos, type Errors, type Field } from "@/lib/quote";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "not_configured" | "failed";
type Shot = { file: File; url: string };

export function QuoteForm({ services }: { services: { slug: string; name: string }[] }) {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [shots, setShots] = useState<Shot[]>([]);
  const urls = useRef<string[]>([]);

  // Arriving from a service page preselects that service. Read on the client so the page stays static.
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("service");
    const s = services.find((x) => x.slug === slug);
    const el = form.current?.elements.namedItem("service") as HTMLSelectElement | null;
    if (s && el && !el.value) el.value = s.name;
  }, [services]);

  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);
  useEffect(() => {
    if (status !== "idle" && status !== "sending") result.current?.focus();
    ScrollTrigger.refresh();
  }, [status]);

  const read = () => {
    const d = new FormData(form.current!);
    return Object.fromEntries(fields.map((f) => [f, String(d.get(f) ?? "")])) as Record<Field, string>;
  };

  // Check a field when it is left, and clear its message as soon as it is fixed.
  const check = (name: string) => {
    if (!(fields as readonly string[]).includes(name)) return;
    const f = name as Field;
    setErrors((e) => ({ ...e, [f]: validate(read())[f] }));
  };

  const addPhotos = (list: FileList | null) => {
    if (!list?.length) return;
    const next = [...shots.map((s) => s.file), ...Array.from(list)];
    const problem = validatePhotos(next);
    setErrors((e) => ({ ...e, photos: problem }));
    if (problem) return;
    setShots((s) => [...s, ...Array.from(list).map((file) => { const url = URL.createObjectURL(file); urls.current.push(url); return { file, url }; })]);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(read());
    setErrors((prev) => ({ ...found, photos: prev.photos }));
    const first = fields.find((f) => found[f]);
    if (first) {
      const el = form.current!.elements.namedItem(first);
      ((el instanceof RadioNodeList ? el[0] : el) as HTMLElement | null)?.focus();
      return;
    }
    const body = new FormData(form.current!);
    body.delete("photos");
    shots.forEach((s) => body.append("photos", s.file));
    // The static copy on GitHub Pages has no server to receive anything, so say so.
    if (process.env.NEXT_PUBLIC_STATIC === "1") return setStatus("not_configured");
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { code?: string; errors?: Errors };
      if (res.ok && data.code === "sent") setStatus("sent");
      else if (data.code === "not_configured") setStatus("not_configured");
      else if (data.code === "invalid" && data.errors) { setErrors(data.errors); setStatus("idle"); }
      else setStatus("failed");
    } catch {
      setStatus("failed");
    }
  };

  const mailto = () => {
    const v = form.current ? read() : null;
    const body = v ? fields.map((f) => `${labels[f]}: ${v[f]}`).join("\n") : "";
    return `mailto:${site.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(body)}`;
  };

  if (status === "sent")
    return (
      <div ref={result} tabIndex={-1} role="status" className="border-t-2 border-gold pt-8 outline-none">
        <h2 className="display d2 text-ink">Request received.</h2>
        <p className="lede mt-5 max-w-[36rem]">Thank you. We have your details and will reply using your preferred contact method. If anything is urgent, call <a href={site.phoneHref} className="link">{site.phone}</a>.</p>
      </div>
    );

  const props = (f: Field) => ({ id: f, name: f, "aria-invalid": !!errors[f], "aria-describedby": errors[f] ? `${f}-error` : undefined, className: "field" });
  const group = "grid gap-x-10 gap-y-8 sm:grid-cols-2";
  return (
    <form ref={form} noValidate onSubmit={submit} onBlur={(e) => { const t = e.target as unknown as HTMLInputElement; if (t.value || errors[t.name as Field]) check(t.name); }} onChange={(e) => { const t = e.target as unknown as HTMLInputElement; if (errors[t.name as Field]) check(t.name); }} className="space-y-16">
      <fieldset>
        <legend className="font-display text-[2rem] leading-tight text-ink">About you</legend>
        <div className={`mt-8 ${group}`}>
          <Row f="name" errors={errors}><input {...props("name")} autoComplete="name" /></Row>
          <Row f="email" errors={errors}><input {...props("email")} type="email" inputMode="email" autoComplete="email" /></Row>
          <Row f="phone" errors={errors}><input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" /></Row>
          <Row f="postcode" errors={errors}><input {...props("postcode")} autoComplete="postal-code" autoCapitalize="characters" /></Row>
          <Row f="property" errors={errors}><Select {...props("property")} options={propertyTypes} /></Row>
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-[2rem] leading-tight text-ink">About the work</legend>
        <div className={`mt-8 ${group}`}>
          <Row f="service" errors={errors} wide><Select {...props("service")} options={[...services.map((s) => s.name), "Not sure"]} /></Row>
          <Row f="trees" errors={errors}><Select {...props("trees")} options={treeCounts} /></Row>
          <Row f="height" errors={errors}><Select {...props("height")} options={treeHeights} /></Row>
          <Row f="description" errors={errors} wide hint="Where the tree stands, what is near it, and what you would like to happen.">
            <textarea {...props("description")} aria-describedby={errors.description ? "description-error" : "description-hint"} rows={5} maxLength={3000} className="field resize-y" />
          </Row>
          <div className="sm:col-span-2">
            <p id="photos-label" className="text-[0.9375rem] font-semibold">Photos <span className="font-normal">(optional, up to {MAX_PHOTOS})</span></p>
            <div className="mt-3 flex flex-wrap gap-3">
              {shots.map((s, i) => (
                <div key={s.url} className="relative size-28 bg-mist/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.url} alt={s.file.name} className="size-full object-cover text-xs" />
                  <button type="button" onClick={() => { setShots(shots.filter((_, k) => k !== i)); setErrors((e) => ({ ...e, photos: undefined })); }} className="absolute right-0 top-0 grid size-11 place-items-center bg-ink text-pearl">
                    <X aria-hidden="true" className="size-4" /><span className="sr-only">Remove {s.file.name}</span>
                  </button>
                </div>
              ))}
              {shots.length < MAX_PHOTOS && (
                <label className="flex size-28 cursor-pointer flex-col items-center justify-center gap-2 border border-body/45 text-sm font-semibold text-ink transition-colors hover:bg-champagne/30 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-gold">
                  <ImagePlus aria-hidden="true" strokeWidth={1.4} className="size-7" />
                  Add photos
                  <input type="file" name="photos" multiple accept={PHOTO_TYPES.join(",")} aria-describedby={errors.photos ? "photos-error" : undefined} onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} className="sr-only" />
                </label>
              )}
            </div>
            <ErrorText id="photos" text={errors.photos} />
          </div>
        </div>
      </fieldset>

      <fieldset aria-describedby={errors.contact ? "contact-error" : undefined}>
        <legend className="font-display text-[2rem] leading-tight text-ink">How should we reply?</legend>
        <div className="mt-6 flex flex-wrap gap-3">
          {contactMethods.map((m) => (
            <label key={m} className="flex min-h-14 cursor-pointer items-center border border-body/45 px-6 font-medium transition-colors hover:bg-champagne/30 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-pearl has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-gold">
              <input type="radio" name="contact" value={m} className="sr-only" />{m}
            </label>
          ))}
        </div>
        <ErrorText id="contact" text={errors.contact} />
      </fieldset>

      <div aria-hidden="true" className="absolute -left-[999rem]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <div>
        <button type="submit" disabled={status === "sending"} className="btn btn-main w-full sm:w-auto">
          {status === "sending" ? <><LoaderCircle aria-hidden="true" className="size-5 animate-spin" />Sending your request</> : "Request my free quote"}
        </button>
        <p className="mt-4 max-w-[36rem] text-sm">We use these details only to reply to your enquiry. See our <a href={asset("/privacy-policy")} className="underline underline-offset-2">Privacy Policy</a>.</p>
        {(status === "not_configured" || status === "failed") && (
          <div ref={result} tabIndex={-1} role="alert" className="mt-8 border-l-2 border-gold bg-white p-6 outline-none lg:p-8">
            <h2 className="d3 text-ink">Your request has not been sent</h2>
            <p className="mt-3 max-w-[36rem]">{status === "not_configured" ? "This is a demonstration website and its form is not connected to an inbox yet. Your details have not been sent or stored." : "Something went wrong between our site and our inbox. Your answers are still here, so you can try again."}</p>
            <p className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
              <a href={site.phoneHref} className="link text-ink">Call {site.phone}</a>
              <a href={mailto()} className="link text-ink">Email these details instead</a>
            </p>
          </div>
        )}
      </div>
    </form>
  );
}

const labels: Record<Field, string> = {
  name: "Full name", email: "Email", phone: "Phone", postcode: "Postcode", property: "Property type", service: "Service required",
  trees: "Number of trees", height: "Approximate tree height", description: "Description of work", contact: "Preferred contact method",
};

function ErrorText({ id, text }: { id: string; text?: string }) {
  return text ? <p id={`${id}-error`} className="mt-2 text-[0.9375rem] font-medium text-[#8a3216]">{text}</p> : null;
}

function Row({ f, errors, wide, hint, children }: { f: Field; errors: Errors; wide?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={f} className="text-[0.9375rem] font-semibold">{labels[f]}</label>
      {hint && <p id={`${f}-hint`} className="text-sm">{hint}</p>}
      {children}
      <ErrorText id={f} text={errors[f]} />
    </div>
  );
}

function Select({ options, className, ...rest }: { options: string[]; id: string; name: string; className: string }) {
  return (
    <span className="relative block">
      <select {...rest} defaultValue="" className={`${className} appearance-none pr-10`}>
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown aria-hidden="true" strokeWidth={1.5} className="pointer-events-none absolute right-1 top-1/2 size-5 -translate-y-1/2" />
    </span>
  );
}
