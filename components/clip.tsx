"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef } from "react";
import { MOTION_OK } from "@/lib/gsap";

/** Silent loop cut from the hero film. Loads and plays only while on screen, and never under reduced motion. */
export function Clip({ name, className = "" }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (!window.matchMedia(MOTION_OK).matches) return;
    const show = () => { v.style.opacity = "1"; };
    v.addEventListener("playing", show);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener("playing", show); v.pause(); };
  }, []);
  return <video ref={ref} src={asset(`/film/${name}.mp4`)} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" className={`absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 ${className}`} />;
}
