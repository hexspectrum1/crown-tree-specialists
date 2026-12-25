import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { QuoteForm } from "@/components/quote-form";
import { PhoneLink } from "@/lib/demo/live";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata = pageMeta("/request-a-quote", "Request a Free Tree Surgery Quote", "Tell us about your tree and request a free quotation for tree removal, surgery, pruning or stump grinding in Bristol and nearby areas.");

export default function Quote() {
  return (
    <>
      <Masthead size="d2" title="Request a free quote." intro="Two minutes of detail now usually saves a second visit later. Photographs help more than anything." trail={[["Request a quote", "/request-a-quote"]]} />
      <section aria-label="Quotation form" className="sec bg-pearl !pt-[clamp(3.5rem,6vw,6rem)]">
        <div className="wrap grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="relative overflow-x-clip lg:col-span-7"><QuoteForm services={services.map(({ slug, name }) => ({ slug, name }))} /></div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <Picture photo="arboristOrangeHelmetPruning" className="hidden aspect-[4/5] lg:block" sizes="34vw" />
              <h2 className="d3 text-ink lg:mt-8">Useful photographs</h2>
              <p className="mt-3">The whole tree with something for scale, the trunk at the base, whatever stands beneath it, and the way in from the road.</p>
              <h2 className="d3 mt-8 text-ink">Prefer to talk?</h2>
              <p className="mt-3"><PhoneLink className="link text-ink" /></p>
              <p className="mt-2 text-[0.9375rem]">{site.hours[0].days}, {site.hours[0].time}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
