import Link from "next/link";
import { gbp } from "@/lib/services";
import { prices } from "@/lib/content";

export function PriceList({ featured }: { featured?: boolean }) {
  return (
    <ul data-stagger className="border-b border-body/25">
      {prices.filter((p) => !featured || p.featured).map((p) => (
        <li key={p.service} className="border-t border-body/25">
          <Link href={p.href} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 transition-colors duration-300 hover:bg-champagne/25 lg:py-7">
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
  );
}
