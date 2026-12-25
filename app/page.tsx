import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroFilm } from "@/components/home/hero-film";
import { prices } from "@/lib/content";
import { photos, type PhotoKey } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { gbp } from "@/lib/services";
import { site } from "@/lib/site";

const meta = pageMeta("/", `Tree Surgeons in Bristol | ${site.name}`, "Professional tree removal, tree surgery, crown reduction and stump grinding in Bristol. Careful work, tidy sites and free written quotations.");
export const metadata: Metadata = { ...meta, title: { absolute: `Tree Surgeons in Bristol | ${site.name}` } };

const tiles: { name: string; slug: string; photo: PhotoKey; position?: string; className: string; sizes: string }[] = [
  { name: "Tree removal", slug: "tree-removal", photo: "filmLowering", className: "col-span-2 lg:col-span-6", sizes: "(max-width: 1023px) 92vw, 48vw" },
  { name: "Tree surgery", slug: "tree-surgery", photo: "surgeonInOakChainsaw", className: "lg:col-span-3", sizes: "(max-width: 1023px) 46vw, 24vw" },
  { name: "Crown reduction", slug: "crown-reduction", photo: "crownCutBlueSky", className: "lg:col-span-3", sizes: "(max-width: 1023px) 46vw, 24vw" },
  { name: "Stump grinding", slug: "stump-grinding", photo: "filmStump", position: "66% 50%", className: "lg:col-span-3", sizes: "(max-width: 1023px) 80vw, 45vw" },
  { name: "Emergency work", slug: "emergency-tree-services", photo: "fallenTreePath", className: "lg:col-span-3", sizes: "(max-width: 1023px) 80vw, 40vw" },
];

const promises = [
  { title: "Safe by habit", text: "We assess the tree, the site and the people around it before a saw starts." },
  { title: "Priced in writing", text: "You get a clear quotation that says what is included, and what is not." },
  { title: "Left tidy", text: "Branches chipped, timber dealt with, lawn raked. Then we walk it with you." },
];

const guide = ["Medium Tree Removal", "Crown Reduction", "Stump Grinding"].map((n) => prices.find((p) => p.service === n)!);

export default function Home() {
  const garden = photos.oakCanopyLookingUp;
  return (
    <>
      <HeroFilm />

      <section id="services" aria-labelledby="services-title" className="bg-white pb-[clamp(4.5rem,8vw,8rem)] pt-[clamp(3rem,5vw,5rem)]">
        <div className="wrap">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h2 id="services-title" data-split className="display d2 text-ink lg:col-span-8">
              <span className="block">We care for trees.</span>
              <span className="block">We respect their environment.</span>
            </h2>
            <p className="max-w-md lg:col-span-4">Tree care for homes and businesses across {site.city}. We remove what has become unsafe, and keep the rest healthy and in proportion.</p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-12 lg:gap-5">
            {tiles.map((t) => (
              <li key={t.slug} className={t.className}>
                <Link href={`/services/${t.slug}`} className="group relative block h-60 overflow-hidden rounded-3xl bg-mist lg:h-[26rem] lg:rounded-[2rem]">
                  <Image src={photos[t.photo].src} alt="" fill quality={82} placeholder="blur" sizes={t.sizes} className="object-cover transition-transform duration-[1.4s] ease-crown group-hover:scale-[1.05]" style={{ objectPosition: t.position ?? photos[t.photo].position }} />
                  <span className="glass !absolute inset-x-2.5 bottom-2.5 rounded-2xl px-4 py-3 font-display text-[1.125rem] leading-tight transition-colors duration-300 [--tint:0.58] group-hover:[--tint:0.8] lg:inset-x-4 lg:bottom-4 lg:rounded-[1.25rem] lg:px-6 lg:py-5 lg:text-[1.6rem]">{t.name}</span>
                </Link>
              </li>
            ))}
            <li className="col-span-2 lg:col-span-6">
              <Link href="/services" className="group flex h-full min-h-52 flex-col justify-between rounded-3xl bg-champagne p-6 text-ink transition-colors duration-500 hover:bg-mist lg:rounded-[2rem] lg:p-10">
                <span className="font-display text-[clamp(1.9rem,3.2vw,3.5rem)] leading-[1.05]">Felling, pruning, hedges and more.</span>
                <span className="mt-6 self-start font-bold underline decoration-2 underline-offset-[6px]">See all services</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="why-title" className="on-dark bg-ink py-[clamp(4.5rem,8vw,8rem)] text-white">
        <div className="wrap">
          <h2 id="why-title" data-split className="display d2">
            <span className="block">Professional standards.</span>
            <span className="block">A personal approach.</span>
          </h2>
          <div data-stagger className="mt-10 grid gap-x-12 gap-y-8 lg:mt-16 lg:grid-cols-3">
            {promises.map((p) => (
              <div key={p.title} className="border-t border-gold pt-6">
                <h3 className="d3">{p.title}</h3>
                <p className="mt-2 max-w-sm text-white/80">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="quote-title" className="relative overflow-hidden bg-ink">
        <div className="absolute inset-0 overflow-hidden">
          <div data-parallax className="absolute inset-x-0 -inset-y-[8%]">
            <Image src={garden.src} alt="" fill sizes="100vw" quality={82} className="object-cover" />
          </div>
        </div>
        <div className="wrap relative py-[clamp(3.5rem,8vw,8rem)]">
          <div className="glass-light ml-auto max-w-[40rem] rounded-[2rem] p-6 sm:p-10 lg:rounded-[2.75rem] lg:p-14">
            <h2 id="quote-title" className="display text-[clamp(2.1rem,3.9vw,4.5rem)]">
              <span className="block">Your trees deserve</span>
              <span className="block">expert care.</span>
            </h2>
            <ul className="mt-8 border-b border-ink/30">
              {guide.map((p) => (
                <li key={p.service} className="flex items-baseline justify-between gap-6 border-t border-ink/30 py-3.5">
                  <span className="font-semibold">{p.service}</span>
                  <span className="whitespace-nowrap">from <span className="ml-1 font-display text-[1.75rem] leading-none">{gbp(p.from)}</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">Guide prices only. <Link href="/pricing" className="font-semibold underline underline-offset-4">See what affects the cost</Link></p>
            <div className="mt-8 flex flex-col gap-x-7 gap-y-4 sm:flex-row sm:items-center">
              <Link href="/request-a-quote" className="btn btn-main">Get your free quote</Link>
              <a href={site.phoneHref} className="text-center font-semibold underline-offset-4 hover:underline">{site.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
