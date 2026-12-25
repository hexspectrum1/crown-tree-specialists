import type { Metadata } from "next";
import Link from "next/link";
import { Masthead } from "@/components/masthead";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Masthead title={"This path\nends here."} intro="The page you were looking for has moved or never existed." photo="fallenTreePath">
      <div className="flex flex-col gap-3 sm:flex-row"><Link href="/" className="btn btn-main">Go to the homepage</Link><Link href="/services" className="btn btn-glass glass">See our services</Link></div>
    </Masthead>
  );
}
