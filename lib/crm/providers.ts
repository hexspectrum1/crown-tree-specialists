/**
 * One place that knows how each CRM wants a lead. Pure functions with no secrets, so the dashboard can preview
 * the exact request and the server can send it. Credentials are added only in lib/crm/deliver.ts, on the server.
 */
export type CrmLead = { name: string; email: string; phone: string; postcode: string; service: string; height: string; property: string; description: string; source: string; status: string };
export const leadFields: { key: keyof CrmLead | "firstName" | "lastName"; label: string }[] = [
  { key: "firstName", label: "First name" }, { key: "lastName", label: "Last name" }, { key: "email", label: "Email" }, { key: "phone", label: "Phone" }, { key: "postcode", label: "Postcode" },
  { key: "service", label: "Service" }, { key: "height", label: "Tree height" }, { key: "property", label: "Property type" }, { key: "description", label: "Description" }, { key: "source", label: "Lead source" }, { key: "status", label: "Lead status" },
];
export type LeadField = (typeof leadFields)[number]["key"];
export type FieldMap = Partial<Record<LeadField, string>>;
export type ProviderId = "hubspot" | "zoho" | "gohighlevel" | "custom";
type Provider = {
  id: ProviderId; name: string; about: string; url: string; env: { name: string; what: string }[]; defaults: FieldMap;
  body: (values: Record<string, string>) => unknown;
};

/** GoHighLevel's own fields. Anything else has to travel in customFields. */
const ghlCore = ["firstName", "lastName", "email", "phone", "postalCode", "source"];

export const providers: Record<ProviderId, Provider> = {
  hubspot: {
    id: "hubspot", name: "HubSpot", about: "Creates or updates a contact, matched by email address.", url: "https://api.hubapi.com/crm/v3/objects/contacts/batch/upsert",
    env: [{ name: "HUBSPOT_ACCESS_TOKEN", what: "Private app token with contact write access" }],
    defaults: { firstName: "firstname", lastName: "lastname", email: "email", phone: "phone", postcode: "zip", description: "message", service: "tree_service", height: "tree_height", property: "property_type", source: "enquiry_source" },
    body: (v) => ({ inputs: [{ idProperty: "email", id: v.email, properties: v }] }),
  },
  zoho: {
    id: "zoho", name: "Zoho CRM", about: "Creates or updates a record in the Leads module, matched by email address.", url: "https://www.zohoapis.eu/crm/v8/Leads/upsert",
    env: [{ name: "ZOHO_ACCESS_TOKEN", what: "OAuth access token, refreshed on the server" }],
    defaults: { firstName: "First_Name", lastName: "Last_Name", email: "Email", phone: "Phone", postcode: "Zip_Code", description: "Description", source: "Lead_Source", status: "Lead_Status", service: "Tree_Service", height: "Tree_Height", property: "Property_Type" },
    body: (v) => ({ data: [v], duplicate_check_fields: ["Email"] }),
  },
  gohighlevel: {
    id: "gohighlevel", name: "GoHighLevel", about: "Creates or updates a contact in one location (sub-account).", url: "https://services.leadconnectorhq.com/contacts/upsert",
    env: [{ name: "GHL_PRIVATE_TOKEN", what: "Private integration token with contact write access" }, { name: "GHL_LOCATION_ID", what: "ID of the location that receives leads" }],
    defaults: { firstName: "firstName", lastName: "lastName", email: "email", phone: "phone", postcode: "postalCode", source: "source", service: "tree_service", height: "tree_height", property: "property_type", description: "enquiry_details" },
    body: (v) => ({
      ...Object.fromEntries(Object.entries(v).filter(([k]) => ghlCore.includes(k))),
      customFields: Object.entries(v).filter(([k]) => !ghlCore.includes(k)).map(([key, field_value]) => ({ key, field_value })),
    }),
  },
  custom: {
    id: "custom", name: "Custom REST API", about: "Posts plain JSON to an address you control.", url: "https://crm.example.com/api/leads",
    env: [{ name: "CRM_API_URL", what: "Address that accepts new leads" }, { name: "CRM_API_KEY", what: "Sent as a bearer token" }],
    defaults: Object.fromEntries(leadFields.map((f) => [f.key, f.key])) as FieldMap,
    body: (v) => v,
  },
};

/** Applies the field map. Fields without a destination are left out. Zoho and others require a last name, so a single name goes there. */
export function mapLead(lead: CrmLead, map: FieldMap) {
  const words = lead.name.trim().split(/\s+/);
  const lastName = words.pop() ?? "";
  const all: Record<string, string> = { ...lead, firstName: words.join(" "), lastName };
  return Object.fromEntries(leadFields.filter((f) => map[f.key] && all[f.key]).map((f) => [map[f.key]!, all[f.key]]));
}
export const buildBody = (id: ProviderId, lead: CrmLead, map: FieldMap = providers[id].defaults) => providers[id].body(mapLead(lead, map));
