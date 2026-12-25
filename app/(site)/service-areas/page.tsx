import Link from "next/link";
import { Cta } from "@/components/cta";
import { Masthead } from "@/components/masthead";
import { areaGroups } from "@/lib/areas";
import { pageMeta } from "@/lib/seo";
import { getService } from "@/lib/services";

export const metadata = pageMeta("/service-areas", "Tree Surgeons Covering Bristol, Bath and Nearby", "Where our Bristol tree surgeons work, from Clifton and Henleaze to Bath, Portishead and Thornbury, and which council handles tree protection in each area.");

export default function ServiceAreas() {
  return (
    <>
      <Masthead title={"Across Bristol,\nand just beyond."} intro="Where we work, what gardens there tend to need, and who to ask about protected trees." photo="manorHouseGoldenLight" trail={[["Service areas", "/service-areas"]]} />
      <section aria-label="Areas" className="sec bg-pearl">
        <div className="wrap">
          {areaGroups.map((g) => (
            <div key={g.council} data-stagger className="grid gap-x-12 gap-y-6 border-t border-body/25 py-12 lg:grid-cols-12 lg:py-20">
              <h2 className="font-accent text-[clamp(2rem,3.8vw,3.75rem)] leading-[1.1] text-ink lg:col-span-6">{g.places.join(", ")}</h2>
              <div className="lg:col-span-5 lg:col-start-8">
                <p>{g.text}</p>
                <p className="mt-5 text-[0.9375rem]"><span className="font-semibold text-ink">Protected trees:</span> {g.council}</p>
                <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-ink">
                  {g.services.map((s) => <li key={s}><Link href={`/services/${s}`} className="link">{getService(s)!.name}</Link></li>)}
                </ul>
              </div>
            </div>
          ))}
          <p className="max-w-[42rem] border-t border-body/25 pt-10">Just outside these areas? Ask anyway. For larger jobs we are often happy to travel. This is a demonstration website, so coverage shown here is illustrative.</p>
        </div>
      </section>
      <Cta photo="stoneHouseTallHedge" lines={["Tell us where", "your tree is."]} button="Request a free quote" />
    </>
  );
}
