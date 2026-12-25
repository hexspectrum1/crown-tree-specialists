/** Demonstration company details. Replace every value here before launch. */
export const site = {
  name: "Crown Tree Specialists",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: "+44 117 496 0284",
  phoneHref: "tel:+441174960284",
  email: "hello@crowntreespecialists.co.uk",
  city: "Bristol",
  country: "United Kingdom",
  hours: [
    { days: "Monday to Friday", time: "08:00–18:00" },
    { days: "Saturday", time: "09:00–14:00" },
    { days: "Sunday", time: "Emergency enquiries only" },
  ],
  areas: ["Clifton", "Redland", "Henleaze", "Westbury-on-Trym", "Stoke Bishop", "Southville", "Long Ashton", "Portishead", "Keynsham", "Thornbury", "Chipping Sodbury", "Bath"],
  // Placeholder links: point these at the real company profiles.
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/our-work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const;
