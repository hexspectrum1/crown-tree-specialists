import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { photos, type PhotoKey } from "@/lib/photos";
import { Clip } from "./clip";

type Props = { title: string; intro?: string; photo?: PhotoKey; clip?: string; crumb?: { label: string; href: string }; children?: ReactNode; size?: "d1" | "d2" };

/** Page opening. With a photo it fills most of the screen; without one it is a quiet navy band. */
export function Masthead({ title, intro, photo, clip, crumb, children, size = "d1" }: Props) {
  const p = photo && photos[photo];
  return (
    <section className={`on-dark relative flex flex-col justify-end overflow-hidden bg-ink text-pearl ${p ? "min-h-[88svh]" : "min-h-[52svh]"}`}>
      {p && (
        <div className="settle absolute inset-0">
          <Image src={p.src} alt={p.alt} fill sizes="100vw" quality={82} preload fetchPriority="high" className="object-cover" style={{ objectPosition: p.position }} />
          {clip && <Clip name={clip} />}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(15_29_46/0.92),rgb(15_29_46/0.42)_42%,rgb(15_29_46/0)_75%),linear-gradient(to_bottom,rgb(15_29_46/0.6),transparent_26%)]" />
        </div>
      )}
      <div className="wrap relative pb-12 pt-40 lg:pb-20">
        {crumb && <p className="eyebrow fade-in mb-6 text-champagne"><Link href={crumb.href} className="py-2 hover:text-pearl">{crumb.label}</Link></p>}
        <h1 className={`display rise ${size}`}>
          {title.split("\n").map((l, i) => <span key={l}><span style={{ "--i": i } as CSSProperties}>{l} </span></span>)}
        </h1>
        {intro && <p className="lede fade-in mt-7 max-w-[42rem]">{intro}</p>}
        {children && <div className="fade-in mt-9">{children}</div>}
      </div>
    </section>
  );
}
