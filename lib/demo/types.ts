export const leadStatuses = ["New", "Contacted", "Quote Requested", "Quote Sent", "Won", "Lost"] as const;
export type LeadStatus = (typeof leadStatuses)[number];
export const priorities = ["High", "Medium", "Low"] as const;
export type Priority = (typeof priorities)[number];
export const leadSources = ["Website form", "Google search", "Google Business Profile", "Referral", "Phone call", "Social media"] as const;

export type LeadPhoto = { name: string; /** A photo key from lib/photos.ts, or a data URL. Missing when the browser could not read the file. */ src?: string };
export type Lead = {
  id: string; name: string; email: string; phone: string; postcode: string; service: string; height: string; property: string; trees: string;
  description: string; contact: string; photos: LeadPhoto[]; createdAt: string; source: string; status: LeadStatus; priority: Priority;
  notes: { id: string; at: string; text: string }[];
  /** Where the record came from, so visitors can tell fiction from their own test entry. */
  origin: "seed" | "form" | "manual";
};
export type ServiceRecord = { id: string; name: string; short: string; intro: string; from: number | null };
export type PriceRecord = { id: string; service: string; category: string; from: number; note: string };
export type ProjectRecord = { id: string; title: string; category: string; location: string; text: string; photo: string; before: string; after: string };
export type TestimonialRecord = { id: string; quote: string; name: string; detail: string };
export type Settings = { name: string; phone: string; email: string; city: string; areas: string[]; instagram: string; facebook: string; linkedin: string };
export type Activity = { id: string; at: string; text: string; lead?: string };

export type Collections = { leads: Lead; services: ServiceRecord; prices: PriceRecord; projects: ProjectRecord; testimonials: TestimonialRecord; activity: Activity };
export type CollectionName = keyof Collections;
