"use client";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { useRef } from "react";
import { coverRect, locate, marks, shotEnd, shots, shotStart } from "@/lib/film";
import { FrameSequence } from "@/lib/frame-sequence";
import { site } from "@/lib/site";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** One step per shot of the film, in order. The first is the page heading; the eighth shot is the finished garden. */
const steps = [
  { title: "We climb it on spurs", text: "" },
  { title: "Cut from the top down", text: "The climber works down the tree, one section at a time." },
  { title: "Every limb comes down on rope", text: "The ground crew guides each one away from the house." },
  { title: "The crane lifts the trunk over the roof", text: "Slung, balanced and swung clear of the tiles." },
  { title: "The last of the trunk drops", text: "It lands flat, with the crew standing well clear." },
  { title: "All the brush gets chipped", text: "Branches go in one end and leave as woodchip." },
  { title: "We grind the stump out", text: "Taken below the soil, so the lawn can grow back." },
];
const number = (i: number) => String(i + 1).padStart(2, "0");

/** Share of the pinned scroll spent on the film. The rest frames the last shot for the next section. */
const FILM_SHARE = 0.88;

export function HeroFilm() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = stage.current!;
        const cv = canvas.current!;
        const ctx = cv.getContext("2d", { alpha: false })!;
        const touch = window.matchMedia("(pointer: coarse)").matches;
        const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

        let w = 0;
        let h = 0;
        let portrait = false;
        let step = 2;
        let seq: FrameSequence | null = null;
        let started = false;

        let target = 0;
        let current = 0;
        let dirty = true;
        let painted = "";

        const range = (k: number) => [Math.ceil(shotStart(k) / step), Math.floor(shotEnd(k) / step)] as const;

        const openSequence = () => {
          seq?.destroy();
          step = portrait ? 3 : 2;
          seq = new FrameSequence({
            base: asset(portrait ? "/hero/m" : "/hero/d"),
            count: portrait ? 227 : 340,
            anchors: shots.map((_, k) => range(k)[0]),
            has: (i) => shots.some((_, k) => { const [lo, hi] = range(k); return i >= lo && i <= hi; }),
            coarse: portrait ? 8 : 10,
            keep: portrait ? 9 : 12,
            ahead: saveData ? 0 : portrait ? 32 : 44,
            parallel: touch ? 5 : 8,
            onReady: () => { dirty = true; },
          });
          painted = "";
          if (started) seq.start();
        };

        const measure = () => {
          const nw = el.clientWidth;
          const nh = el.clientHeight;
          if (nw === w && nh === h) return;
          w = nw;
          h = nh;
          const wasPortrait = portrait;
          portrait = w / h <= 0.75;
          // Never render below screen sharpness, never waste memory far above the source.
          const dpr = Math.min(window.devicePixelRatio || 1, 2, 2880 / Math.max(w, h));
          cv.width = Math.round(w * Math.max(dpr, 1));
          cv.height = Math.round(h * Math.max(dpr, 1));
          ctx.imageSmoothingQuality = "high";
          painted = "";
          dirty = true;
          if (!seq || wasPortrait !== portrait) openSequence();
        };

        const blit = (bmp: ImageBitmap, shot: number, alpha: number) => {
          const r = coverRect(w, h, shot, portrait);
          ctx.globalAlpha = alpha;
          ctx.drawImage(bmp, r.x, r.y, r.vw, r.vh, 0, 0, cv.width, cv.height);
        };

        /** Paints the frame for `current`. Returns false if nothing suitable is decoded yet. */
        const paint = (moving: boolean) => {
          if (!seq) return false;
          const at = locate(Math.min(1, current / FILM_SHARE));
          const [lo, hi] = range(at.shot);
          const f = Math.min(hi, Math.max(lo, at.frame / step));
          seq.seek(f);
          const a = Math.floor(f);
          const mix = f - a;
          const A = seq.get(a);
          const B = a + 1 <= hi ? seq.get(a + 1) : undefined;
          // Blend neighbouring frames in motion, settle on a single crisp frame at rest.
          if (moving && A && B && mix > 0.08 && mix < 0.92) {
            blit(A, at.shot, 1);
            blit(B, at.shot, mix);
            painted = "";
            return true;
          }
          const n = Math.round(f);
          const exact = seq.get(n);
          const bmp = exact ?? seq.nearest(n, lo, hi);
          if (!bmp) return false;
          const key = exact ? `${n}` : "";
          if (!key || key !== painted) blit(bmp, at.shot, 1);
          painted = key;
          return true;
        };

        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
        const at = (k: number) => marks[k] * FILM_SHARE;
        const q = gsap.utils.selector(root);
        tl.to(q("[data-title]"), { yPercent: -35, autoAlpha: 0, duration: at(1) * 0.3, ease: "power1.in" }, at(1) * 0.68);
        tl.to(q("[data-lead]"), { opacity: 0.3, duration: at(1) * 0.3 }, at(1) * 0.7);
        steps.forEach((_, i) => {
          if (i === 0) return;
          const from = at(i);
          const to = at(i + 1);
          const item = q(`[data-step="${i}"]`);
          tl.fromTo(item, { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.022, ease: "power2.out" }, from + 0.004);
          tl.to(item, { autoAlpha: 0, y: -30, duration: 0.018, ease: "power2.in" }, to - 0.02);
        });
        tl.to(q("[data-scrim]"), { opacity: 0.35, duration: 0.1 }, at(7));
        // Fading to almost nothing, not to zero, keeps the layer alive. Dropping it stalls the graphics card mid-scroll.
        tl.to(q("[data-scrim]"), { opacity: 0.002, duration: 0.08 }, FILM_SHARE);
        tl.to(q("[data-lead]"), { opacity: 0.002, duration: 0.05 }, at(7));
        const inset = () => (window.innerWidth < 1024 ? "inset(17% 5% 13% 5%)" : "inset(16% 14% 10% 14%)");
        tl.fromTo(media.current, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: inset(), duration: 1 - FILM_SHARE - 0.01, ease: "power1.inOut" }, FILM_SHARE);
        tl.set({}, {}, 1);

        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: () => `+=${window.innerHeight * (window.innerWidth < 1024 ? 3.3 : 4)}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => { target = s.progress; },
          onRefresh: (s) => { target = s.progress; },
        });

        let last = performance.now();
        const tick = () => {
          const now = performance.now();
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          const gap = target - current;
          const moving = Math.abs(gap) > 0.00006;
          current = moving ? current + gap * (1 - Math.exp(-dt * (touch ? 11 : 15))) : target;

          if (moving || dirty) {
            dirty = false;
            if (paint(moving)) cv.style.opacity = "1";
            if (moving) dirty = true;
            tl.progress(current);
          }
        };

        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        gsap.ticker.add(tick);

        // Stop all work once the film has left the screen.
        const io = new IntersectionObserver(([e]) => {
          if (e.isIntersecting) {
            gsap.ticker.add(tick);
          } else {
            gsap.ticker.remove(tick);
          }
        });
        io.observe(el);

        // The poster paints first. Film data waits until the page itself has loaded.
        const begin = () => { started = true; seq?.start(); };
        if (document.readyState === "complete") begin();
        else window.addEventListener("load", begin, { once: true });

        return () => {
          window.removeEventListener("load", begin);
          gsap.ticker.remove(tick);
          io.disconnect();
          ro.disconnect();
          trigger.kill();
          seq?.destroy();
          seq = null;
          cv.style.opacity = "0";
        };
      });
    },
    { scope: root },
  );

  const fill = "absolute inset-0 size-full";
  return (
    <div ref={root} data-film className="bg-white">
      <section ref={stage} aria-labelledby="hero-title" className="stage on-dark relative w-full overflow-hidden text-pearl">
        <div ref={media} className={`${fill} overflow-hidden bg-ink [will-change:clip-path]`}>
          <picture>
            <source media="(max-aspect-ratio: 3/4)" srcSet={asset("/hero/m/000.webp")} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/hero/d/000.webp")} alt="Arborist climbing a mature tree beside a house in summer sunlight" fetchPriority="high" className={`${fill} film-still`} />
          </picture>
          <canvas ref={canvas} aria-hidden="true" className={`${fill} [will-change:opacity] opacity-0 motion-reduce:hidden`} />
          <div data-lead className={`${fill} [will-change:opacity] bg-[radial-gradient(70%_105%_at_0%_85%,rgb(15_29_46/0.82),rgb(15_29_46/0.5)_45%,transparent_78%)]`} />
          <div data-scrim className={`${fill} [will-change:opacity] bg-[linear-gradient(to_top,rgb(15_29_46/0.82)_0%,rgb(15_29_46/0.4)_32%,transparent_62%)] [@media(max-height:600px)]:bg-ink/50`} />
        </div>

        <div className="stage-safe pointer-events-none absolute inset-0 flex flex-col justify-end">
          <div className="wrap relative pb-10 lg:pb-16">
            <div data-title className="[will-change:transform,opacity] text-white [&_a]:pointer-events-auto">
              <p className="fade-in mb-3 font-display text-[1.5rem] leading-none text-champagne lg:mb-4 lg:text-[2rem]"><span className="sr-only">Step </span>01</p>
              <h1 id="hero-title" className="display rise text-[clamp(2.9rem,7vw,8.25rem)] [@media(max-width:359px)]:text-[2.5rem]">
                <span><span>We climb it </span></span>
                <span><span style={{ "--i": 1 } as React.CSSProperties}>on spurs</span></span>
              </h1>
              <div className="fade-in">
                <p className="lede mt-5 max-w-[36rem] text-pearl/95 [@media(max-height:600px)]:hidden">Tree removal and tree surgery in {site.city}. Scroll to follow one job from standing tree to clear lawn.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-9">
                  <Link href="/request-a-quote" className="btn btn-main">Request a free quote</Link>
                  <Link href="/services" className="btn btn-glass glass">Explore our services</Link>
                </div>
              </div>
            </div>
          </div>
          {steps.map((c, i) => i > 0 && (
            <div key={c.title} className="stage-safe absolute inset-x-0 bottom-0">
              <div className="wrap pb-10 lg:pb-16">
                <div data-step={i} className="invisible [will-change:transform,opacity] max-w-[34rem] text-white [text-shadow:0_1px_24px_rgb(8_16_28/0.55)] lg:max-w-[46rem]">
                  <p className="font-display text-[1.5rem] leading-none text-champagne lg:text-[2rem]">{number(i)}</p>
                  <p className="display mt-3 text-[clamp(2.4rem,5vw,5.75rem)] lg:mt-4">{c.title}</p>
                  <p className="lede mt-3">{c.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <a href="#services" className="absolute left-1/2 top-24 z-10 -translate-x-1/2 -translate-y-40 bg-pearl px-5 py-3 text-sm font-semibold text-ink focus:translate-y-0">Skip the film</a>
      </section>
    </div>
  );
}
