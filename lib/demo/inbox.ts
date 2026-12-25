"use client";
import type { Field } from "@/lib/quote";
import { shrink } from "@/lib/shrink";
import { read, write } from "./storage";
import type { Lead } from "./types";

export const INBOX = "inbox";
export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`.toUpperCase();

/** Leaves an enquiry where the demo dashboard will find it. Nothing leaves this browser. */
export async function fileEnquiry(v: Record<Field, string>, files: File[]) {
  const photos = await Promise.all(files.map(async (f) => ({ name: f.name, src: await shrink(f) })));
  const lead: Lead = {
    id: newId("CTS"), name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim(), postcode: v.postcode.trim().toUpperCase(), service: v.service,
    height: v.height, property: v.property, trees: v.trees, description: v.description.trim(), contact: v.contact, photos,
    createdAt: new Date().toISOString(), source: "Website form", status: "New", priority: v.service === "Emergency Tree Work" ? "High" : "Medium", notes: [], origin: "form",
  };
  const waiting = read<Lead[]>(INBOX) ?? [];
  try {
    write(INBOX, [lead, ...waiting]);
    return { id: lead.id, photosKept: true };
  } catch {
    // Browser storage is nearly full: keep the enquiry, drop the pictures, and say so.
    write(INBOX, [{ ...lead, photos: photos.map(({ name }) => ({ name })) }, ...waiting]);
    return { id: lead.id, photosKept: false };
  }
}
