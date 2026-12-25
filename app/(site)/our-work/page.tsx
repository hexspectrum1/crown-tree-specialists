import { asset } from "@/lib/asset";
import { Cta } from "@/components/cta";
import { Gallery } from "@/components/gallery";
import { Masthead } from "@/components/masthead";
import { Compare } from "@/components/compare";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/our-work", "Our Work: Tree Surgery Projects", "A gallery of sample tree removal, tree surgery, crown reduction, stump grinding and commercial tree work around Bristol and Bath.");

export default function OurWork() {
  return (
    <>
      <Masthead title={"Look at\nthe details."} intro="Sample projects that show the range of our work, and how we approach each kind of site." photo="filmLowering" trail={[["Our Work", "/our-work"]]} />
      <section aria-label="Project gallery" className="bg-pearl pb-[clamp(5rem,11vw,11rem)] pt-10 lg:pt-14">
        <div className="wrap">
          <p className="tag mb-5 text-slate">Demo data</p>
          <p className="mb-8 max-w-[44rem]">The projects below are demonstration content. They describe typical jobs and are not completed work for named clients.</p>
          <Gallery />
        </div>
      </section>
      <section aria-labelledby="compare" className="sec bg-white">
        <div className="wrap">
          <h2 id="compare" data-split className="display d2 mb-10 text-ink lg:mb-14">Before and after.</h2>
          <Compare before="filmBefore" after="filmAfter" />
          <p className="mt-5 max-w-[44rem]">The same garden, from the same place. Drag across the picture, or use the arrow keys.</p>
        </div>
      </section>
      <section aria-labelledby="film" className="sec on-dark bg-ink text-pearl">
        <div className="wrap">
          <h2 id="film" data-split className="display d2 mb-10 lg:mb-14">One removal, start to finish.</h2>
          <video controls playsInline preload="none" poster={asset("/images/film-cut.jpg")} className="aspect-video w-full rounded-3xl bg-black" aria-label="Film of a complete tree removal: climbing, cutting, craning, chipping and stump grinding. No sound.">
            <source src={asset("/film/crown-film.mp4")} type="video/mp4" />
          </video>
          <p className="mt-5">Climbing, cutting, craning, chipping and grinding. 23 seconds, no sound.</p>
        </div>
      </section>
      <Cta photo="stoneHouseTallHedge" lines={["Have a tree", "in mind?"]} button="Request a free quote" />
    </>
  );
}
