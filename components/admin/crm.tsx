"use client";
import { useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { buildBody, leadFields, providers, type CrmLead, type LeadField } from "@/lib/crm/providers";
import { webhookEvents, type CrmConfig, type SyncLog } from "@/lib/demo/crm-config";
import { dayTime } from "@/lib/demo/dates";
import { newId } from "@/lib/demo/inbox";
import { setValue } from "@/lib/demo/store";
import { useDb, useToast } from "./shell";
import { Check, PageHead, Panel } from "./ui";

const sample: CrmLead = { name: "Alex Sample", email: "alex.sample@example.com", phone: "07700 900100", postcode: "BS8 2KM", service: "Tree Removal", height: "5 to 12 metres", property: "House", description: "Sample enquiry used for testing.", source: "Website form", status: "New" };
const scenarios = {
  ok: { label: "Everything works", ok: true, text: "200 OK. The sample contact would be created or updated." },
  key: { label: "The access key is wrong", ok: false, text: "401 Unauthorised. Replace the key on the server, then test again." },
  field: { label: "A mapped field does not exist", ok: false, text: "400 Bad request. Create the missing field in the CRM, or correct its name in the field map." },
  limit: { label: "Too many requests", ok: false, text: "429 Too many requests. A live server should wait, then try again." },
  slow: { label: "No answer from the CRM", ok: false, text: "Timed out after 20 seconds. The enquiry should stay queued on the server." },
};
type Scenario = keyof typeof scenarios;
const badUrl = (u: string) => (u && !/^https:\/\/[^\s/]+\.[^\s/]+/.test(u) ? "Enter a full address that starts with https://" : "");

export function CrmAdmin() {
  const { crm } = useDb();
  const say = useToast();
  const [c, setC] = useState<CrmConfig>(crm);
  const [scenario, setScenario] = useState<Scenario>("ok");
  const [busy, setBusy] = useState("");
  const [result, setResult] = useState<SyncLog | null>(null);
  const p = providers[c.provider];
  const map = c.maps[c.provider];
  const dirty = JSON.stringify({ ...c, log: 0 }) !== JSON.stringify({ ...crm, log: 0 });
  const urlError = badUrl(c.webhook.url);
  const sync = (patch: Partial<CrmConfig["sync"]>) => setC({ ...c, sync: { ...c.sync, ...patch } });
  const hook = (patch: Partial<CrmConfig["webhook"]>) => setC({ ...c, webhook: { ...c.webhook, ...patch } });
  const setMap = (k: LeadField, v: string) => setC({ ...c, maps: { ...c.maps, [c.provider]: { ...map, [k]: v } } });

  const test = async (what: "crm" | "webhook") => {
    setBusy(what);
    setResult(null);
    await new Promise((r) => setTimeout(r, 900));
    const s = scenarios[scenario];
    const entry: SyncLog = { id: newId("T"), at: new Date().toISOString(), provider: what === "crm" ? p.name : "Webhook", ok: what === "crm" ? s.ok : true, text: what === "crm" ? s.text : "200 OK. The address would have received the example event." };
    setBusy("");
    setResult(entry);
    void setValue("crm", { ...crm, log: [entry, ...crm.log].slice(0, 8) });
  };
  const last = crm.log.find((l) => l.provider === p.name);

  return (
    <>
      <PageHead title="CRM" text="Plan how enquiries reach your CRM. No CRM is connected, and tests on this page are simulated without sending anything.">
        <button type="button" disabled={!dirty || !!urlError} onClick={async () => { if (await setValue("crm", { ...c, log: crm.log })) say("CRM setup saved in this browser"); }} className="abtn main">Save changes</button>
      </PageHead>

      <fieldset><legend className="mb-3 text-[1.0625rem] font-bold text-ink">Choose a CRM</legend>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{Object.values(providers).map((x) => (
          <label key={x.id} className="panel flex cursor-pointer flex-col p-5 has-[:checked]:border-ink has-[:checked]:shadow-[inset_0_0_0_1px_var(--color-ink)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold">
            <span className="flex items-center justify-between gap-3"><strong className="text-[1.0625rem] text-ink">{x.name}</strong><input type="radio" name="provider" checked={c.provider === x.id} onChange={() => { setC({ ...c, provider: x.id }); setResult(null); }} className="size-5 accent-ink" /></span>
            <span className="mb-4 mt-1.5 block">{x.about}</span>
            <span className="mt-auto flex items-center gap-2 text-sm font-semibold text-ink"><span aria-hidden="true" className="size-2.5 rounded-full border-2 border-body" />Not connected</span>
          </label>
        ))}</div>
      </fieldset>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-2 [&>*]:min-w-0">
        <div className="space-y-6">
          <Panel title={`${p.name} field map`} note="Left: what the website collects. Right: the field name in the CRM. Empty fields are not sent.">
            <div className="space-y-2.5">{leadFields.map((f) => <label key={f.key} className="grid grid-cols-[8.5rem_1fr] items-center gap-3"><span className="font-medium text-ink">{f.label}</span><input value={map[f.key] ?? ""} onChange={(e) => setMap(f.key, e.target.value.trim())} spellCheck={false} className="input" /></label>)}</div>
            <button type="button" onClick={() => setC({ ...c, maps: { ...c.maps, [c.provider]: { ...p.defaults } } })} className="abtn mt-4">Restore suggested names</button>
          </Panel>
          <Panel title="Lead sync">
            <Check label="Send new enquiries" checked={c.sync.onCreate} onChange={(onCreate) => sync({ onCreate })} />
            <Check label="Send status changes" checked={c.sync.onStatus} onChange={(onStatus) => sync({ onStatus })} />
            <Check label="Send internal notes" hint="Notes may hold private remarks. Leave this off unless your team needs it." checked={c.sync.onNote} onChange={(onNote) => sync({ onNote })} />
            <Check label="Send photographs" hint="Needs secure file storage on the live server." checked={c.sync.photos} onChange={(photos) => sync({ photos })} />
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label><span className="mb-1.5 block font-semibold text-ink">Direction</span><select value={c.sync.direction} onChange={(e) => sync({ direction: e.target.value as CrmConfig["sync"]["direction"] })} className="input"><option>Website to CRM</option><option>Both ways</option></select></label>
              <label><span className="mb-1.5 block font-semibold text-ink">Timing</span><select value={c.sync.timing} onChange={(e) => sync({ timing: e.target.value as CrmConfig["sync"]["timing"] })} className="input"><option>Immediately</option><option>Every 15 minutes</option><option>Once an hour</option></select></label>
            </div>
          </Panel>
          <Panel title="Webhook" note="Tells another system when something happens to a lead.">
            <label className="block"><span className="mb-1.5 block font-semibold text-ink">Address</span><input type="url" value={c.webhook.url} onChange={(e) => hook({ url: e.target.value.trim() })} placeholder="https://example.com/hooks/leads" aria-invalid={!!urlError} aria-describedby={urlError ? "hook-error" : undefined} className="input" /></label>
            {urlError && <p id="hook-error" role="alert" className="mt-1 text-sm font-medium text-[#8a3216]">{urlError}</p>}
            <fieldset className="mt-4"><legend className="font-semibold text-ink">Events</legend>{webhookEvents.map((e) => <Check key={e} label={e} checked={c.webhook.events.includes(e)} onChange={(on) => hook({ events: webhookEvents.filter((x) => (x === e ? on : c.webhook.events.includes(x))) })} />)}</fieldset>
            <label className="mt-3 block max-w-48"><span className="mb-1.5 block font-semibold text-ink">Retries after a failure</span><select value={c.webhook.retries} onChange={(e) => hook({ retries: Number(e.target.value) })} className="input">{[0, 1, 3, 5].map((n) => <option key={n}>{n}</option>)}</select></label>
            <button type="button" disabled={!c.webhook.url || !!urlError || !!busy} onClick={() => void test("webhook")} className="abtn mt-4">{busy === "webhook" ? "Simulating" : "Simulate an event"}</button>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Test the connection" action={<span className="tag shrink-0 text-slate">Simulated</span>}>
            <p>Shows how each outcome would look. No request leaves this browser.</p>
            <label className="mt-4 block"><span className="mb-1.5 block font-semibold text-ink">Outcome to simulate</span><select value={scenario} onChange={(e) => setScenario(e.target.value as Scenario)} className="input">{Object.entries(scenarios).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}</select></label>
            <button type="button" disabled={!!busy} onClick={() => void test("crm")} className="abtn main mt-3">{busy === "crm" && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}{busy === "crm" ? "Simulating" : `Simulate ${p.name} test`}</button>
            <div role="status">{result && <div className={`mt-4 flex gap-3 border-l-4 bg-pearl p-4 ${result.ok ? "border-[#2c6b45]" : "border-[#8a3216]"}`}>{result.ok ? <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-[#2c6b45]" /> : <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-[#8a3216]" />}<p className="text-ink"><strong>{result.provider}, simulated {result.ok ? "success" : "failure"}.</strong> {result.text}</p></div>}</div>
            <p className="mt-4 text-sm">{last ? `Last simulated ${p.name} test: ${dayTime(last.at)}. ${p.name} is still not connected.` : `${p.name} has not been tested.`}</p>
          </Panel>
          <Panel title="Credentials" note="Kept on the server as environment variables. This page never asks for them or shows them.">
            <dl className="divide-y divide-body/12">{[{ name: "CRM_PROVIDER", what: `Set to “${p.id}” to choose ${p.name}` }, ...p.env].map((e) => <div key={e.name} className="flex flex-wrap items-center justify-between gap-x-4 py-2.5"><dt className="min-w-0"><code className="break-all font-semibold text-ink">{e.name}</code><span className="block text-sm">{e.what}</span></dt><dd className="text-sm font-medium text-ink">Not set (demo)</dd></div>)}</dl>
          </Panel>
          <Panel title="What would be sent" note="A sample enquiry with your current field map">
            <p className="break-all text-sm"><strong className="text-ink">POST</strong> {p.url}</p>
            <pre tabIndex={0} aria-label="Request body" className="mt-3 max-h-96 overflow-auto rounded-xl bg-ink p-4 text-[0.8125rem] leading-relaxed text-pearl">{JSON.stringify(buildBody(c.provider, sample, map), null, 2)}</pre>
          </Panel>
          <Panel title="Test history">{crm.log.length ? <ul className="divide-y divide-body/12">{crm.log.map((l) => <li key={l.id} className="py-2.5"><span className="flex justify-between gap-4"><strong className="text-ink">{l.provider}, simulated {l.ok ? "success" : "failure"}</strong><time dateTime={l.at} className="shrink-0 text-sm">{dayTime(l.at)}</time></span>{l.text}</li>)}</ul> : <p>No tests yet.</p>}</Panel>
        </div>
      </div>
    </>
  );
}
