import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/compare";
import { Cta } from "@/components/cta";
import { Masthead } from "@/components/masthead";
import { Picture } from "@/components/picture";
import { getProject, projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { getService } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  return p ? pageMeta(`/our-work/${p.slug}`, `${p.title}, ${p.location.split(",")[0]}`, `Sample ${p.category.toLowerCase()} project. ${p.text}`) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const s = getService(p.service)!;
  return (
    <>
      <Masthead title={p.title} intro={p.text} photo={p.photo} size="d2" trail={[["Our Work", "/our-work"], [p.title, `/our-work/${p.slug}`]]} />
      <section aria-label="About this project" className="sec bg-pearl">
        <div className="wrap grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <p className="tag text-slate">Sample project for demonstration</p>
            <dl className="mt-7 border-b border-body/25">
              {[["Service", p.category], ["Location", p.location], ...p.facts].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-body/25 py-3.5 text-[0.9375rem]"><dt className="font-semibold text-ink">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </aside>
          <div className="space-y-12 lg:col-span-7 lg:col-start-6">
            {[["The brief", p.brief], ["How it was done", p.method], ["The result", p.result]].map(([h, t]) => (
              <div key={h} data-stagger>
                <h2 className="font-display text-[clamp(1.9rem,3vw,3rem)] leading-tight text-ink">{h}</h2>
                <p className="lede mt-4 max-w-[42rem]">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {p.compare && (
        <section aria-labelledby="compare" className="sec bg-white">
          <div className="wrap">
            <h2 id="compare" data-split className="display d2 mb-10 text-ink lg:mb-14">Before and after.</h2>
            <Compare before={p.compare.before} after={p.compare.after} />
            <p className="mt-5">Drag across the picture, or use the arrow keys. Both views are frames from our demonstration film.</p>
          </div>
        </section>
      )}
      <section aria-label="More photographs" className={`${p.compare ? "sec" : "pb-[clamp(5rem,11vw,11rem)]"} bg-pearl`}>
        <div className={`wrap grid gap-6 lg:gap-8 ${p.gallery.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {p.gallery.map((k) => <Picture key={k} photo={k} className="aspect-[4/3] sm:aspect-[4/5] lg:aspect-[4/3]" sizes="(max-width: 639px) 92vw, 46vw" />)}
        </div>
      </section>
      <section className="border-t border-body/20 bg-pearl">
        <div className="wrap grid sm:grid-cols-2">
          <Link href={`/services/${s.slug}`} className="group py-10 sm:pr-10 lg:py-14"><span className="text-[0.9375rem]">The service</span><span className="d3 mt-1 block text-ink group-hover:text-slate">{s.name}</span></Link>
          <Link href={`/our-work/${next.slug}`} className="group border-body/20 py-10 max-sm:border-t sm:border-l sm:pl-10 sm:text-right lg:py-14"><span className="text-[0.9375rem]">Next project</span><span className="d3 mt-1 block text-ink group-hover:text-slate">{next.title}</span></Link>
        </div>
      </section>
      <Cta photo="openGrownOakMeadow" lines={["Something similar", "in your garden?"]} button="Request a free quote" />
    </>
  );
}
