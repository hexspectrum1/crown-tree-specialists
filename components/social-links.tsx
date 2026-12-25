"use client";
import { useSettings } from "@/lib/demo/live";

const icons: Record<string, React.ReactNode> = {
  Instagram: <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" /></g>,
  Facebook: <path fill="currentColor" d="M13.7 21v-8h2.7l.5-3.3h-3.2V7.6c0-1 .4-1.7 1.8-1.7H17V3.1C16.7 3 15.7 3 14.7 3c-2.6 0-4.3 1.5-4.3 4.300v2.400H7.600V13h2.800v8z" />,
  LinkedIn: <path fill="currentColor" d="M4 9h3.600v11.500H4zM5.8 3.500a2 2 0 1 1 0 4.1 2 2 0 0 1 0-4.100zM10 9h3.400v1.600c.6-1 1.8-1.9 3.5-1.9 3.2 0 4.1 2 4.1 5v6.800h-3.600v-6.100c0-1.5-.2-2.8-1.8-2.8-1.7 0-2 1.3-2 2.700v6.200H10z" />,
};

export function SocialLinks() {
  const s = useSettings();
  return [["Instagram", s.instagram], ["Facebook", s.facebook], ["LinkedIn", s.linkedin]].filter(([, href]) => href.startsWith("https://")).map(([label, href]) => (
    <li key={label}>
      <a href={href} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center rounded-full border border-pearl/70 transition-colors duration-300 hover:border-champagne hover:bg-champagne hover:text-ink">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">{icons[label]}</svg>
        <span className="sr-only">{label}</span>
      </a>
    </li>
  ));
}
