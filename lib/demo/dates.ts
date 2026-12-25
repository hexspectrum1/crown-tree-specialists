export const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const dayTime = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const rtf = new Intl.RelativeTimeFormat("en-GB", { numeric: "auto" });
export function since(iso: string) {
  const mins = Math.round((Date.parse(iso) - Date.now()) / 6e4);
  if (mins > -1) return "just now";
  if (mins > -60) return rtf.format(mins, "minute");
  if (mins > -1440) return rtf.format(Math.round(mins / 60), "hour");
  return rtf.format(Math.round(mins / 1440), "day");
}
