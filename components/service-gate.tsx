"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useRecords } from "@/lib/demo/live";
import { gbp } from "@/lib/services";

/** Hides a service that was deleted in the demo dashboard on this device. */
export function ServiceGate({ id, children }: { id: string; children: ReactNode }) {
  const saved = useRecords("services");
  return saved && !saved.some((s) => s.id === id) ? null : children;
}
/** Services added in the demo dashboard. They have no page of their own until the site is rebuilt from a real CMS. */
export function AddedServices({ known }: { known: string[] }) {
  const added = useRecords("services")?.filter((s) => !known.includes(s.id)) ?? [];
  if (!added.length) return null;
  return (
    <section aria-label="Added services" className="bg-white py-[clamp(4rem,8vw,8.5rem)]">
      <ul className="wrap grid gap-10 lg:grid-cols-2">
        {added.map((s) => (
          <li key={s.id} className="border-t border-body/25 pt-6">
            <h2 className="font-display text-[clamp(2rem,3vw,3.25rem)] leading-tight text-ink">{s.name}</h2>
            <p className="mt-4 max-w-[34rem]">{s.intro || s.short}</p>
            <p className="mt-5 flex flex-wrap items-center gap-6"><Link href="/request-a-quote" className="btn btn-line">Ask about this</Link>{s.from ? <span>From {gbp(s.from)}</span> : null}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
