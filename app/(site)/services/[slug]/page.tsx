import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { FaqList } from "@/components/faq";
import { Live, PhoneLink } from "@/lib/demo/live";
import { projects } from "@/lib/projects";
import { serviceFaqs } from "@/lib/service-faqs";
import { faqSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { gbp, getService, services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  return s ? pageMeta(`/services/${s.slug}`, s.seoTitle, s.seoDescription) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const quote = `/request-a-quote?service=${s.slug}`;
  const example = projects.find((p) => p.service === s.slug);
  const urgent = s.slug === "emergency-tree-services";
  return (
    <>
      <Masthead title={s.headline} intro={s.intro} photo={s.photo} clip={s.clip} trail={[["Services", "/services"], [s.name, `/services/${s.slug}`]]}>
        <div className="flex flex-col gap-3 sm:flex-row">
          {urgent ? <PhoneLink className="btn btn-main">Call </PhoneLink> : <Link href={quote} className="btn btn-main">Request a quotation</Link>}
          {urgent && <Link href={quote} className="btn btn-line">Send details online</Link>}
        </div>
      </Masthead>

      <section aria-labelledby="about-service" className="sec bg-pearl">
        <div className="wrap grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="about-service" data-split className="display d2 text-ink">{s.name} in {site.city}</h2>
            <div data-stagger className="mt-9 max-w-[38rem] space-y-6 [&>p:first-child]:text-[1.25rem] [&>p:first-child]:leading-relaxed [&>p:first-child]:text-ink">
              {s.detail.map((d) => <p key={d}>{d}</p>)}
            </div>
            {s.from && <p className="mt-9">Prices start from <span className="ml-1 font-display text-4xl text-ink"><Live of="services" id={s.slug} field="from" money>{gbp(s.from)}</Live></span>. <Link href="/pricing" className="link text-ink">What affects the cost</Link></p>}
          </div>
          <Picture photo={s.secondary} className="aspect-[4/5] lg:col-span-5 lg:col-start-8" sizes="(max-width: 1023px) 92vw, 42vw" />
        </div>
      </section>

      <section aria-labelledby="benefits" className="sec bg-white">
        <div className="wrap">
          <h2 id="benefits" data-split className="display d2 text-ink">What you gain.</h2>
          <div data-stagger className="mt-12 grid gap-y-10 lg:mt-16 lg:grid-cols-3">
            {s.benefits.map((b) => (
              <div key={b.title} className="border-l border-body/25 pl-6 pr-6 lg:pb-16 lg:pl-8">
                <h3 className="d3 text-ink">{b.title}</h3>
                <p className="mt-3 max-w-[22rem]">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec on-dark bg-ink text-pearl">
        <div className="wrap grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 data-split className="display d2">What&rsquo;s included.</h2>
            <ul data-stagger className="mt-9 border-b border-pearl/25">
              {s.included.map((x) => <li key={x} className="border-t border-pearl/25 py-4">{x}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 data-split className="display d2">Safety first.</h2>
            <div data-stagger className="mt-9 space-y-6 border-l-2 border-gold pl-6 lg:pl-8">
              {s.safety.map((x) => <p key={x} className="lede max-w-[36rem]">{x}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="permission" className="sec bg-pearl">
        <div className="wrap grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <h2 id="permission" data-split className="display d2 text-ink lg:col-span-5">Before work begins in {site.city}.</h2>
          <div className="space-y-5 lg:col-span-6 lg:col-start-7">
            <p>Some trees are protected by a Tree Preservation Order, and many streets in {site.city} and Bath fall within conservation areas. Work on these trees may need the council&rsquo;s consent or advance notice, and carrying it out without permission can lead to a fine.</p>
            <p>We can check with the local planning authority, explain what applies, and allow for the time it takes. We also look for nesting birds, bats and other wildlife before work starts.</p>
            <p className="text-sm">Working across {site.areas.slice(0, 7).join(", ")} and nearby areas. This is general information, not legal advice. <Link href="/service-areas" className="underline underline-offset-4">See all service areas</Link></p>
          </div>
        </div>
      </section>

      <section aria-labelledby="service-faq" className="sec bg-mist">
        <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <h2 id="service-faq" data-split className="display d2 text-ink lg:col-span-4">Good questions.</h2>
          <div className="lg:col-span-7 lg:col-start-6"><FaqList items={serviceFaqs[s.slug]} /></div>
        </div>
      </section>

      {example && (
        <section aria-labelledby="example" className="bg-pearl pt-[clamp(5rem,11vw,11rem)]">
          <div className="wrap grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
            <Picture photo={example.photo === s.photo ? example.gallery[0] : example.photo} className="aspect-[4/3] lg:col-span-7" sizes="(max-width: 1023px) 92vw, 54vw" />
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="tag text-slate">Sample project</p>
              <h2 id="example" className="mt-5 font-display text-[clamp(2rem,3.2vw,3.5rem)] leading-[1.08] text-ink">{example.title}</h2>
              <p className="mt-5">{example.text}</p>
              <Link href={`/our-work/${example.slug}`} className="btn btn-line mt-8">See the project</Link>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="related" className="sec bg-pearl">
        <div className="wrap">
          <h2 id="related" className="display d2 text-ink">Often booked together.</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
            {s.related.map((slug, i) => {
              const r = getService(slug)!;
              return (
                <li key={slug} className={["lg:col-span-5", "lg:col-span-4", "lg:col-span-3"][i]}>
                  <Link href={`/services/${slug}`} className="group block">
                    <Picture photo={r.photo} still className="h-64 lg:h-[24rem]" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 40vw" />
                    <span className="d3 mt-5 block text-ink group-hover:text-slate">{r.name}</span>
                    <span className="mt-2 block max-w-[24rem] text-[0.9375rem]">{r.short}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Cta photo={s.photo === "oakCanopyLookingUp" ? "mistyParklandOak" : "oakCanopyLookingUp"} lines={urgent ? ["Tree down?", "Call us now."] : ["Tell us about", "your tree."]} button={urgent ? "Send us the details" : "Request a free quote"} />
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={faqSchema(serviceFaqs[s.slug])} />
    </>
  );
}
