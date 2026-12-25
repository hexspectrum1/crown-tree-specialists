import "server-only";
import { buildBody, providers, type CrmLead, type FieldMap, type ProviderId } from "./providers";

/** The CRM chosen with CRM_PROVIDER, or null when it is unset or its credentials are missing. */
export function configuredCrm(): ProviderId | null {
  const id = process.env.CRM_PROVIDER as ProviderId | undefined;
  return id && Object.hasOwn(providers, id) && providers[id].env.every((e) => process.env[e.name]) ? id : null;
}

/** Sends one lead. Throws unless the CRM confirms it, so nobody is told a lead was delivered when it was not. */
export async function deliverToCrm(id: ProviderId, lead: CrmLead) {
  const map = process.env.CRM_FIELD_MAP ? (JSON.parse(process.env.CRM_FIELD_MAP) as FieldMap) : undefined;
  const env = process.env;
  const auth: Record<ProviderId, Record<string, string>> = {
    hubspot: { Authorization: `Bearer ${env.HUBSPOT_ACCESS_TOKEN}` },
    zoho: { Authorization: `Zoho-oauthtoken ${env.ZOHO_ACCESS_TOKEN}` },
    gohighlevel: { Authorization: `Bearer ${env.GHL_PRIVATE_TOKEN}`, Version: "2021-07-28" },
    custom: { Authorization: `Bearer ${env.CRM_API_KEY}` },
  };
  let body = buildBody(id, lead, map);
  if (id === "gohighlevel") body = { ...(body as object), locationId: env.GHL_LOCATION_ID };
  const url = id === "custom" ? env.CRM_API_URL! : id === "zoho" && env.ZOHO_API_DOMAIN ? providers.zoho.url.replace("https://www.zohoapis.eu", env.ZOHO_API_DOMAIN) : providers[id].url;
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...auth[id] }, body: JSON.stringify(body), signal: AbortSignal.timeout(20_000) });
  const text = await res.text();
  // 207 and per-record "error" results mean the request arrived but the lead was refused.
  if (!res.ok || res.status === 207 || (id === "zoho" && /"status"\s*:\s*"error"/.test(text))) throw new Error(`${providers[id].name} responded ${res.status}`);
}
