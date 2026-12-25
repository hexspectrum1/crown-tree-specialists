/** Invented figures that show the shape of the reports. Nothing here was measured. */
const visitors = [1240, 1185, 1420, 1810, 2140, 2390, 2310, 2080, 1960, 2235, 2480, 2160];
const enquiries = [31, 28, 38, 52, 64, 74, 69, 60, 57, 71, 83, 68];
const shares = {
  services: { "Tree Removal": 27, "Crown Reduction": 19, "Tree Surgery": 16, "Hedge Cutting": 14, "Stump Grinding": 12, "Emergency Tree Work": 8, "Other services": 4 },
  sources: { "Google search": 38, "Google Business Profile": 24, "Direct visit": 15, Referral: 13, "Social media": 10 },
  devices: { Mobile: 63, Desktop: 29, Tablet: 8 },
};
/** Splits a total by share so that the parts always add up to it. */
const split = (total: number, parts: Record<string, number>) => {
  const rows = Object.entries(parts).map(([label, pct]) => ({ label, exact: (total * pct) / 100, value: Math.floor((total * pct) / 100) }));
  let left = total - rows.reduce((n, r) => n + r.value, 0);
  for (const r of [...rows].sort((a, b) => b.exact - b.value - (a.exact - a.value))) if (left-- > 0) r.value++;
  return rows.map(({ label, value }) => ({ label, value }));
};
const total = (n: number[]) => n.reduce((a, b) => a + b, 0);

export function sampleAnalytics(months: number) {
  const now = new Date();
  // Whole months only, ending with the last complete one.
  const labels = visitors.map((_, i) => new Date(now.getFullYear(), now.getMonth() - 12 + i, 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" }));
  const v = visitors.slice(-months), e = enquiries.slice(-months);
  const series = (n: number[]) => n.map((value, i) => ({ label: labels.slice(-months)[i], value }));
  return { visitors: series(v), enquiries: series(e), totalVisitors: total(v), totalEnquiries: total(e), services: split(total(e), shares.services), sources: split(total(e), shares.sources), devices: split(total(v), shares.devices) };
}
