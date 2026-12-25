import Link from "next/link";
import { photos, type PhotoKey } from "@/lib/photos";
import { site } from "@/lib/site";
import Image from "next/image";

export function Cta({ photo = "oakCanopyLookingUp", lines = ["Your trees deserve", "expert care."], button = "Get your free quote" }: { photo?: PhotoKey; lines?: string[]; button?: string }) {
  const p = photos[photo];
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-pearl">
      <div className="absolute inset-0 overflow-hidden">
        <div data-parallax className="absolute inset-x-0 -inset-y-[8%]">
          <Image src={p.src} alt="" fill sizes="100vw" quality={75} className="object-cover" style={{ objectPosition: p.position }} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(15_29_46/0.95)_10%,rgb(15_29_46/0.72)_55%,rgb(15_29_46/0.45))]" />
      </div>
      <div className="wrap relative py-[clamp(6rem,14vw,14rem)]">
        <h2 data-split className="display d1">{lines.map((l) => <span key={l} className="block">{l}</span>)}</h2>
        <div data-stagger className="mt-10 flex flex-col gap-x-8 gap-y-5 sm:flex-row sm:items-center">
          <Link href="/request-a-quote" className="btn btn-main">{button}</Link>
          <p>or call <a href={site.phoneHref} className="link">{site.phone}</a></p>
        </div>
      </div>
    </section>
  );
}
