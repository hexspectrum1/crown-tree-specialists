"use client";
import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { AnyImage } from "./any-image";

/** Before and after in one frame. The control is a real range input, so it works with touch, mouse and keyboard. */
export function Compare({ before, after, className = "aspect-[4/3] lg:aspect-[16/9]", sizes = "(max-width: 1023px) 92vw, 88vw" }: { before: string; after: string; className?: string; sizes?: string }) {
  const [at, setAt] = useState(50);
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  useGSAP(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    const o = { v: 92 };
    ScrollTrigger.create({ trigger: root.current, start: "top 70%", once: true, onEnter: () => gsap.to(o, { v: 50, duration: 1.8, ease: "expo.inOut", onUpdate: () => { if (!touched.current) setAt(o.v); } }) });
  }, { scope: root });
  return (
    <div ref={root} className={`relative overflow-hidden rounded-3xl bg-mist ${className}`}>
      <AnyImage src={after} sizes={sizes} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}><AnyImage src={before} sizes={sizes} /></div>
      <span className="glass [--tint:0.7] absolute left-3 top-3 rounded-full px-4 py-1.5 text-sm font-semibold transition-opacity lg:left-5 lg:top-5" style={{ opacity: at > 14 ? 1 : 0 }}>Before</span>
      <span className="glass-light absolute right-3 top-3 rounded-full px-4 py-1.5 text-sm font-semibold transition-opacity lg:right-5 lg:top-5" style={{ opacity: at < 86 ? 1 : 0 }}>After</span>
      <input type="range" min={0} max={100} step={1} value={Math.round(at)} aria-label="Compare before and after" aria-valuetext={`${Math.round(at)}% before`} onChange={(e) => { touched.current = true; setAt(Number(e.target.value)); }} className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y opacity-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-pearl peer-focus-visible:w-1.5" style={{ left: `${at}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-pearl text-ink shadow-md"><MoveHorizontal className="size-5" /></span>
      </div>
    </div>
  );
}
