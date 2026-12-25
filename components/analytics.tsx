"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_KEY, GA_ID } from "@/lib/analytics";

/** Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is set and the visitor accepts. UK rules (PECR) require the opt-in. */
export function Analytics() {
  const [choice, setChoice] = useState<string | null>("pending");
  useEffect(() => { if (GA_ID) setChoice(localStorage.getItem(CONSENT_KEY)); }, []);
  if (!GA_ID || choice === "pending" || choice === "no") return null;
  const choose = (v: "yes" | "no") => { localStorage.setItem(CONSENT_KEY, v); setChoice(v); };
  if (choice === "yes")
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
        <Script id="ga4" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
      </>
    );
  return (
    <section aria-label="Cookie choice" className="fixed inset-x-3 bottom-3 z-[60] rounded-3xl bg-white p-5 text-sm shadow-xl sm:left-auto sm:max-w-sm">
      <p>May we use analytics cookies to see which pages are useful? The site works the same either way.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => choose("no")} className="btn btn-line !min-h-11 !px-4 !py-2">No thanks</button>
        <button type="button" onClick={() => choose("yes")} className="btn btn-line !min-h-11 !px-4 !py-2">Yes, that is fine</button>
      </div>
    </section>
  );
}
