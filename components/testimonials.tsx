"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials as base } from "@/lib/content";
import { useRecords } from "@/lib/demo/live";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

export function Testimonials() {
  const saved = useRecords("testimonials");
  const testimonials = saved ?? base;
  const [n, setI] = useState(0);
  const i = Math.min(n, Math.max(0, testimonials.length - 1));
  const touched = useRef(false);
  const quote = useRef<HTMLQuoteElement>(null);
  const go = (d: number) => { touched.current = true; setI((n) => (n + d + testimonials.length) % testimonials.length); };

  useGSAP(() => {
    if (!touched.current || !window.matchMedia(MOTION_OK).matches) return;
    const s = SplitText.create(quote.current, { type: "lines", mask: "lines", linesClass: "line" });
    gsap.from(s.lines, { yPercent: 125, duration: 0.9, stagger: 0.07, ease: "expo.out", onComplete: () => s.revert() });
  }, { dependencies: [i], revertOnUpdate: true });

  const t = testimonials[i];
  if (!t) return null;
  const arrow = "grid size-14 place-items-center rounded-full border border-ink/50 text-ink transition-colors duration-300 hover:bg-ink hover:text-pearl";
  return (
    <section aria-labelledby="reviews-title" className="sec bg-white text-ink">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="reviews-title" className="d3">What clients might say</h2>
          <p className="tag text-slate">Demo data: not real reviews</p>
        </div>
        {/* Every quote occupies the same grid cell, so the section never changes height. */}
        <div className="mt-12 grid lg:mt-16" aria-live="polite">
          {testimonials.map((x, k) => (
            <figure key={x.id} aria-hidden={k !== i} className={`[grid-area:1/1] ${k === i ? "" : "invisible"}`}>
              <blockquote ref={k === i ? quote : undefined} className="max-w-[26ch] font-accent text-[clamp(1.9rem,4.2vw,4.5rem)] italic leading-[1.08]">{x.quote}</blockquote>
              <figcaption className="mt-8 text-body"><span className="font-semibold">{x.name}</span><span className="block">{x.detail}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} className={arrow}><ArrowLeft aria-hidden="true" strokeWidth={1.5} /><span className="sr-only">Previous quote</span></button>
          <button type="button" onClick={() => go(1)} className={arrow}><ArrowRight aria-hidden="true" strokeWidth={1.5} /><span className="sr-only">Next quote</span></button>
          <span className="ml-3 text-sm">{i + 1} of {testimonials.length}<span className="sr-only">, {t.detail}</span></span>
        </div>
      </div>
    </section>
  );
}
