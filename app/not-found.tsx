import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteShell>
      <main id="main" tabIndex={-1} className="outline-none">
        <Masthead title={"This path\nends here."} intro="The page you were looking for has moved or never existed." photo="fallenTreePath">
          <div className="flex flex-col gap-3 sm:flex-row"><Link href="/" className="btn btn-main">Go to the homepage</Link><Link href="/services" className="btn btn-line">See our services</Link></div>
        </Masthead>
      </main>
      <Footer />
    </SiteShell>
  );
}
