"use client";
import { useSyncExternalStore } from "react";
import { defaultCrm, type CrmConfig } from "./crm-config";
import { INBOX, newId } from "./inbox";
import { defaultSettings } from "./live";
import { seedActivity, seedLeads, seedPrices, seedProjects, seedServices, seedTestimonials } from "./seed";
import { clearAll, read, watch, write } from "./storage";
import type { Activity, CollectionName, Collections, Lead, Settings } from "./types";

export type Db = { [K in CollectionName]: Collections[K][] } & { settings: Settings; crm: CrmConfig };

/**
 * Everything the dashboard needs from a backend. The demo uses browser storage. A live site implements the same five
 * calls against an authenticated API and swaps the `backend` constant below: no screen has to change.
 */
export interface Backend {
  load(): Promise<Db>;
  put<K extends CollectionName>(name: K, record: Collections[K]): Promise<void>;
  remove(name: CollectionName, id: string): Promise<void>;
  set<K extends "settings" | "crm">(name: K, value: Db[K]): Promise<void>;
  reset(): Promise<void>;
  watch(changed: () => void): () => void;
}

const names: CollectionName[] = ["leads", "services", "prices", "projects", "testimonials", "activity"];
const snapshot = (): Db => {
  const waiting = read<Lead[]>(INBOX) ?? [];
  const stored = read<Lead[]>("leads") ?? seedLeads();
  // Enquiries from the public form wait in an inbox, so the form never has to load the dashboard's data.
  const fresh = waiting.filter((w) => !stored.some((l) => l.id === w.id));
  const leads = [...fresh, ...stored];
  const activity = [...fresh.map((l) => ({ id: `a-${l.id}`, at: l.createdAt, lead: l.id, text: `${l.name} sent an enquiry through the website form` })), ...(read<Activity[]>("activity") ?? seedActivity(stored))];
  if (waiting.length) { write("leads", leads); write("activity", activity); write(INBOX, []); }
  return {
    leads, activity, services: read("services") ?? seedServices(), prices: read("prices") ?? seedPrices(), projects: read("projects") ?? seedProjects(), testimonials: read("testimonials") ?? seedTestimonials(),
    settings: { ...defaultSettings, ...read<Settings>("settings") }, crm: { ...defaultCrm(), ...read<CrmConfig>("crm") },
  };
};
const browserBackend: Backend = {
  load: async () => snapshot(),
  put: async (name, record) => {
    const list = snapshot()[name] as { id: string }[];
    const i = list.findIndex((r) => r.id === record.id);
    if (i >= 0) list[i] = record;
    else if (name === "leads" || name === "activity") list.unshift(record);
    else list.push(record);
    write(name, name === "activity" ? list.slice(0, 60) : list);
  },
  remove: async (name, id) => write(name, (snapshot()[name] as { id: string }[]).filter((r) => r.id !== id)),
  set: async (name, value) => write(name, value),
  reset: async () => clearAll(),
  watch,
};
const backend: Backend = browserBackend;

type State = { db: Db | null; error: string };
let state: State = { db: null, error: "" };
const listeners = new Set<() => void>();
const publish = (next: Partial<State>) => { state = { ...state, ...next }; listeners.forEach((l) => l()); };
const reload = () => backend.load().then((db) => publish({ db }), () => publish({ error: "The demo data could not be read. Allow this site to store data in your browser, then reload the page." }));

let stop: (() => void) | undefined;
const subscribe = (l: () => void) => {
  listeners.add(l);
  if (listeners.size === 1) { void reload(); stop = backend.watch(() => void reload()); }
  return () => { listeners.delete(l); if (!listeners.size) stop?.(); };
};
const server: State = { db: null, error: "" };
export const useStore = () => useSyncExternalStore(subscribe, () => state, () => server);

/** Runs a change and reports a plain-English problem instead of failing silently. */
async function attempt(work: () => Promise<void>) {
  try { await work(); publish({ error: "" }); return true; }
  catch {
    publish({ error: "That change was not saved. This browser's demo storage may be full: remove some uploaded pictures, or reset the demo data." });
    await reload();
    return false;
  }
}
export const save = <K extends CollectionName>(name: K, record: Collections[K]) => attempt(() => backend.put(name, record));
export const remove = (name: CollectionName, id: string) => attempt(() => backend.remove(name, id));
export const setValue = <K extends "settings" | "crm">(name: K, value: Db[K]) => attempt(() => backend.set(name, value));
export const resetDemo = () => attempt(() => backend.reset());
export const logActivity = (text: string, lead?: string) => save("activity", { id: newId("A"), at: new Date().toISOString(), text, lead });
export const dismissError = () => publish({ error: "" });
export { names as collectionNames };
