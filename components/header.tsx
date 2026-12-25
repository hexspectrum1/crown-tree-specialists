"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Menu, Phone, X } from "lucide-react";
import { gsap, MOTION_OK, scroller } from "@/lib/gsap";
import { nav, site } from "@/lib/site";
import { Logo } from "./logo";

export function Header() {
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [dock, setDock] = useState(false);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      const film = document.querySelector("[data-film]");
      // Down hides the bar at once, up brings it straight back.
      if (y <= 10) {
        setHidden(false);
        last = y;
      } else if (Math.abs(y - last) > 6) {
        setHidden(y > last);
        last = y;
      }
      const past = film ? film.getBoundingClientRect().bottom < 0 : y > 500;
      setAway(y > window.innerHeight * 0.6);
      const foot = document.querySelector("footer");
      setDock(past && !!foot && foot.getBoundingClientRect().top > window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const close = () => {
    const d = menu.current;
    if (!d?.open) return;
    setOpen(false);
    scroller.current?.start();
    document.documentElement.style.overflow = "";
    const done = () => {
      d.close();
      gsap.set(d, { clearProps: "clipPath" });
    };
    if (window.matchMedia(MOTION_OK).matches) gsap.to(d, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.5, ease: "expo.inOut", onComplete: done });
    else done();
  };

  const show = () => {
    const d = menu.current!;
    gsap.killTweensOf(d);
    d.showModal();
    setOpen(true);
    scroller.current?.stop();
    document.documentElement.style.overflow = "hidden";
    if (window.matchMedia(MOTION_OK).matches) {
      gsap.fromTo(d, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(d.querySelectorAll("[data-item]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, delay: 0.3, ease: "expo.out" });
    }
  };

  // Navigation finished behind the curtain: shut the menu without a second animation.
  useEffect(() => {
    const d = menu.current;
    if (d?.open) {
      gsap.killTweensOf(d);
      gsap.set(d, { clearProps: "clipPath" });
      d.close();
    }
    document.documentElement.style.overflow = "";
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  const toTop = () => {
    if (scroller.current) scroller.current.scrollTo(0, { duration: 1.4, force: true });
    else window.scrollTo(0, 0);
  };

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`on-dark fixed inset-x-0 top-0 z-50 px-3 pt-3 text-white transition-transform duration-500 ease-crown focus-within:translate-y-0 lg:px-6 lg:pt-5 ${hidden && !open ? "-translate-y-[130%]" : ""}`}
      >
        <div className={`glass mx-auto flex h-16 max-w-[88rem] items-center justify-between rounded-full pl-5 pr-2 transition-colors duration-500 lg:h-[4.5rem] lg:pl-7 lg:pr-3 ${solid ? "[--tint:0.88]" : "[--tint:0.62]"}`}>
          <Link href="/" aria-label={`${site.name}, home`}><Logo /></Link>
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={`bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat py-2 text-[0.9375rem] font-medium transition-[background-size] duration-500 ease-crown [background-position:0_100%] hover:[background-size:100%_1px] ${active(n.href) ? "[background-size:100%_1px]" : "[background-size:0%_1px]"}`}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/request-a-quote" className="btn btn-main !min-h-12 !px-6 !py-2 !text-[0.9375rem]">Request a quote</Link>
          </nav>
          <button ref={opener} type="button" onClick={show} aria-haspopup="dialog" aria-expanded={open} className="grid size-12 place-items-center lg:hidden">
            <Menu aria-hidden="true" strokeWidth={1.5} className="size-7" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        data-lenis-prevent
        className="menu on-dark overflow-y-auto bg-ink/80 text-white backdrop-blur-2xl backdrop-saturate-150"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => {
          const a = (e.target as Element).closest("a");
          if (a && new URL(a.href).pathname === location.pathname) close();
        }}
      >
        <div className="wrap flex min-h-full flex-col pb-10">
          <div className="flex h-20 shrink-0 items-center justify-between">
            <Link href="/" aria-label={`${site.name}, home`}><Logo /></Link>
            <button type="button" onClick={close} className="-mr-3 grid size-12 place-items-center">
              <X aria-hidden="true" strokeWidth={1.5} className="size-7" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-8">
            <ul>
              {nav.map((n) => (
                <li key={n.href} data-item>
                  <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className="block py-1.5 font-display text-[clamp(2.5rem,12vw,4rem)] leading-[1.15] aria-[current=page]:text-champagne">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div data-item className="grid gap-5">
            <Link href="/request-a-quote" className="btn btn-main">Request a free quote</Link>
            <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
              <a href={site.phoneHref} className="py-2">{site.phone}</a>
              <a href={`mailto:${site.email}`} className="break-all py-2">{site.email}</a>
            </div>
          </div>
        </div>
      </dialog>

      {/* On phones it sits above the call bar whenever that is showing. */}
      <button
        type="button"
        onClick={toTop}
        inert={!away}
        className={`glass on-dark !fixed right-3 z-40 grid size-12 place-items-center rounded-full transition-[opacity,bottom,background-color] duration-500 ease-crown [--tint:0.8] hover:text-champagne ${dock && pathname !== "/request-a-quote" ? "bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+4.5rem)] lg:bottom-5" : "bottom-5"} ${away ? "" : "opacity-0"}`}
      >
        <ArrowUp aria-hidden="true" strokeWidth={1.75} className="size-5" />
        <span className="sr-only">Back to top</span>
      </button>

      {/* Thumb-reach actions on phones and tablets */}
      <div
        inert={!dock || pathname === "/request-a-quote"}
        className={`glass on-dark !fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-[auto_1fr] items-center gap-1 rounded-full p-1.5 transition-transform duration-500 ease-crown [--tint:0.88] lg:hidden ${dock && pathname !== "/request-a-quote" ? "" : "translate-y-[200%]"}`}
      >
        <a href={site.phoneHref} className="flex min-h-12 items-center gap-2.5 px-6 font-semibold">
          <Phone aria-hidden="true" strokeWidth={1.6} className="size-[1.1rem]" />Call
        </a>
        <Link href="/request-a-quote" className="btn btn-main !min-h-12 !px-4 !py-2">Request a free quote</Link>
      </div>
    </>
  );
}
