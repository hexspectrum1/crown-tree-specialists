import { useId } from "react";

/** A solid canopy with the trunk and two boughs cut out of it. The cut becomes the trunk below. */
export function LogoMark({ className }: { className?: string }) {
  const cut = useId();
  return (
    <svg viewBox="0 0 44 54" className={className} aria-hidden="true">
      <mask id={cut} maskUnits="userSpaceOnUse" x="0" y="0" width="44" height="54">
        <rect width="44" height="54" fill="#fff" />
        <path d="M22 44V14M22 34L11.5 23.5M22 27L30.5 18.5" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
      </mask>
      <circle cx="22" cy="22" r="21" fill="currentColor" mask={`url(#${cut})`} />
      <path d="M20.5 42.9h3V54h-3z" fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-9 w-auto shrink-0 text-champagne lg:h-10" />
      <span className="font-display text-[1.6rem] leading-none lg:text-[1.75rem]">Crown</span>
      <span aria-hidden="true" className="h-7 w-px bg-white/35" />
      <span className="text-[0.75rem] font-medium leading-[1.25] lg:text-[0.8125rem]">{" "}Tree <br />Specialists</span>
    </span>
  );
}
