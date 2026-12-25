"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ImagePlus, X } from "lucide-react";
import { AnyImage } from "@/components/any-image";
import type { LeadStatus, Priority } from "@/lib/demo/types";
import { shrink } from "@/lib/shrink";

export function PageHead({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div><h1 className="font-display text-[2.25rem] leading-tight text-ink">{title}</h1><p className="mt-1 max-w-[44rem]">{text}</p></div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </div>
  );
}

export function Panel({ title, note, action, children, className = "" }: { title?: string; note?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-label={title} className={`panel min-w-0 p-5 lg:p-6 ${className}`}>
      {title && <div className="mb-5 flex items-start justify-between gap-4"><div><h2 className="text-[1.0625rem] font-bold text-ink">{title}</h2>{note && <p className="text-sm">{note}</p>}</div>{action}</div>}
      {children}
    </section>
  );
}

const tones: Record<LeadStatus | Priority, string> = { New: "#4a6076", Contacted: "#7a5d3f", "Quote Requested": "#b5832e", "Quote Sent": "#7a6a9c", Won: "#2c6b45", Lost: "#8d887b", High: "#a4401f", Medium: "#b5832e", Low: "#8d887b" };
export const Badge = ({ value }: { value: LeadStatus | Priority }) => (
  <span className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-ink"><span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: tones[value] }} />{value}</span>
);

export const Empty = ({ title, text, children }: { title: string; text: string; children?: ReactNode }) => (
  <div className="panel px-6 py-16 text-center"><h2 className="font-display text-2xl text-ink">{title}</h2><p className="mx-auto mt-2 max-w-md">{text}</p>{children && <div className="mt-6 flex justify-center gap-3">{children}</div>}</div>
);

/** Side panel for editing. Uses a native dialog, so focus and Escape work as people expect. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => { const d = ref.current!; if (!d.open) d.showModal(); document.documentElement.style.overflow = "hidden"; return () => { document.documentElement.style.overflow = ""; }; }, []);
  return (
    <dialog ref={ref} aria-labelledby={id} onClose={onClose} className="sheet w-full overflow-y-auto bg-pearl text-body sm:w-[36rem]">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-body/15 bg-pearl px-6 py-4"><h2 id={id} className="font-display text-2xl text-ink">{title}</h2><button type="button" onClick={() => ref.current?.close()} className="-mr-3 grid size-11 place-items-center text-ink"><X aria-hidden="true" className="size-5" /><span className="sr-only">Close</span></button></div>
      <div className="p-6">{children}</div>
    </dialog>
  );
}

export function Confirm({ title, text, action, onYes, onClose }: { title: string; text: string; action: string; onYes: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current!.open) ref.current!.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className="ask m-auto w-[min(92vw,28rem)] rounded-3xl bg-white p-7 text-body">
      <h2 className="font-display text-2xl text-ink">{title}</h2><p className="mt-2">{text}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-2.5"><button type="button" autoFocus onClick={() => ref.current?.close()} className="abtn">Cancel</button><button type="button" onClick={() => { onYes(); ref.current?.close(); }} className="abtn danger">{action}</button></div>
    </dialog>
  );
}

export function Check({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return <label className="flex cursor-pointer gap-3 py-2"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-ink" /><span><span className="font-medium text-ink">{label}</span>{hint && <span className="block text-sm">{hint}</span>}</span></label>;
}

export type FieldSpec<T> = { key: keyof T & string; label: string; type?: "text" | "textarea" | "number" | "select" | "image" | "list" | "url" | "email" | "tel"; options?: readonly string[]; hint?: string; optional?: boolean };

/** Builds an edit form from a list of fields, with checks and messages. */
export function RecordForm<T extends object>({ initial, spec, submit, onSave, onDirty, cancel }: { initial: T; spec: FieldSpec<T>[]; submit: string; onSave: (v: T) => Promise<unknown> | void; onDirty?: () => void; cancel?: () => void }) {
  const [v, setV] = useState<Record<string, unknown>>(() => ({ ...(initial as Record<string, unknown>), ...Object.fromEntries(spec.map((f) => { const x = initial[f.key]; return [f.key, Array.isArray(x) ? x.join("\n") : x ?? ""]; })) }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const id = useId();
  const set = (k: string, x: unknown) => { setV((o) => ({ ...o, [k]: x })); setErrors((e) => ({ ...e, [k]: "" })); onDirty?.(); };
  const check = () => {
    const e: Record<string, string> = {};
    for (const f of spec) {
      const x = String(v[f.key] ?? "").trim();
      if (!x) { if (!f.optional) e[f.key] = f.type === "image" ? "Add a picture." : `Enter ${f.label.toLowerCase()}.`; continue; }
      if (f.type === "number" && !(Number(x) >= 0 && Number(x) < 1e6)) e[f.key] = "Enter a price in pounds, such as 250.";
      if (f.type === "url" && !/^https:\/\/\S+\.\S+/.test(x)) e[f.key] = "Enter a full address that starts with https://";
      if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x)) e[f.key] = "Enter an email address like name@example.co.uk.";
      if (f.type === "tel" && x.replace(/\D/g, "").length < 10) e[f.key] = "Enter a phone number with its area code.";
    }
    return e;
  };
  return (
    <form
      ref={form} noValidate className="space-y-5"
      onSubmit={async (ev) => {
        ev.preventDefault();
        const e = check();
        setErrors(e);
        const first = spec.find((f) => e[f.key]);
        if (first) return (form.current!.elements.namedItem(first.key) as HTMLElement | null)?.focus();
        setBusy(true);
        const out: Record<string, unknown> = { ...v };
        for (const f of spec) {
          if (f.type === "number") out[f.key] = v[f.key] === "" ? null : Number(v[f.key]);
          else if (f.type === "list") out[f.key] = String(v[f.key]).split("\n").map((s) => s.trim()).filter(Boolean);
          else if (typeof v[f.key] === "string") out[f.key] = (v[f.key] as string).trim();
        }
        await onSave(out as T);
        setBusy(false);
      }}
    >
      {spec.map((f) => {
        const p = { id: `${id}-${f.key}`, name: f.key, className: "input", "aria-invalid": !!errors[f.key], "aria-describedby": errors[f.key] ? `${id}-${f.key}-e` : f.hint ? `${id}-${f.key}-h` : undefined, value: String(v[f.key] ?? ""), onChange: (e: { target: { value: string } }) => set(f.key, e.target.value) };
        return (
          <div key={f.key}>
            <label htmlFor={p.id} className="mb-1.5 block font-semibold text-ink">{f.label}{f.optional && <span className="font-normal text-body"> (optional)</span>}</label>
            {f.type === "textarea" || f.type === "list" ? <textarea {...p} rows={f.type === "list" ? 7 : 4} />
              : f.type === "select" ? <select {...p}><option value="" disabled>Choose one</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
              : f.type === "image" ? <ImageField id={p.id} name={f.key} value={p.value} onChange={(x) => set(f.key, x)} onError={(m) => setErrors((e) => ({ ...e, [f.key]: m }))} />
              : f.type === "number" ? <span className="relative block"><span aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2">£</span><input {...p} inputMode="numeric" className="input !pl-7" /></span>
              : <input {...p} type={f.type === "url" || f.type === "email" || f.type === "tel" ? f.type : "text"} />}
            {f.hint && <p id={`${id}-${f.key}-h`} className="mt-1 text-sm">{f.hint}</p>}
            {errors[f.key] && <p id={`${id}-${f.key}-e`} role="alert" className="mt-1 text-sm font-medium text-[#8a3216]">{errors[f.key]}</p>}
          </div>
        );
      })}
      <div className="flex flex-wrap gap-2.5 pt-2"><button type="submit" disabled={busy} className="abtn main">{submit}</button>{cancel && <button type="button" onClick={cancel} className="abtn">Cancel</button>}</div>
    </form>
  );
}

function ImageField({ id, name, value, onChange, onError }: { id: string; name: string; value: string; onChange: (v: string) => void; onError: (m: string) => void }) {
  const pick = async (f?: File) => {
    if (!f) return;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return onError("Use a JPG, PNG or WebP picture.");
    if (f.size > 12 * 1024 * 1024) return onError("Choose a picture smaller than 12MB.");
    const out = await shrink(f);
    if (out) onChange(out);
    else onError("This picture could not be opened. Try another file.");
  };
  return (
    <div className="flex items-center gap-4">
      {value && <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-mist"><AnyImage src={value} alt="" sizes="128px" /></div>}
      <div className="flex flex-wrap gap-2">
        <span className="abtn relative overflow-hidden has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold"><ImagePlus aria-hidden="true" className="size-4" />{value ? "Replace" : "Upload"}<input id={id} name={name} type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ""; }} className="absolute inset-0 cursor-pointer opacity-0" /></span>
        {value && <button type="button" onClick={() => onChange("")} className="abtn">Remove</button>}
      </div>
    </div>
  );
}
