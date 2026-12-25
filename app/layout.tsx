import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Serif_Display, Manrope } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = DM_Serif_Display({ weight: "400", subsets: ["latin"], variable: "--font-dm-serif", display: "swap" });
const accent = Cormorant_Garamond({ weight: ["500"], style: ["normal", "italic"], subsets: ["latin"], variable: "--font-cormorant", display: "swap", preload: false });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Tree Surgeon Bristol | ${site.name}`, template: `%s | ${site.name}` },
  description: "Professional tree removal, tree surgery and stump grinding in Bristol and the surrounding area. Careful work, clear written quotations.",
  applicationName: site.name,
  formatDetection: { telephone: false },
  // Google Search Console: set the code from the "HTML tag" method to verify ownership.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION && { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }),
};

export const viewport: Viewport = { themeColor: "#0f1d2e", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${accent.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
