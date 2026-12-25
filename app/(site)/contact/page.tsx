import Link from "next/link";
import { Masthead } from "@/components/masthead";
import { QuoteForm } from "@/components/quote-form";
import { Areas, EmailLink, PhoneLink } from "@/lib/demo/live";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata = pageMeta("/contact", "Contact Our Bristol Tree Surgeons", "Contact Crown Tree Specialists in Bristol about tree removal, tree surgery or emergency tree work. Quote form, phone, email and opening hours.");

export default function Contact() {
  return (
    <>
      <Masthead title={"Talk to us\nabout a tree."} intro="A phone call is often the quickest way to find out whether you need us at all." trail={[["Contact", "/contact"]]} />
      <section className="bg-pearl py-[clamp(3.5rem,6vw,6rem)]">
        <div className="wrap">
          <h2 className="sr-only">Contact details</h2>
          <dl className="grid gap-x-12 border-b border-body/25 lg:grid-cols-2">
            <div className="border-t border-body/25 py-7"><dt className="font-semibold">Phone</dt><dd><PhoneLink className="inline-block py-1 font-display text-[clamp(1.9rem,3.4vw,3.5rem)] leading-tight text-ink hover:text-slate" /></dd></div>
            <div className="border-t border-body/25 py-7"><dt className="font-semibold">Email</dt><dd><EmailLink className="inline-block break-words py-1 font-display text-[clamp(1.25rem,2.2vw,2.25rem)] leading-tight text-ink hover:text-slate" /></dd></div>
            <div className="border-t border-body/25 py-7"><dt className="font-semibold">Business hours</dt><dd className="mt-2">{site.hours.map((h) => <span key={h.days} className="flex max-w-sm flex-wrap justify-between gap-x-4 py-0.5"><span>{h.days}</span><span>{h.time}</span></span>)}</dd></div>
            <div className="border-t border-body/25 py-7"><dt className="font-semibold">Based in</dt><dd className="mt-2">{site.city}, {site.country}</dd><dd className="mt-3"><Link href="/service-areas" className="link text-ink">See our service areas</Link></dd></div>
          </dl>
          <p className="tag mt-6 text-slate">Demo data: placeholder contact details</p>
        </div>
      </section>
      <section aria-labelledby="form" className="sec bg-white">
        <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 id="form" className="display d2 text-ink">Request a free quote.</h2>
              <p className="mt-5 max-w-sm">Five short steps. Two minutes of detail now usually saves a second visit later.</p>
            </div>
          </div>
          <div className="relative overflow-x-clip lg:col-span-7 lg:col-start-6"><QuoteForm services={services.map(({ slug, name }) => ({ slug, name }))} /></div>
        </div>
      </section>
      <section aria-labelledby="urgent" className="sec on-dark bg-ink text-pearl">
        <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <h2 id="urgent" data-split className="display d2 lg:col-span-6">Is it an emergency?</h2>
          <div className="space-y-5 lg:col-span-5 lg:col-start-8">
            <p className="lede">Keep everyone well away from the tree and call us on <PhoneLink className="link whitespace-nowrap" />.</p>
            <p>If a tree is touching a power line, stay back and call 105. If anyone is hurt or in immediate danger, call 999 first.</p>
            <p><Link href="/services/emergency-tree-services" className="link">About emergency tree work</Link></p>
          </div>
        </div>
      </section>
      <section aria-labelledby="areas" className="sec bg-pearl">
        <div className="wrap">
          <h2 id="areas" className="display d2 text-ink">Where we work.</h2>
          <Areas className="mt-10 flex flex-wrap gap-x-[0.5em] font-accent text-[clamp(1.75rem,4vw,3.75rem)] leading-[1.2] text-ink" />
        </div>
      </section>
    </>
  );
}
