import Link from "next/link";
import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("/contact", "Contact Our Bristol Tree Surgeons", "Contact Crown Tree Specialists in Bristol about tree removal, tree surgery or emergency tree work. Phone, email and opening hours.");

export default function Contact() {
  return (
    <>
      <Masthead title={"Talk to us\nabout a tree."} intro="A phone call is often the quickest way to find out whether you need us at all." />
      <section className="sec bg-pearl">
        <div className="wrap grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="sr-only">Contact details</h2>
            <dl className="border-b border-body/25">
              <div className="border-t border-body/25 py-7"><dt className="font-semibold">Phone</dt><dd><a href={site.phoneHref} className="font-display text-[clamp(1.9rem,4.4vw,4.25rem)] leading-tight text-ink hover:text-slate">{site.phone}</a></dd></div>
              <div className="border-t border-body/25 py-7"><dt className="font-semibold">Email</dt><dd><a href={`mailto:${site.email}`} className="break-words font-display text-[clamp(1.25rem,2.7vw,2.6rem)] leading-tight text-ink hover:text-slate">{site.email}</a></dd></div>
            </dl>
            <dl className="grid gap-7 border-b border-body/25 py-7 sm:grid-cols-2">
                <div><dt className="font-semibold">Based in</dt><dd className="mt-1">{site.city}, {site.country}</dd></div>
                <div><dt className="font-semibold">Hours</dt><dd className="mt-1">{site.hours.map((h) => <span key={h.days} className="flex max-w-xs flex-wrap justify-between gap-x-4"><span>{h.days}</span><span>{h.time}</span></span>)}</dd></div>
            </dl>
            <p className="mt-5 text-sm">These contact details are placeholders for demonstration.</p>
            <Link href="/request-a-quote" className="btn btn-main mt-9 w-full sm:w-auto">Request a free quote</Link>
          </div>
          <Picture photo="manorHouseGoldenLight" className="aspect-[4/5] lg:col-span-4 lg:col-start-9" sizes="(max-width: 1023px) 92vw, 34vw" />
        </div>
      </section>
      <section aria-labelledby="urgent" className="sec on-dark bg-ink text-pearl">
        <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <h2 id="urgent" data-split className="display d2 lg:col-span-6">Is it an emergency?</h2>
          <div className="space-y-5 lg:col-span-5 lg:col-start-8">
            <p className="lede">Keep everyone well away from the tree and call us on <a href={site.phoneHref} className="link whitespace-nowrap">{site.phone}</a>.</p>
            <p>If a tree is touching a power line, stay back and call 105. If anyone is hurt or in immediate danger, call 999 first.</p>
            <p><Link href="/services/emergency-tree-services" className="link">About emergency tree work</Link></p>
          </div>
        </div>
      </section>
      <section aria-labelledby="areas" className="sec bg-white">
        <div className="wrap">
          <h2 id="areas" className="display d2 text-ink">Where we work.</h2>
          <p data-stagger className="mt-10 flex flex-wrap gap-x-[0.5em] font-accent text-[clamp(1.75rem,4vw,3.75rem)] leading-[1.2] text-ink">
            {site.areas.map((a, i) => <span key={a}>{a}{i < site.areas.length - 1 ? "," : "."}</span>)}
          </p>
          <p className="mt-8 max-w-[40rem]">Just outside these areas? Ask anyway. For larger jobs we are often happy to travel.</p>
        </div>
      </section>
    </>
  );
}
