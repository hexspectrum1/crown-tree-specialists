"use client";
import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";
import { ScrollTrigger } from "@/lib/gsap";

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="border-b border-body/25">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className="border-t border-body/25">
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`${id}-${i}`} id={`${id}-b${i}`} onClick={() => setOpen(on ? null : i)} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="d3 text-ink">{f.q}</span>
                <Plus aria-hidden="true" strokeWidth={1.3} className={`size-7 shrink-0 text-slate transition-transform duration-500 ease-crown ${on ? "rotate-[135deg]" : "group-hover:rotate-90"}`} />
              </button>
            </h3>
            <div
              id={`${id}-${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              inert={!on}
              onTransitionEnd={(e) => { if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh(); }}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-crown ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden"><p className="max-w-[62ch] pb-8 pr-10">{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
