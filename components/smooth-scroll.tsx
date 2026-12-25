"use client";
import { useRef } from "react";
import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { gsap, MOTION_OK, ScrollTrigger, scroller, useGSAP } from "@/lib/gsap";
import { basePath } from "@/lib/asset";
import { LogoMark } from "./logo";

/** Smooth scrolling and the curtain between pages. Lives in the root layout and never remounts. */
export function SmoothScroll() {
  const pathname = usePathname();
  const router = useRouter();
  const curtain = useRef<HTMLDivElement>(null);
  const covered = useRef(false);
  const failsafe = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia(MOTION_OK);
    let lenis: Lenis | null = null;
    const raf = (time: number) => lenis?.raf(time * 1000);
    const setup = () => {
      lenis?.destroy();
      lenis = null;
      if (mq.matches) {
        // Touch keeps native momentum: syncTouch is left off on purpose.
        lenis = new Lenis({ autoRaf: false, lerp: 0.11, anchors: { offset: 0 }, stopInertiaOnNavigate: true });
        lenis.on("scroll", ScrollTrigger.update);
      }
      scroller.current = lenis;
    };
    setup();
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    mq.addEventListener("change", setup);

    return () => {
      gsap.ticker.remove(raf);
      mq.removeEventListener("change", setup);
      lenis?.destroy();
      scroller.current = null;
    };
  }, []);

  // Cover the page, then navigate.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || /\.\w+$/.test(url.pathname)) return;
      if (!window.matchMedia(MOTION_OK).matches) return;
      e.preventDefault();
      if (covered.current) return;
      covered.current = true;
      scroller.current?.stop();
      const el = curtain.current!;
      gsap.killTweensOf([el, el.querySelector("svg")]);
      gsap
        .timeline({ onComplete: () => router.push((url.pathname.slice(basePath.length) || "/") + url.search + url.hash, { scroll: true }) })
        .set(el, { visibility: "visible" })
        .fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "expo.inOut" })
        .fromTo(el.querySelector("svg"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.25);
      failsafe.current = window.setTimeout(reveal, 6000);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  function reveal() {
    window.clearTimeout(failsafe.current);
    if (!covered.current) return;
    covered.current = false;
    scroller.current?.start();
    gsap.to(curtain.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.75,
      delay: 0.08,
      ease: "expo.inOut",
      onComplete: () => gsap.set(curtain.current, { visibility: "hidden" }),
    });
  }

  useGSAP(
    () => {
      if (!covered.current) return;
      if (!location.hash) {
        window.scrollTo(0, 0);
        scroller.current?.scrollTo(0, { immediate: true, force: true });
      }
      ScrollTrigger.refresh();
      reveal();
    },
    { dependencies: [pathname], revertOnUpdate: false },
  );

  return (
    <>
      <div ref={curtain} aria-hidden="true" className="invisible fixed inset-0 z-[100] grid place-items-center bg-ink text-champagne">
        <LogoMark className="h-24 w-auto" />
      </div>
    </>
  );
}
