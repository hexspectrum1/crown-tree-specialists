import { asset } from "@/lib/asset";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { services } from "@/lib/services";
import { legalNav, nav, site } from "@/lib/site";
import { Logo } from "./logo";

const icons: Record<string, React.ReactNode> = {
  Instagram: <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" /></g>,
  Facebook: <path fill="currentColor" d="M13.7 21v-8h2.7l.5-3.3h-3.2V7.6c0-1 .4-1.7 1.8-1.7H17V3.1C16.7 3 15.7 3 14.7 3c-2.6 0-4.3 1.5-4.3 4.300v2.400H7.600V13h2.800v8z" />,
  LinkedIn: <path fill="currentColor" d="M4 9h3.600v11.500H4zM5.8 3.500a2 2 0 1 1 0 4.1 2 2 0 0 1 0-4.100zM10 9h3.400v1.600c.6-1 1.8-1.9 3.5-1.9 3.2 0 4.1 2 4.1 5v6.800h-3.600v-6.100c0-1.5-.2-2.8-1.8-2.8-1.7 0-2 1.3-2 2.700v6.200H10z" />,
};

const half = Math.ceil(services.length / 2);
const service = (s: (typeof services)[number]) => ({ label: s.name, href: `/services/${s.slug}` });
const columns = [
  { title: "Services", links: services.slice(0, half).map(service) },
  { title: "More services", links: services.slice(half).map(service) },
  { title: "Company", links: [{ label: "Home", href: "/" }, ...nav.slice(1), { label: "Request a Quote", href: "/request-a-quote" }] },
];

const picture = (name: string) => ({
  src: asset(`/footer/${name}-1920.webp`),
  srcSet: `${asset(`/footer/${name}-1920.webp`)} 1920w, ${asset(`/footer/${name}-3200.webp`)} 3200w`,
  sizes: "(max-width: 1023px) 1080px, 100vw",
  width: 1600,
  height: 760,
  alt: "",
  loading: "lazy" as const,
  decoding: "async" as const,
});

/** A forest at dusk. The artwork is original: the vector originals are in /design, and public/footer holds
    pre-rendered copies, so the browser never has to draw thousands of needles while scrolling. */
export function Footer() {
  const art = "absolute inset-0 size-full object-cover object-bottom";
  return (
    <footer className="on-dark relative overflow-clip bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[27rem] overflow-hidden bg-[linear-gradient(#fff,#e3ecf0)] sm:h-[32rem] lg:h-[47.5vw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-far {...picture("mountains")} className={art} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...picture("forest")} className={art} />
      </div>

      <div className="wrap relative pb-24 pt-[25rem] sm:pt-[29rem] lg:pt-[37vw] xl:pb-9">
        <div className="grid grid-cols-2 gap-x-8 gap-y-11 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:gap-x-8 lg:gap-y-0 xl:grid-cols-[repeat(3,minmax(0,1fr))_auto_auto] xl:gap-x-12">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title} className="lg:max-xl:row-span-2">
              <h2 className="border-b border-white/70 pb-3 text-[1.125rem] font-bold">{c.title}</h2>
              <ul className="mt-4">
                {c.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1 font-medium transition-colors hover:text-champagne">{l.label}</Link></li>)}
              </ul>
            </nav>
          ))}
          <ul className="flex items-center gap-3.5 max-xl:order-last max-lg:col-span-2 lg:max-xl:col-start-4 lg:max-xl:justify-end xl:self-center">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center rounded-full border-[1.5px] border-white transition-colors duration-300 hover:border-champagne hover:bg-champagne hover:text-ink">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">{icons[s.label]}</svg>
                  <span className="sr-only">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <address className="not-italic max-sm:col-span-2 lg:text-right [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-champagne">
            <h2 className="font-display text-[1.6rem] leading-tight">{site.name}</h2>
            <p className="mt-3 flex items-center gap-2.5 py-1 font-medium lg:flex-row-reverse"><MapPin aria-hidden="true" />{site.city}, {site.country}</p>
            <p><a href={site.phoneHref} className="flex items-center gap-2.5 py-1 font-medium hover:text-champagne lg:flex-row-reverse"><Phone aria-hidden="true" />{site.phone}</a></p>
            <p><a href={`mailto:${site.email}`} className="flex items-center gap-2.5 py-1 font-medium hover:text-champagne lg:flex-row-reverse"><Mail aria-hidden="true" /><span className="min-w-0 break-words">{site.email}</span></a></p>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/25 pt-7 text-sm lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <Link href="/" aria-label={`${site.name}, home`} className="self-start lg:self-center"><Logo /></Link>
          <ul className="flex flex-wrap gap-x-6 font-medium">
            {legalNav.map((n) => <li key={n.href}><Link href={n.href} className="inline-block py-1.5 hover:text-champagne">{n.label}</Link></li>)}
          </ul>
          <p className="text-white/80 lg:max-w-[27rem] lg:text-right">© {new Date().getFullYear()} {site.name}. Demonstration website: contact details, prices, projects and reviews are samples.</p>
        </div>
      </div>
    </footer>
  );
}
