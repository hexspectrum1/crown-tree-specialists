"use client";
import { useRef, useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/lib/content";
import { Flip, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { photos } from "@/lib/photos";
import Image from "next/image";

type Filter = "All work" | ProjectCategory;
const spans = { wide: "lg:col-span-8", tall: "lg:col-span-4", standard: "lg:col-span-6" };
const ratios = { wide: "aspect-[4/3] lg:aspect-auto lg:h-[36rem]", tall: "aspect-[4/5] lg:aspect-auto lg:h-[36rem]", standard: "aspect-[3/2]" };

/** Rows of 12 columns: wide + tall, tall + wide, or two standards side by side. */
const order = [0, 1, 3, 4, 2, 5, 6, 7, 8, 9].map((i) => projects[i]);

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All work");
  const grid = useRef<HTMLUListElement>(null);
  const state = useRef<Flip.FlipState | null>(null);

  const choose = (f: Filter) => {
    if (f === filter) return;
    if (window.matchMedia(MOTION_OK).matches) state.current = Flip.getState(grid.current!.children);
    setFilter(f);
  };

  useGSAP(() => {
    ScrollTrigger.refresh();
    if (!state.current) return;
    Flip.from(state.current, {
      duration: 0.8, ease: "expo.inOut", absolute: true, scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.25 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.35 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    state.current = null;
  }, { dependencies: [filter], scope: grid });

  const count = filter === "All work" ? order.length : order.filter((p) => p.category === filter).length;
  return (
    <>
      <div role="group" aria-label="Filter projects" className="no-bar -mx-[clamp(1.25rem,5vw,5.5rem)] flex gap-x-8 overflow-x-auto px-[clamp(1.25rem,5vw,5.5rem)]">
        {(["All work", ...projectCategories] as Filter[]).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)} className="shrink-0 border-b-2 border-transparent py-3 font-medium text-body/80 transition-colors hover:text-ink aria-pressed:border-gold aria-pressed:text-ink">{f}</button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{count} sample projects shown</p>
      <ul ref={grid} className="relative mt-10 grid gap-x-8 gap-y-14 lg:mt-14 lg:grid-cols-12 lg:gap-y-20">
        {order.map((p) => {
          const show = filter === "All work" || p.category === filter;
          const shape = filter === "All work" ? p.shape : "standard";
          const img = photos[p.photo];
          return (
            <li key={p.title} data-flip-id={p.photo} className={`group ${show ? "" : "hidden"} ${spans[shape]}`}>
              <div className={`relative overflow-hidden rounded-3xl bg-mist/30 ${ratios[shape]}`}>
                <Image src={img.src} alt={img.alt} fill quality={82} placeholder="blur" sizes="(max-width: 1023px) 92vw, 64vw" className="object-cover transition-transform duration-[1.4s] ease-crown group-hover:scale-[1.045]" style={{ objectPosition: img.position }} />
                <span className="glass absolute left-4 top-4 !absolute rounded-full px-4 py-2 text-sm font-semibold">Sample project</span>
              </div>
              <div className={`mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2 ${shape === "tall" ? "lg:grid-cols-1" : ""}`}>
                <div>
                  <h2 className="d3 text-ink">{p.title}</h2>
                  <p className="mt-1 text-[0.9375rem]">{p.category}, {p.location}</p>
                </div>
                <p className="text-[0.9375rem]">{p.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
