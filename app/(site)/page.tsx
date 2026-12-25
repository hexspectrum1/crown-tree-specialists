import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compare } from "@/components/compare";
import { HeroFilm } from "@/components/home/hero-film";
import { Testimonials } from "@/components/testimonials";
import { prices } from "@/lib/content";
import { Areas, Live, PhoneLink } from "@/lib/demo/live";
import { photos, type PhotoKey } from "@/lib/photos";
import { getProject } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { gbp, getService, services } from "@/lib/services";
import { site } from "@/lib/site";

const title = `Tree Surgeon Bristol | ${site.name}`;
const meta = pageMeta("/", title, "Tree surgeon in Bristol for tree removal, tree surgery, crown reduction and stump grinding. Careful work, tidy sites and free written quotations.");
export const metadata: Metadata = { ...meta, title: { absolute: title } };

const cards: { slug: string; photo: PhotoKey; className: string; frame: string; sizes: string }[] = [
  { slug: "tree-removal", photo: "filmLowering", className: "sm:col-span-2 lg:col-span-7", frame: "aspect-[4/3] lg:aspect-auto lg:h-[33rem]", sizes: "(max-width: 1023px) 92vw, 54vw" },
  { slug: "tree-surgery", photo: "surgeonInOakChainsaw", className: "lg:col-span-5", frame: "aspect-[4/3] lg:aspect-auto lg:h-[33rem]", sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 38vw" },
  { slug: "crown-reduction", photo: "crownCutBlueSky", className: "lg:col-span-4", frame: "aspect-[4/3]", sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw" },
  { slug: "stump-grinding", photo: "stumpGrinderOperator", className: "lg:col-span-4", frame: "aspect-[4/3]", sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw" },
  { slug: "hedge-cutting", photo: "hedgeTrimmerTopiary", className: "lg:col-span-4", frame: "aspect-[4/3]", sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw" },
];

const promises = [
  { title: "Assessed first", text: "We study the tree, the site and the people around it before a saw starts." },
  { title: "Priced in writing", text: "You get a clear quotation that says what is included, and what is not." },
  { title: "Protections checked", text: "We look into preservation orders and conservation areas before booking work." },
  { title: "Left tidy", text: "Branches chipped, timber dealt with, lawn raked. Then we walk it with you." },
];

// Every figure is a plain fact about this website's content, not a claim about trading history.
const figures = [
  { n: services.length, label: "tree services, from one hedge to a crane-assisted removal" },
  { n: site.areas.length, label: "towns and neighbourhoods covered around Bristol and Bath" },
  { n: 7, label: "stages in a full removal, from first climb to ground-out stump" },
  { n: 6, label: "weeks' notice we allow for trees in a conservation area" },
];

const guide = ["medium-removal", "crown-reduction", "stump"].map((id) => prices.find((p) => p.id === id)!);
const feature = getProject("crane-lift-over-the-roofline")!;
const more = ["platform-reduction-by-the-road", "winter-pollards-on-a-terrace", "canopy-over-the-tiles"].map((s) => getProject(s)!);

export default function Home() {
  const garden = photos.oakCanopyLookingUp;
  return (
    <>
      <HeroFilm />

      <section id="services" aria-labelledby="services-title" className="bg-pearl pb-[clamp(4.5rem,9vw,9rem)] pt-[clamp(3rem,6vw,6rem)]">
        <div className="wrap">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h2 id="services-title" data-split className="display d2 text-ink lg:col-span-8">
              <span className="block">We care for trees.</span>
              <span className="block">We respect their environment.</span>
            </h2>
            <p className="max-w-md lg:col-span-4">Tree care for homes and businesses across {site.city}. We remove what has become unsafe, and keep the rest healthy and in proportion.</p>
          </div>

          <ul data-cards className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
            {cards.map((c) => {
              const s = getService(c.slug)!;
              return (
                <li key={c.slug} className={c.className}>
                  <Link href={`/services/${c.slug}`} className="group block">
                    <div data-pic className={`relative overflow-hidden rounded-3xl lg:rounded-[2rem] bg-mist ${c.frame}`}>
                      <div className="absolute inset-0">
                        <Image src={photos[c.photo].src} alt={photos[c.photo].alt} fill quality={82} placeholder="blur" sizes={c.sizes} className="object-cover transition-transform duration-[1.4s] ease-crown group-hover:scale-[1.04]" style={{ objectPosition: photos[c.photo].position }} />
                      </div>
                    </div>
                    <div data-cap className="mt-5 flex items-baseline justify-between gap-6 border-b border-body/25 pb-3">
                      <h3 className="d3 text-ink"><Live of="services" id={c.slug} field="name">{s.name}</Live></h3>
                      {s.from && <p className="whitespace-nowrap text-[0.9375rem]">from <Live of="services" id={c.slug} field="from" money>{gbp(s.from)}</Live></p>}
                    </div>
                    <p data-cap className="mt-3 max-w-[30rem] text-[0.9375rem]"><Live of="services" id={c.slug} field="short">{s.short}</Live></p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/services" className="btn btn-line mt-12 w-full sm:w-auto lg:mt-16">See all {services.length} services</Link>
        </div>
      </section>

      <section aria-labelledby="why-title" className="sec on-dark bg-ink text-pearl">
        <div className="wrap">
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
            <h2 id="why-title" data-split className="display d2 lg:col-span-5">Good work starts before the saw does.</h2>
            <div data-stagger className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {promises.map((p) => (
                <div key={p.title}>
                  <h3 className="d3 text-champagne">{p.title}</h3>
                  <p className="mt-2 text-pearl/85">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-pearl/20 pt-10 lg:mt-24 lg:grid-cols-4 lg:pt-12">
            {figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 max-w-[17rem] text-[0.9375rem] leading-normal text-pearl/85">{f.label}</dt>
                <dd data-count={f.n} className="font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.9]">{f.n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="work-title" className="sec bg-pearl">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            <h2 id="work-title" data-split className="display d2 text-ink">Recent projects.</h2>
            <p className="tag text-slate">Sample projects for demonstration</p>
          </div>
          <div className="mt-10 lg:mt-14"><Compare before="filmBefore" after="filmAfter" /></div>
          <div className="mt-6 grid gap-x-12 gap-y-3 lg:grid-cols-12">
            <h3 className="d3 text-ink lg:col-span-5"><Link href={`/our-work/${feature.slug}`} className="link !font-normal">{feature.title}</Link></h3>
            <p className="max-w-[40rem] lg:col-span-7">{feature.text} Drag across the picture to see the same garden before and after.</p>
          </div>
          <ul data-cards className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-3 lg:mt-24">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/our-work/${p.slug}`} className="group block">
                  <div data-pic className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:rounded-[2rem] bg-mist sm:aspect-[4/5]">
                    <div className="absolute inset-0"><Image src={photos[p.photo].src} alt={photos[p.photo].alt} fill quality={82} placeholder="blur" sizes="(max-width: 639px) 92vw, 30vw" className="object-cover transition-transform duration-[1.4s] ease-crown group-hover:scale-[1.04]" style={{ objectPosition: photos[p.photo].position }} /></div>
                  </div>
                  <h3 data-cap className="d3 mt-5 text-ink">{p.title}</h3>
                  <p data-cap className="mt-1 text-[0.9375rem]">{p.category}, {p.location}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/our-work" className="btn btn-line mt-12 w-full sm:w-auto lg:mt-16">View all projects</Link>
        </div>
      </section>

      <Testimonials />

      <section aria-labelledby="areas-title" className="sec bg-mist">
        <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="areas-title" data-split className="display d2 text-ink">Close to home.</h2>
            <p className="mt-5 max-w-sm">Based in {site.city}, working across the city and the towns around it.</p>
            <Link href="/service-areas" className="btn btn-line mt-8">See where we work</Link>
          </div>
          <Areas className="flex flex-wrap gap-x-[0.45em] font-accent text-[clamp(1.75rem,3.7vw,3.75rem)] leading-[1.2] text-ink lg:col-span-7 lg:col-start-6" />
        </div>
      </section>

      <section aria-labelledby="quote-title" className="relative overflow-hidden bg-ink">
        <div data-open className="absolute inset-0 overflow-hidden">
          <div data-parallax className="absolute inset-x-0 -inset-y-[8%]"><Image src={garden.src} alt="" fill sizes="100vw" quality={82} className="object-cover" /></div>
        </div>
        <div className="wrap relative py-[clamp(4rem,9vw,9rem)]">
          <div className="ml-auto max-w-[38rem] glass-light rounded-[2rem] p-7 sm:p-10 lg:rounded-[2.75rem] lg:p-14">
            <h2 id="quote-title" className="display text-[clamp(2.1rem,3.9vw,4.25rem)] text-ink">Your trees deserve expert care.</h2>
            <ul className="mt-8 border-b border-body/25">
              {guide.map((p) => (
                <li key={p.id} className="flex items-baseline justify-between gap-6 border-t border-body/25 py-3.5">
                  <span className="font-semibold text-ink">{p.service}</span>
                  <span className="whitespace-nowrap">from <span className="ml-1 font-display text-[1.75rem] leading-none text-ink"><Live of="prices" id={p.id} field="from" money>{gbp(p.from)}</Live></span></span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">Guide prices only. <Link href="/pricing" className="font-semibold underline underline-offset-4">See what affects the cost</Link></p>
            <div className="mt-8 flex flex-col gap-x-7 gap-y-4 sm:flex-row sm:items-center">
              <Link href="/request-a-quote" className="btn btn-main">Get your free quote</Link>
              <PhoneLink className="py-2 text-center font-semibold text-ink underline-offset-4 hover:underline" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
