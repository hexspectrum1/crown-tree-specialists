import type { Metadata } from "next";
import type { Faq } from "./content";
import type { Service } from "./services";
import { site } from "./site";

const OG = { url: `${site.url}/og.jpg`, width: 1200, height: 630, alt: "Arborist cutting a large limb in a mature tree" };

/** Full address, with the closing slash GitHub Pages serves pages under. */
export const address = (path: string) => `${site.url}${path === "/" ? "" : path}${process.env.NEXT_PUBLIC_STATIC === "1" ? "/" : ""}`;

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: address(path) },
    openGraph: { type: "website", locale: "en_GB", siteName: site.name, url: address(path), title, description, images: [OG] },
    twitter: { card: "summary_large_image", title, description, images: [OG.url] },
  };
}

const id = `${site.url}/#business`;

/** Both types are LocalBusiness, and therefore Organization, subtypes. schema.org has no TreeService type. No ratings: there are no real reviews yet. */
export const businessSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["HomeAndConstructionBusiness", "ProfessionalService"],
  "@id": id,
  name: site.name,
  description: "Tree removal, tree surgery, crown reduction, pruning, stump grinding and commercial tree care.",
  url: address("/"),
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/og.jpg`,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "GB" },
  areaServed: [site.city, ...site.areas].map((name) => ({ "@type": "Place", name })),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
  ],
});

export const websiteSchema = () => ({
  "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, url: address("/"), name: site.name, inLanguage: "en-GB", publisher: { "@id": id },
});

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  serviceType: s.name,
  description: s.seoDescription,
  url: address(`/services/${s.slug}`),
  provider: { "@id": id },
  areaServed: [site.city, ...site.areas].map((name) => ({ "@type": "Place", name })),
  ...(s.from && { offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: s.from, priceCurrency: "GBP" } } }),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: address(path) })),
});
