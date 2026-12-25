import Link from "next/link";
import { Cta } from "@/components/cta";
import { FaqList } from "@/components/faq";
import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { PriceList } from "@/components/price-list";
import { faqs, priceDisclaimer, priceFactors } from "@/lib/content";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/pricing", "Tree Surgery Prices in Bristol", "Guide prices for tree removal, crown reduction, pruning, stump grinding and hedge cutting in Bristol, and what affects the final cost.");

export default function Pricing() {
  return (
    <>
      <Masthead title={"What it costs,\nand why."} intro="No two trees are priced the same way. These starting points will give you a fair idea before we visit." />
      <section aria-labelledby="prices" className="sec bg-pearl">
        <div className="wrap grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="prices" className="display d2 mb-10 text-ink">Starting prices</h2>
            <PriceList />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <Picture photo="cutTimberStack" className="aspect-[3/2] lg:aspect-[4/5]" sizes="(max-width: 1023px) 92vw, 32vw" />
              <p className="mt-6 text-[0.9375rem]">{priceDisclaimer}</p>
              <p className="mt-4 text-[0.9375rem]">The figures shown are illustrative demonstration prices.</p>
              <Link href="/request-a-quote" className="btn btn-main mt-7 w-full">Request a quotation</Link>
            </div>
          </aside>
        </div>
      </section>
      <section aria-labelledby="factors" className="sec bg-white">
        <div className="wrap">
          <h2 id="factors" data-split className="display d2 max-w-[18ch] text-ink">What moves the price.</h2>
          <dl className="mt-12 grid gap-x-16 lg:mt-20 lg:grid-cols-2">
            {priceFactors.map((f) => (
              <div key={f.title} data-stagger className="grid gap-x-8 gap-y-2 border-t border-body/25 py-8 sm:grid-cols-[13rem_1fr]">
                <dt className="d3 text-ink">{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="price-faq" className="sec bg-pearl">
        <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <h2 id="price-faq" data-split className="display d2 text-ink lg:col-span-4">Before you ask.</h2>
          <div className="lg:col-span-7 lg:col-start-6"><FaqList items={faqs} /></div>
        </div>
      </section>
      <Cta photo="brickCottageLawn" lines={["Get a price for", "your garden."]} button="Request a quotation" />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
