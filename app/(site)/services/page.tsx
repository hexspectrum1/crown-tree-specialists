import Link from "next/link";
import { Cta } from "@/components/cta";
import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { AddedServices, ServiceGate } from "@/components/service-gate";
import { Live } from "@/lib/demo/live";
import { pageMeta } from "@/lib/seo";
import { gbp, services } from "@/lib/services";

export const metadata = pageMeta("/services", "Tree Services in Bristol", "Tree removal, felling, tree surgery, crown reduction, pruning, stump grinding, hedge cutting and commercial tree care across Bristol and Bath.");

export default function Services() {
  return (
    <>
      <Masthead title={"Everything a tree\nmight need."} intro="From a light prune to a crane-assisted removal, planned by people who will explain the reasoning as they go." photo="climberHiVisRigging" trail={[["Services", "/services"]]} />
      <nav aria-label="Services on this page" className="border-b border-body/20 bg-pearl">
        <ul className="wrap no-bar flex gap-x-8 overflow-x-auto py-4 lg:flex-wrap">
          {services.map((s) => <li key={s.slug} className="shrink-0"><a href={`#${s.slug}`} className="block py-2 text-[0.9375rem] font-medium text-ink hover:text-slate">{s.name}</a></li>)}
        </ul>
      </nav>
      {services.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <ServiceGate key={s.slug} id={s.slug}>
          <section id={s.slug} aria-labelledby={`${s.slug}-t`} className={`py-[clamp(4rem,8vw,8.5rem)] ${flip ? "bg-white" : "bg-pearl"}`}>
            <div className="wrap grid items-center gap-x-12 gap-y-9 lg:grid-cols-12">
              <Picture photo={s.photo} sizes="(max-width: 1023px) 92vw, 56vw" className={`aspect-[4/3] ${i % 3 === 1 ? "lg:col-span-5 lg:aspect-[4/5]" : "lg:col-span-7"} ${flip ? "lg:order-2" : ""} ${flip ? (i % 3 === 1 ? "lg:col-start-8" : "lg:col-start-6") : ""}`} />
              <div className={`${i % 3 === 1 ? "lg:col-span-6" : "lg:col-span-4"} ${flip ? "lg:order-1" : i % 3 === 1 ? "lg:col-start-7" : "lg:col-start-9"}`}>
                <h2 id={`${s.slug}-t`} data-split className="font-display text-[clamp(2.2rem,3.6vw,4rem)] leading-[1.05] text-ink"><Live of="services" id={s.slug} field="name">{s.name}</Live></h2>
                <p className="mt-6 max-w-[34rem]"><Live of="services" id={s.slug} field="intro">{s.intro}</Live></p>
                <ul className="mt-6 max-w-[34rem] border-b border-body/20">
                  {s.included.slice(0, 3).map((x) => <li key={x} className="border-t border-body/20 py-3 text-[0.9375rem]">{x}</li>)}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <Link href={`/services/${s.slug}`} className="btn btn-line">About {s.name.toLowerCase()}</Link>
                  {s.from && <span>From <span className="font-display text-2xl text-ink"><Live of="services" id={s.slug} field="from" money>{gbp(s.from)}</Live></span></span>}
                </div>
              </div>
            </div>
          </section>
          </ServiceGate>
        );
      })}
      <AddedServices known={services.map((s) => s.slug)} />
      <Cta photo="openGrownOakMeadow" lines={["Not sure what", "you need?"]} button="Ask for advice" />
    </>
  );
}
