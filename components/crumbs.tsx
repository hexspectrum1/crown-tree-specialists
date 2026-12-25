import Link from "next/link";
import { JsonLd } from "./json-ld";
import { crumbs } from "@/lib/seo";

/** Visible trail plus the matching BreadcrumbList. The last item is the current page. */
export function Crumbs({ items }: { items: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return (
    <nav aria-label="Breadcrumb" className="fade-in mb-6 text-[0.9375rem]">
      <ol className="flex flex-wrap items-center gap-x-2.5">
        {all.map(([name, path], i) => (
          <li key={path} className="flex items-center gap-x-2.5">
            {i > 0 && <span aria-hidden="true" className="text-pearl/50">/</span>}
            {i < all.length - 1 ? <Link href={path} className="py-1.5 text-pearl/85 underline-offset-4 hover:text-champagne hover:underline">{name}</Link> : <span aria-current="page" className="py-1.5 text-champagne">{name}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={crumbs(all)} />
    </nav>
  );
}
