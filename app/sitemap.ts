import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { address } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), "/pricing", "/our-work", "/contact", "/request-a-quote", "/privacy-policy", "/cookie-policy", "/terms"];
  return paths.map((p) => ({ url: address(p) }));
}
