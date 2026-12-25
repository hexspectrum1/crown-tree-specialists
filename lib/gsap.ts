"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip);
  // Address bars showing and hiding must not re-measure the pinned film.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** The one Lenis instance, so menus and transitions can pause or move the scroll. */
export const scroller: { current: Lenis | null } = { current: null };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
