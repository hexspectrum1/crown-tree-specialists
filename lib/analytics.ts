declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }

/** GA4 measurement ID (public by design). Without one, nothing is loaded, tracked or asked. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const CONSENT_KEY = "crown-analytics-consent";

/** Safe to call anywhere: does nothing until GA4 is configured and the visitor has agreed. Never pass personal details. */
export function track(event: "quote_step" | "quote_submit" | "quote_start", params: Record<string, string | number> = {}) {
  if (typeof window !== "undefined") window.gtag?.("event", event, params);
}
