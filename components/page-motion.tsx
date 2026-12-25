"use client";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Scroll choreography for one page, driven by data attributes so page markup stays server-rendered:
 *   data-split     heading lines rise out of a mask
 *   data-clip      picture wipes open
 *   data-parallax  picture drifts inside its frame
 *   data-stagger   direct children arrive in sequence
 *   data-rule      hairline draws from the left
 * Mounted from app/template.tsx, so everything is created and reverted per navigation.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ok: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" }, (ctx) => {
        const { ok, wide } = ctx.conditions as { ok: boolean; wide: boolean };
        if (!ok || !scope.current) return;
        const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, scope.current!);
        // Anything already on screen when the page opens is left alone.
        const offscreen = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;
        const once = (trigger: Element, start = "top 86%") => ({ trigger, start, once: true });

        all("[data-split]").filter(offscreen).forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines", linesClass: "line",
            autoSplit: true,
            onSplit: (s) => gsap.from(s.lines, { yPercent: 130, duration: wide ? 1.2 : 0.9, stagger: 0.09, ease: "expo.out", scrollTrigger: once(el) }),
          });
        });

        all("[data-clip]").filter(offscreen).forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: wide ? 1.4 : 1, ease: "expo.inOut", scrollTrigger: { ...once(el), trigger: el.parentElement! }, clearProps: "clipPath" });
        });

        const drift = wide ? 7 : 3.5;
        all("[data-parallax]").forEach((el) => {
          gsap.fromTo(el, { yPercent: -drift }, { yPercent: drift, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });

        all("[data-stagger]").filter(offscreen).forEach((el) => {
          gsap.from(el.children, { y: wide ? 30 : 18, opacity: 0, duration: 0.9, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: once(el) });
        });

        all("[data-rule]").filter(offscreen).forEach((el) => {
          gsap.from(el, { scaleX: 0, transformOrigin: "0 50%", duration: 1.2, ease: "expo.out", scrollTrigger: once(el, "top 94%") });
        });

        const far = scope.current.querySelector<HTMLElement>("[data-far]");
        if (far) gsap.fromTo(far, { yPercent: wide ? 16 : 8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: far.closest("footer"), start: "top bottom", end: "bottom bottom", scrub: true } });
      });

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
      return () => window.removeEventListener("load", refresh);
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
