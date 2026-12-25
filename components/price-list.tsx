"use client";
import Link from "next/link";
import { prices as base } from "@/lib/content";
import { useRecords } from "@/lib/demo/live";
import { gbp } from "@/lib/services";

export function PriceList() {
  const items = useRecords("prices") ?? base;
  const groups = [...new Set(items.map((p) => p.category))];
  return (
    <div className="space-y-14">
      {groups.map((g) => (
        <section key={g} aria-label={g}>
          <h3 className="mb-4 font-semibold text-slate">{g}</h3>
          <ul className="border-b border-body/25">
            {items.filter((p) => p.category === g).map((p) => (
              <li key={p.id} className="border-t border-body/25">
                <Link href={base.find((b) => b.id === p.id)?.href ?? "/request-a-quote"} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 lg:py-7">
                  <span className="d3 text-ink transition-transform duration-500 ease-crown group-hover:translate-x-3">{p.service}</span>
                  <span className="row-span-2 self-center whitespace-nowrap text-right">
                    <span className="mr-2 text-sm">from</span>
                    <span className="font-display text-[clamp(1.9rem,3.2vw,3.25rem)] leading-none text-ink">{gbp(p.from)}</span>
                  </span>
                  <span className="max-w-md text-[0.9375rem] leading-normal transition-transform duration-500 ease-crown group-hover:translate-x-3">{p.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
