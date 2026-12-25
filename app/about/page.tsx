import Link from "next/link";
import { Cta } from "@/components/cta";
import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("/about", "About Our Tree Surgeons in Bristol", "How Crown Tree Specialists approaches tree work in Bristol: safety, careful workmanship, environmental responsibility and plain, honest advice.");

const values = [
  { title: "Safety", text: "Tree work is hazardous, so we slow down at the start. Every site is assessed on the day, with the people who will do the work, before any equipment comes out. High wind, hidden decay or a blocked exit route are all good reasons to stop and think again." },
  { title: "Professional workmanship", text: "We plan pruning with reference to BS 3998:2010, the British Standard for tree work recommendations. In practice that means cuts in the right place, no more removed than necessary, and a tree that still looks like itself." },
  { title: "Environmental responsibility", text: "Dead wood is habitat. Hedges are nesting sites. We time work around wildlife where we can, chip and reuse what we cut, and will suggest a replacement tree whenever one has to come down." },
];

export default function About() {
  return (
    <>
      <Masthead title={"Rooted in expertise.\nBuilt on trust."} intro="We are a tree care company for people who would like it done properly, and explained clearly." photo="mistyParklandOak" />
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
      <Testimonials />
      <Cta photo="openGrownOakMeadow" lines={["Meet us under", "your tree."]} button="Arrange an assessment" />
    </>
  );
}
