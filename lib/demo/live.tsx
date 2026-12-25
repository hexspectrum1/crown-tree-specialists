"use client";
import { useMemo, useSyncExternalStore, type ReactNode } from "react";
import { site } from "@/lib/site";
import { readRaw, watch } from "./storage";
import type { CollectionName, Collections, Settings } from "./types";

/** Dashboard edits saved in this browser, or null when there are none. Pages are always built with the real defaults. */
export function useOverride<T>(key: string): T | null {
  const raw = useSyncExternalStore(watch, () => readRaw(key), () => null);
  return useMemo(() => { try { return raw ? (JSON.parse(raw) as T) : null; } catch { return null; } }, [raw]);
}
export const useRecords = <K extends CollectionName>(name: K) => useOverride<Collections[K][]>(name);

export function Live<K extends CollectionName>({ of, id, field, money, children }: { of: K; id: string; field: keyof Collections[K]; money?: boolean; children: ReactNode }) {
  const v = useRecords(of)?.find((r) => r.id === id)?.[field];
  if (v === undefined || v === null || v === "") return children;
  return money ? `£${Number(v).toLocaleString("en-GB")}` : String(v);
}

export const defaultSettings: Settings = {
  name: site.name, phone: site.phone, email: site.email, city: site.city, areas: [...site.areas],
  instagram: site.social[0].href, facebook: site.social[1].href, linkedin: site.social[2].href,
};
export function useSettings(): Settings {
  const o = useOverride<Partial<Settings>>("settings");
  return o ? { ...defaultSettings, ...o } : defaultSettings;
}
export const Setting = ({ name }: { name: "name" | "city" }) => useSettings()[name];
export const PhoneLink = ({ className, children }: { className?: string; children?: ReactNode }) => {
  const { phone } = useSettings();
  return <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={className}>{children}{phone}</a>;
};
export const EmailLink = ({ className, children }: { className?: string; children?: ReactNode }) => {
  const { email } = useSettings();
  return <a href={`mailto:${email}`} className={className}>{children}<span className="min-w-0 break-words">{email}</span></a>;
};
export const Areas = ({ className }: { className?: string }) => {
  const { areas } = useSettings();
  return <p className={className}>{areas.map((a, i) => <span key={a}>{a}{i < areas.length - 1 ? "," : "."}</span>)}</p>;
};
