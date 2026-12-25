"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, ChevronDown, ImagePlus, LoaderCircle, X } from "lucide-react";
import { track } from "@/lib/analytics";
import { fileEnquiry } from "@/lib/demo/inbox";
import { PhoneLink } from "@/lib/demo/live";
import { ScrollTrigger, scroller } from "@/lib/gsap";
import { contactMethods, fields, labels, mainServices, MAX_PHOTOS, PHOTO_TYPES, propertyTypes, steps, treeCounts, treeHeights, validate, validatePhotos, type Errors, type Field } from "@/lib/quote";

type Values = Record<Field, string>;
type Shot = { file: File; url: string };
type Done = { kind: "sent" } | { kind: "demo"; id: string; photosKept: boolean };
const empty = Object.fromEntries(fields.map((f) => [f, ""])) as Values;

export function QuoteForm({ services }: { services: { slug: string; name: string }[] }) {
  const [v, setV] = useState<Values>(empty);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [shots, setShots] = useState<Shot[]>([]);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const urls = useRef<string[]>([]);
  const moved = useRef(false);
  const others = services.map((s) => s.name).filter((n) => !mainServices.includes(n));

  // Arriving from a service page preselects that service. Read on the client so the page stays static.
  useEffect(() => {
    const s = services.find((x) => x.slug === new URLSearchParams(location.search).get("service"));
    if (s) setV((old) => (old.service ? old : { ...old, service: s.name }));
  }, [services]);
  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  // Each step starts at its heading, for eyes and for screen readers.
  useEffect(() => {
    ScrollTrigger.refresh();
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const y = root.current!.getBoundingClientRect().top + window.scrollY - 110;
    if (scroller.current) scroller.current.scrollTo(y, { duration: 0.6 });
    else window.scrollTo(0, y);
  }, [step, done]);

  const go = (n: number) => { moved.current = true; setFailed(""); setStep(n); setReached((r) => Math.max(r, n)); };
  const set = (f: Field, value: string) => {
    const next = { ...v, [f]: value };
    setV(next);
    if (errors[f]) setErrors((e) => ({ ...e, [f]: validate(next)[f] }));
  };
  const leave = (f: Field) => { if (v[f]) setErrors((e) => ({ ...e, [f]: validate(v)[f] })); };

  const focusField = (f: Field) => requestAnimationFrame(() => (root.current?.querySelector(`[name="${f}"]`) as HTMLElement | null)?.focus());

  const next = () => {
    const found = validate(v);
    const mine = steps[step].fields.filter((f) => found[f]);
    setErrors((e) => ({ photos: e.photos, ...Object.fromEntries(mine.map((f) => [f, found[f]])) }));
    if (mine.length) return focusField(mine[0]);
    if (step === 0) track("quote_start", { service: v.service });
    track("quote_step", { step: step + 2 });
    go(step + 1);
  };

  const addPhotos = (list: FileList | null) => {
    if (!list?.length) return;
    const files = Array.from(list);
    const problem = validatePhotos([...shots.map((s) => s.file), ...files]);
    setErrors((e) => ({ ...e, photos: problem }));
    if (problem) return;
    setShots((s) => [...s, ...files.map((file) => { const url = URL.createObjectURL(file); urls.current.push(url); return { file, url }; })]);
  };

  const send = async () => {
    const found = validate(v);
    const first = steps.findIndex((s) => s.fields.some((f) => found[f]));
    if (first >= 0) { setErrors(found); return go(first); }
    setBusy(true);
    setFailed("");
    try {
      if (process.env.NEXT_PUBLIC_STATIC !== "1") {
        const body = new FormData();
        fields.forEach((f) => body.set(f, v[f]));
        body.set("website", trap.current?.value ?? "");
        shots.forEach((s) => body.append("photos", s.file));
        const res = await fetch("/api/quote", { method: "POST", body });
        const data = (await res.json().catch(() => ({}))) as { code?: string };
        if (res.ok && data.code === "sent") { track("quote_submit", { service: v.service }); moved.current = true; return setDone({ kind: "sent" }); }
        if (data.code !== "not_configured") throw new Error("delivery");
      }
      // No delivery is connected, so this is a demonstration: file it in this browser and say exactly that.
      const saved = await fileEnquiry(v, shots.map((s) => s.file));
      moved.current = true;
      setDone({ kind: "demo", ...saved });
    } catch (e) {
      setFailed(e instanceof Error && e.message === "delivery" ? "Something went wrong between our site and our inbox. Your answers are still here, so you can try again." : "Your request could not be completed. Check your connection, or allow this site to store data, then try again.");
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => { e.preventDefault(); if (busy) return; if (step < steps.length - 1) next(); else void send(); };
  const restart = () => { setV(empty); setShots([]); setErrors({}); setDone(null); setReached(0); go(0); };

  if (done)
    return (
      <div ref={root} role="status" className="rounded-3xl bg-white p-7 sm:p-10 lg:p-14">
        <span className="grid size-14 place-items-center rounded-full bg-slate text-white"><Check aria-hidden="true" className="size-7" /></span>
        {done.kind === "sent" ? (
          <>
            <h2 ref={heading} tabIndex={-1} className="display d2 mt-7 text-ink outline-none">Request received.</h2>
            <p className="lede mt-5 max-w-[36rem]">Thank you. We have your details and will reply using your preferred contact method. If anything is urgent, call <PhoneLink className="link" />.</p>
          </>
        ) : (
          <>
            <h2 ref={heading} tabIndex={-1} className="display mt-7 text-[clamp(2.1rem,3.6vw,3.75rem)] text-ink outline-none">Your demo enquiry is saved.</h2>
            <p className="mt-3 font-semibold text-ink">Reference {done.id}</p>
            <p className="mt-5 max-w-[38rem]">This is a demonstration website, so nobody has been contacted. No email was sent and no CRM record was created. The enquiry is stored only in this browser, where the demo dashboard can show it.</p>
            {!done.photosKept && <p className="mt-3 max-w-[38rem]">This browser&rsquo;s storage is nearly full, so the photographs were left out.</p>}
            <p className="mt-3 max-w-[38rem] text-sm">On a live site, this step sends the enquiry to a secure server.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`/admin/leads?lead=${done.id}`} className="btn btn-main">See it in the dashboard</Link>
              <button type="button" onClick={restart} className="btn btn-line">Start another</button>
            </div>
          </>
        )}
      </div>
    );

  const props = (f: Field) => ({
    id: `q-${f}`, name: f, value: v[f], className: "field", "aria-invalid": !!errors[f], "aria-describedby": errors[f] ? `q-${f}-error` : f === "description" ? "q-description-hint" : undefined,
    onChange: (e: { target: { value: string } }) => set(f, e.target.value), onBlur: () => { if (f === "postcode") setV((o) => ({ ...o, postcode: o.postcode.trim().toUpperCase() })); leave(f); },
  });
  const choice = "flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl border border-body/35 px-5 py-3 font-semibold text-ink transition-colors hover:border-slate has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-gold";
  const radio = (f: Field, value: string) => <input type="radio" name={f} value={value} checked={v[f] === value} onChange={() => set(f, value)} aria-describedby={errors[f] ? `q-${f}-error` : undefined} className="sr-only" />;
  const pick = (f: Field, options: string[]) => (
    <span className="relative block">
      <select {...props(f)} className="field appearance-none pr-10"><option value="" disabled>Choose one</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
      <ChevronDown aria-hidden="true" strokeWidth={1.5} className="pointer-events-none absolute right-1 top-1/2 size-5 -translate-y-1/2" />
    </span>
  );
  const last = step === steps.length - 1;

  return (
    <div ref={root}>
      <ol aria-label="Progress" className="grid grid-cols-5 gap-2 sm:gap-3">
        {steps.map((s, i) => {
          const state = i === step ? "current" : i < step ? "done" : "todo";
          return (
            <li key={s.short} aria-current={i === step ? "step" : undefined}>
              <button type="button" disabled={i > reached || i === step} onClick={() => (i < step ? go(i) : next())} className="group block w-full pb-1 text-left disabled:cursor-default">
                <span className="block h-1 overflow-hidden bg-body/20"><span className={`block h-full origin-left bg-gold transition-transform duration-700 ease-crown ${state === "todo" ? "scale-x-0" : ""}`} /></span>
                <span className={`mt-2.5 block text-[0.8125rem] font-semibold sm:text-[0.9375rem] ${state === "todo" ? "text-body" : "text-ink"} ${i < step ? "group-hover:underline" : ""}`}><span className="max-sm:hidden">{i + 1}. </span>{s.short}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <form noValidate onSubmit={submit} className="mt-10 lg:mt-14">
        <p className="text-[0.9375rem]">Step {step + 1} of {steps.length}</p>
        <h2 ref={heading} tabIndex={-1} className="mt-1 font-display text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.08] text-ink outline-none">{steps[step].title}</h2>

        <div key={step} className="step-in mt-8 lg:mt-10">
          {step === 0 && (
            <fieldset>
              <legend className="sr-only">Service required</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {mainServices.map((m) => <label key={m} className={choice}>{radio("service", m)}{m}</label>)}
              </div>
              <div className="mt-8 max-w-md">
                <label htmlFor="q-other" className="text-[0.9375rem] font-semibold text-ink">Something else</label>
                <span className="relative block">
                  <select id="q-other" value={v.service && !mainServices.includes(v.service) ? v.service : ""} onChange={(e) => set("service", e.target.value)} className="field appearance-none pr-10">
                    <option value="" disabled>More services</option>
                    {[...others, "Not sure"].map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" strokeWidth={1.5} className="pointer-events-none absolute right-1 top-1/2 size-5 -translate-y-1/2" />
                </span>
              </div>
              <ErrorText id="service" text={errors.service} />
              {v.service === "Emergency Tree Work" && <p className="mt-6 border-l-4 border-gold pl-5"><strong className="text-ink">Tree down or about to fall?</strong> Keep well away and call <PhoneLink className="font-semibold underline underline-offset-4" /> instead. If a power line is involved, call 105. If anyone is hurt, call 999.</p>}
            </fieldset>
          )}

          {step === 1 && (
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <Row f="postcode" errors={errors}><input {...props("postcode")} autoComplete="postal-code" autoCapitalize="characters" /></Row>
              <Row f="property" errors={errors}>{pick("property", propertyTypes)}</Row>
              <Row f="trees" errors={errors}>{pick("trees", treeCounts)}</Row>
              <Row f="height" errors={errors} hint="A two-storey house is about 8 metres to the roof ridge.">{pick("height", treeHeights)}</Row>
              <Row f="description" errors={errors} wide hint="Where the tree stands, what is near it, and what you would like to happen."><textarea {...props("description")} rows={5} maxLength={3000} className="field resize-y" /></Row>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <Row f="name" errors={errors} wide><input {...props("name")} autoComplete="name" /></Row>
              <Row f="email" errors={errors}><input {...props("email")} type="email" inputMode="email" autoComplete="email" /></Row>
              <Row f="phone" errors={errors}><input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" /></Row>
              <fieldset className="sm:col-span-2">
                <legend className="text-[0.9375rem] font-semibold text-ink">{labels.contact}</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">{contactMethods.map((m) => <label key={m} className={choice}>{radio("contact", m)}{m}</label>)}</div>
                <ErrorText id="contact" text={errors.contact} />
              </fieldset>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="max-w-[38rem]">Optional, but useful. Show the whole tree with something for scale, the base of the trunk, and what stands underneath. Up to {MAX_PHOTOS} photographs, 8MB each: JPG, PNG, WebP or HEIC.</p>
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
                {shots.map((s, i) => (
                  <div key={s.url} className="relative aspect-square overflow-hidden rounded-2xl bg-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.url} alt={s.file.name} className="size-full object-cover text-xs" />
                    <button type="button" onClick={() => { setShots(shots.filter((_, k) => k !== i)); setErrors((e) => ({ ...e, photos: undefined })); }} className="absolute right-0 top-0 grid size-11 place-items-center bg-ink text-pearl"><X aria-hidden="true" className="size-4" /><span className="sr-only">Remove {s.file.name}</span></button>
                  </div>
                ))}
                {shots.length < MAX_PHOTOS && (
                  <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addPhotos(e.dataTransfer.files); }} className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-body/60 p-3 text-center text-[0.9375rem] font-semibold text-ink transition-colors hover:border-slate hover:bg-champagne/30 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-gold">
                    <ImagePlus aria-hidden="true" strokeWidth={1.4} className="size-8" />Add photographs
                    <input type="file" name="photos" multiple accept={PHOTO_TYPES.join(",")} aria-describedby={errors.photos ? "q-photos-error" : undefined} onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} className="sr-only" />
                  </label>
                )}
              </div>
              <ErrorText id="photos" text={errors.photos} />
            </div>
          )}

          {last && (
            <div>
              {steps.slice(0, 3).map((s, i) => (
                <section key={s.short} aria-label={s.short} className="border-t border-body/25 py-6">
                  <div className="flex items-baseline justify-between gap-6"><h3 className="d3 text-ink">{s.short}</h3><button type="button" onClick={() => go(i)} className="link text-ink">Change<span className="sr-only"> {s.short.toLowerCase()}</span></button></div>
                  <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {s.fields.map((f) => <div key={f} className={f === "description" ? "sm:col-span-2" : ""}><dt className="text-sm">{labels[f]}</dt><dd className="whitespace-pre-line break-words font-semibold text-ink">{v[f]}</dd></div>)}
                  </dl>
                </section>
              ))}
              <section aria-label="Photos" className="border-y border-body/25 py-6">
                <div className="flex items-baseline justify-between gap-6"><h3 className="d3 text-ink">Photos</h3><button type="button" onClick={() => go(3)} className="link text-ink">Change<span className="sr-only"> photos</span></button></div>
                {shots.length ? <ul className="mt-4 flex flex-wrap gap-3">{shots.map((s) => <li key={s.url} className="size-20 overflow-hidden rounded-xl bg-mist">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={s.url} alt={s.file.name} className="size-full object-cover text-xs" /></li>)}</ul> : <p className="mt-2">None added.</p>}
              </section>
              <p className="mt-6 max-w-[40rem] text-sm"><strong className="text-ink">Demonstration form.</strong> Unless this site has been connected to a secure server, your enquiry is saved only in this browser and is not sent to anyone. Read the <Link href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link>.</p>
            </div>
          )}
        </div>

        <div aria-hidden="true" className="absolute -left-[999rem]"><label>Leave this empty<input ref={trap} name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {failed && <p role="alert" className="mt-8 border-l-4 border-[#8a3216] bg-white p-5 font-medium text-ink">{failed}</p>}

        <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
          {step > 0 && <button type="button" onClick={() => go(step - 1)} className="btn btn-line">Back</button>}
          <button type="submit" disabled={busy} className="btn btn-main sm:min-w-56">{busy ? <><LoaderCircle aria-hidden="true" className="size-5 animate-spin" />One moment</> : last ? "Submit my enquiry" : step === 3 && !shots.length ? "Continue without photos" : "Continue"}</button>
        </div>
      </form>
    </div>
  );
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  return text ? <p id={`q-${id}-error`} role="alert" className="mt-2 text-[0.9375rem] font-medium text-[#8a3216]">{text}</p> : null;
}
function Row({ f, errors, wide, hint, children }: { f: Field; errors: Errors; wide?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`q-${f}`} className="text-[0.9375rem] font-semibold text-ink">{labels[f]}</label>
      {hint && <p id={`q-${f}-hint`} className="text-sm">{hint}</p>}
      {children}
      <ErrorText id={f} text={errors[f]} />
    </div>
  );
}
