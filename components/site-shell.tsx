import type { ReactNode } from "react";
import { businessSchema, websiteSchema } from "@/lib/seo";
import { Analytics } from "./analytics";
import { EditNotice } from "./edit-notice";
import { Header } from "./header";
import { JsonLd } from "./json-ld";
import { SmoothScroll } from "./smooth-scroll";

/** Everything the public pages share. The admin area does not use it, so it carries no scroll effects. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[70] -translate-y-24 bg-pearl px-5 py-3 font-semibold text-ink focus:translate-y-0">Skip to content</a>
      <Header />
      {children}
      <EditNotice />
      <SmoothScroll />
      <Analytics />
      <JsonLd data={businessSchema()} />
      <JsonLd data={websiteSchema()} />
    </>
  );
}
