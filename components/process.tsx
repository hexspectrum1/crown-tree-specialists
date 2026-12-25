"use client";
import { useRef } from "react";
import { process } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";

/** Five steps descending like a lowered load. The line between them follows the scroll. */
export function Process() {
  const root = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step]", root.current!).forEach((el) => {
          const q = gsap.utils.selector(el);
          gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", end: "top 42%", scrub: 0.6 } })
            .fromTo(q("[data-drop]"), { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0)
            .fromTo(q("[data-num]"), { opacity: 0.25 }, { opacity: 1, ease: "none" }, 0)
            .fromTo(q("[data-body]"), { opacity: 0.35, y: 24 }, { opacity: 1, y: 0, ease: "none" }, 0);
        });
      });
    },
    { scope: root },
  );
  const col = ["lg:col-start-1", "lg:col-start-3", "lg:col-start-5", "lg:col-start-7", "lg:col-start-9"];
  return (
    <ol ref={root} className="grid lg:grid-cols-12 lg:gap-x-8">
      {process.map((s, i) => (
        <li key={s.title} data-step className={`relative pb-12 pl-8 last:pb-0 lg:col-span-4 lg:pb-8 lg:pl-10 ${col[i]}`}>
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-body/20" />
          <span data-drop aria-hidden="true" className="absolute inset-y-0 left-0 w-[2px] origin-top bg-gold" />
          <span data-num aria-hidden="true" className="block font-accent lining-nums text-[clamp(4.5rem,7.5vw,8rem)] leading-[0.8] text-ink">{i + 1}</span>
          <div data-body className="mt-5 max-w-sm">
            <h3 className="d3 text-ink">{s.title}</h3>
            <p className="mt-3">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
