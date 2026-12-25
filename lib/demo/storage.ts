"use client";
/**
 * Browser storage for the demonstration. This is NOT a database: it lives in one browser, on one device,
 * and anyone using that browser can read it. See docs/PRODUCTION.md for what replaces it.
 */
const PREFIX = "crown-demo:v1:";
const EVENT = "crown-demo-change";

export const readRaw = (key: string) => {
  try { return localStorage.getItem(PREFIX + key); } catch { return null; }
};
export function read<T>(key: string): T | null {
  const raw = readRaw(key);
  if (!raw) return null;
  try { return JSON.parse(raw) as T; } catch { return null; }
}
/** Throws when the browser refuses, usually because its 5MB allowance is full. */
export function write(key: string, value: unknown) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(EVENT));
}
export function clearAll() {
  Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k));
  window.dispatchEvent(new CustomEvent(EVENT));
}
/** Fires for changes in this tab and in other tabs. */
export function watch(fn: () => void) {
  const other = (e: StorageEvent) => { if (!e.key || e.key.startsWith(PREFIX)) fn(); };
  window.addEventListener(EVENT, fn);
  window.addEventListener("storage", other);
  return () => { window.removeEventListener(EVENT, fn); window.removeEventListener("storage", other); };
}
