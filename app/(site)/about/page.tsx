import Image from "next/image";
import Link from "next/link";
import { photos, type PhotoKey } from "@/lib/photos";
import { Cta } from "@/components/cta";
import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("/about", "About Our Tree Surgeons in Bristol", "How Crown Tree Specialists approaches tree work in Bristol: safety, careful workmanship, environmental responsibility and plain, honest advice.");

const team: { role: string; text: string; photo: PhotoKey }[] = [
  { role: "Lead climber", text: "Plans the climb, makes the final cuts and has the last word on whether conditions are safe.", photo: "climberPortraitHelmet" },
  { role: "Climbing arborist", text: "Works in the crown on ropes, pruning, reducing and dismantling in small sections.", photo: "arboristOrangeHelmetPruning" },
  { role: "Ground crew", text: "Controls the ropes, keeps people clear, runs the chipper and leaves the garden tidy.", photo: "arboristFellingCut" },
];

const credentials = [
  { title: "Climbing and chainsaw certificates", text: "Certificate names and numbers for each person who climbs or uses a chainsaw." },
  { title: "Public liability insurance", text: "Insurer, level of cover, policy number and expiry date." },
  { title: "Employers' liability insurance", text: "Required by law for most businesses with staff. Certificate to be displayed." },
  { title: "Waste carrier registration", text: "Registration number, needed to transport green waste and timber for customers." },
  { title: "Trade memberships", text: "Only organisations the company really belongs to, with a link to its public entry." },
];

const values = [
  { title: "Safety", text: "Tree work is hazardous, so we slow down at the start. Every site is assessed on the day, with the people who will do the work, before any equipment comes out. High wind, hidden decay or a blocked exit route are all good reasons to stop and think again." },
  { title: "Professional workmanship", text: "We plan pruning with reference to BS 3998:2010, the British Standard for tree work recommendations. In practice that means cuts in the right place, no more removed than necessary, and a tree that still looks like itself." },
  { title: "Environmental responsibility", text: "Dead wood is habitat. Hedges are nesting sites. We time work around wildlife where we can, chip and reuse what we cut, and will suggest a replacement tree whenever one has to come down." },
];

export default function About() {
  return (
    <>
      <Masthead title={"Rooted in expertise.\nBuilt on trust."} intro="We are a tree care company for people who would like it done properly, and explained clearly." photo="mistyParklandOak" trail={[["About", "/about"]]} />
      <section aria-labelledby="who" className="sec bg-pearl">
        <div className="wrap grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <Picture photo="crownCutBlueSky" className="aspect-[4/5] lg:col-span-5" sizes="(max-width: 1023px) 92vw, 42vw" />
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <h2 id="who" data-split className="display d2 text-ink">We start by looking up.</h2>
            <div data-stagger className="mt-9 max-w-[38rem] space-y-6">
              <p className="lede text-ink">{site.name} removes, prunes and cares for trees in {site.city} and the surrounding area.</p>
              <p>Our approach is simple. Look at the tree carefully, listen to what is worrying you, and recommend the least work that solves the problem. Sometimes that is a full removal with a crane. Sometimes it is one branch.</p>
              <p>You will hear the reasoning in plain English, see it written down in your quotation, and meet the same standard of care on the day.</p>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="values" className="sec bg-white">
        <div className="wrap">
          <h2 id="values" data-split className="display d2 max-w-[18ch] text-ink">What we hold ourselves to.</h2>
          <div className="mt-14 lg:mt-20">
            {values.map((v) => (
              <div key={v.title} data-stagger className="grid gap-x-12 gap-y-4 border-t border-body/25 py-10 lg:grid-cols-12 lg:py-14">
                <h3 className="font-display text-[clamp(1.9rem,3vw,3.25rem)] leading-[1.08] text-ink lg:col-span-6">{v.title}</h3>
                <p className="max-w-[36rem] lg:col-span-6">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="on-dark bg-ink text-pearl">
        <div className="grid lg:grid-cols-2">
          {[
            { h: "At home", t: "Gardens are personal. We protect lawns and planting, keep neighbours informed, and leave the place tidy enough to sit in that evening.", photo: "brickCottageLawn" as const, href: "/services/tree-surgery", l: "Tree care for homes" },
            { h: "At work", t: "For estates, schools and managed sites we plan around the people using them, with written assessments and a programme you can budget for.", photo: "streetPollardBrickTerrace" as const, href: "/services/commercial-tree-services", l: "Commercial tree services" },
          ].map((x) => (
            <div key={x.h} className="border-pearl/20 max-lg:border-b lg:odd:border-r">
              <Picture photo={x.photo} className="aspect-[4/3] [--r:0px]" sizes="(max-width: 1023px) 100vw, 50vw" />
              <div className="px-[clamp(1.25rem,5vw,5.5rem)] py-12 lg:py-16">
                <h2 className="display d2">{x.h}</h2>
                <p className="mt-5 max-w-[32rem]">{x.t}</p>
                <p className="mt-6"><Link href={x.href} className="link">{x.l}</Link></p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="how" className="sec bg-pearl">
        <div className="wrap">
          <h2 id="how" data-split className="display d2 mb-16 text-ink lg:mb-20">How a job unfolds.</h2>
          <Process />
        </div>
      </section>
      <section aria-labelledby="team" className="sec bg-pearl">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            <h2 id="team" data-split className="display d2 text-ink">Who comes to your garden.</h2>
            <p className="tag text-slate">Placeholder profiles</p>
          </div>
          <ul data-cards className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-3 lg:mt-16">
            {team.map((m) => (
              <li key={m.role}>
                <div data-pic className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist"><div className="absolute inset-0"><Image src={photos[m.photo].src} alt={photos[m.photo].alt} fill placeholder="blur" sizes="(max-width: 639px) 92vw, 30vw" className="object-cover" style={{ objectPosition: photos[m.photo].position }} /></div></div>
                <h3 data-cap className="d3 mt-5 text-ink">{m.role}</h3>
                <p data-cap className="mt-2">{m.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[44rem] text-[0.9375rem]">The photographs are stock images and the roles are examples. Real names, portraits and experience go here before launch.</p>
        </div>
      </section>
      <section aria-labelledby="credentials" className="sec bg-mist">
        <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="credentials" data-split className="display d2 text-ink">Paperwork you can check.</h2>
            <p className="mt-6 max-w-sm">Any tree surgeon you hire should be able to show you these. Nothing below is claimed yet: each line waits for a real document.</p>
          </div>
          <dl className="border-b border-body/30 lg:col-span-7 lg:col-start-6">
            {credentials.map((c) => (
              <div key={c.title} className="grid gap-x-8 gap-y-1 border-t border-body/30 py-6 sm:grid-cols-[1fr_auto]">
                <dt className="d3 text-ink">{c.title}</dt>
                <dd className="max-w-[34rem] text-[0.9375rem] sm:row-start-2">{c.text}</dd>
                <dd className="tag self-start justify-self-start text-ink sm:row-span-2">To be supplied</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Testimonials />
      <Cta photo="openGrownOakMeadow" lines={["Meet us under", "your tree."]} button="Arrange an assessment" />
    </>
  );
}
