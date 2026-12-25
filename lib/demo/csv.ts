import type { Lead } from "./types";

const columns: [string, (l: Lead) => string][] = [
  ["Reference", (l) => l.id], ["Submitted", (l) => l.createdAt], ["Customer name", (l) => l.name], ["Email", (l) => l.email], ["Phone", (l) => l.phone], ["Postcode", (l) => l.postcode],
  ["Service", (l) => l.service], ["Tree height", (l) => l.height], ["Property type", (l) => l.property], ["Description", (l) => l.description], ["Photographs", (l) => String(l.photos.length)],
  ["Source", (l) => l.source], ["Status", (l) => l.status], ["Priority", (l) => l.priority], ["Notes", (l) => l.notes.map((n) => n.text).join(" | ")], ["Record type", (l) => (l.origin === "seed" ? "Fictional demo data" : "Entered in this browser")],
];
/** Quotes every cell, and defuses text a spreadsheet would otherwise run as a formula. */
const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
export const toCsv = (leads: Lead[]) => [columns.map(([h]) => cell(h)), ...leads.map((l) => columns.map(([, get]) => cell(get(l))))].map((r) => r.join(",")).join("\r\n");

export function download(name: string, text: string, type = "text/csv;charset=utf-8") {
  // The byte order mark makes Excel read £ and accented names correctly.
  const url = URL.createObjectURL(new Blob(["\ufeff", text], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
