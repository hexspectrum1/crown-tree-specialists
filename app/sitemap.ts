import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { address } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), "/pricing", "/our-work", ...projects.map((p) => `/our-work/${p.slug}`), "/service-areas", "/contact", "/request-a-quote", "/privacy-policy", "/cookie-policy", "/terms"];
  return paths.map((p) => ({ url: address(p) }));
}
