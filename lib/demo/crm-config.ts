import { providers, type FieldMap, type ProviderId } from "@/lib/crm/providers";

export const webhookEvents = ["Lead created", "Lead status changed", "Note added", "Quote sent", "Lead won"] as const;
export type SyncLog = { id: string; at: string; provider: string; ok: boolean; text: string };
export type CrmConfig = {
  provider: ProviderId; maps: Record<ProviderId, FieldMap>;
  sync: { onCreate: boolean; onStatus: boolean; onNote: boolean; photos: boolean; direction: "Website to CRM" | "Both ways"; timing: "Immediately" | "Every 15 minutes" | "Once an hour" };
  webhook: { url: string; events: string[]; retries: number };
  log: SyncLog[];
};
export const defaultCrm = (): CrmConfig => ({
  provider: "hubspot",
  maps: Object.fromEntries(Object.values(providers).map((p) => [p.id, { ...p.defaults }])) as CrmConfig["maps"],
  sync: { onCreate: true, onStatus: true, onNote: false, photos: false, direction: "Website to CRM", timing: "Immediately" },
  webhook: { url: "", events: ["Lead created", "Lead status changed"], retries: 3 },
  log: [],
});
