"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowLeft, Download, ImageOff, Mail, Pencil, Phone, Plus, Search, Trash2 } from "lucide-react";
import { AnyImage } from "@/components/any-image";
import { download, toCsv } from "@/lib/demo/csv";
import { day, dayTime } from "@/lib/demo/dates";
import { newId } from "@/lib/demo/inbox";
import { logActivity, remove, save } from "@/lib/demo/store";
import { leadSources, leadStatuses, priorities, type Lead, type LeadStatus, type Priority } from "@/lib/demo/types";
import { contactMethods, propertyTypes, treeHeights } from "@/lib/quote";
import { useDb, useToast } from "./shell";
import { Badge, Confirm, Empty, PageHead, Panel, RecordForm, Sheet, type FieldSpec } from "./ui";

export const LeadsAdmin = () => <Suspense><Leads /></Suspense>;

function LeadSheet({ lead, onClose }: { lead: Lead | null; onClose: (saved?: Lead) => void }) {
  const { services } = useDb();
  const say = useToast();
  const names = [...new Set([...services.map((s) => s.name), "Not sure", ...(lead ? [lead.service] : [])])];
  const spec: FieldSpec<Lead>[] = [
    { key: "name", label: "Customer name" }, { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone", type: "tel" }, { key: "postcode", label: "Postcode" },
    { key: "service", label: "Requested service", type: "select", options: names }, { key: "height", label: "Tree height", type: "select", options: treeHeights }, { key: "property", label: "Property type", type: "select", options: propertyTypes },
    { key: "description", label: "Description", type: "textarea" }, { key: "contact", label: "Preferred contact", type: "select", options: contactMethods }, { key: "source", label: "Lead source", type: "select", options: leadSources },
    { key: "status", label: "Status", type: "select", options: leadStatuses }, { key: "priority", label: "Priority", type: "select", options: priorities },
  ];
  const blank: Lead = { id: "", name: "", email: "", phone: "", postcode: "", service: "", height: "", property: "", trees: "Not sure", description: "", contact: "Phone", photos: [], createdAt: "", source: "Phone call", status: "New", priority: "Medium", notes: [], origin: "manual" };
  return (
    <Sheet title={lead ? "Edit lead" : "Add a lead"} onClose={() => onClose()}>
      <RecordForm initial={lead ?? blank} spec={spec} submit={lead ? "Save changes" : "Add lead"} cancel={() => onClose()} onSave={async (v) => {
        const out = lead ? v : { ...v, id: newId("CTS"), createdAt: new Date().toISOString() };
        if (!(await save("leads", out))) return;
        void logActivity(lead ? (lead.status !== out.status ? `${out.name} moved to ${out.status}` : `${out.name}’s details were updated`) : `${out.name} was added by hand`, out.id);
        say(lead ? "Changes saved" : "Lead added");
        onClose(out);
      }} />
    </Sheet>
  );
}

function Leads() {
  const { leads } = useDb();
  const router = useRouter();
  const say = useToast();
  const open = useSearchParams().get("lead");
  const [q, setQ] = useState("");
  const [service, setService] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [sort, setSort] = useState("new");
  const [adding, setAdding] = useState(false);

  if (open) {
    const lead = leads.find((l) => l.id === open);
    return lead ? <Detail key={lead.id} lead={lead} /> : <Empty title="This lead is not here" text="It may have been deleted, or it was saved in a different browser."><Link href="/admin/leads" className="abtn main">Back to leads</Link></Empty>;
  }

  const words = q.trim().toLowerCase();
  const digits = words.replace(/\s/g, "");
  const shown = leads
    .filter((l) => (!service || l.service === service) && (!status || l.status === status) && (!priority || l.priority === priority))
    .filter((l) => !words || [l.id, l.name, l.email, l.postcode, l.service, l.description, l.source].join(" ").toLowerCase().includes(words) || [l.phone, l.postcode].some((x) => x.toLowerCase().replace(/\s/g, "").includes(digits)))
    .sort((a, b) => (sort === "new" ? b.createdAt.localeCompare(a.createdAt) : a.createdAt.localeCompare(b.createdAt)));
  const filtering = !!(words || service || status || priority);
  const clear = () => { setQ(""); setService(""); setStatus(""); setPriority(""); };
  const pick = (label: string, value: string, set: (v: string) => void, all: string, options: readonly string[]) => (
    <label><span className="mb-1 block text-sm font-medium text-ink">{label}</span><select value={value} onChange={(e) => set(e.target.value)} className="input"><option value="">{all}</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>
  );
  return (
    <>
      <PageHead title="Leads" text="Fictional customers, plus any enquiry you send through the quote form in this browser.">
        <button type="button" disabled={!shown.length} onClick={() => { download(`crown-demo-leads-${new Date().toISOString().slice(0, 10)}.csv`, toCsv(shown)); say(`${shown.length} ${shown.length === 1 ? "lead" : "leads"} exported`); }} className="abtn"><Download aria-hidden="true" className="size-4" />Export CSV</button>
        <button type="button" onClick={() => setAdding(true)} className="abtn main"><Plus aria-hidden="true" className="size-4" />Add lead</button>
      </PageHead>
      <div role="search" className="grid grid-cols-2 gap-3 lg:grid-cols-[minmax(14rem,1.6fr)_repeat(4,minmax(0,1fr))]">
        <label className="col-span-2 lg:col-span-1"><span className="mb-1 block text-sm font-medium text-ink">Search</span><span className="relative block"><Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, postcode, phone or detail" className="input !pl-9" /></span></label>
        {pick("Service", service, setService, "All services", [...new Set(leads.map((l) => l.service))].sort())}
        {pick("Status", status, setStatus, "All statuses", leadStatuses)}
        {pick("Priority", priority, setPriority, "All priorities", priorities)}
        <label><span className="mb-1 block text-sm font-medium text-ink">Sort by date</span><select value={sort} onChange={(e) => setSort(e.target.value)} className="input"><option value="new">Newest first</option><option value="old">Oldest first</option></select></label>
      </div>
      <div className="my-4 flex min-h-11 items-center justify-between gap-4"><p role="status">{filtering ? `${shown.length} of ${leads.length} leads` : `${leads.length} leads`}</p>{filtering && <button type="button" onClick={clear} className="min-h-11 font-semibold text-ink underline underline-offset-4">Clear filters</button>}</div>

      {!shown.length ? (
        <Empty title={filtering ? "No leads match" : "No leads yet"} text={filtering ? "Try fewer filters or a shorter search." : "Send an enquiry through the quote form and it will appear here."}>{filtering ? <button type="button" onClick={clear} className="abtn main">Clear filters</button> : <Link href="/request-a-quote" className="abtn main">Open the quote form</Link>}</Empty>
      ) : (
        <>
          <div className="panel hidden overflow-hidden lg:block">
            <table className="w-full table-fixed">
              <caption className="sr-only">Leads</caption>
              <thead><tr className="border-b border-body/20 bg-pearl/60 [&>th]:px-4 [&>th]:py-3"><th scope="col" className="w-[25%]">Customer</th><th scope="col">Service</th><th scope="col" className="w-[17%]">Status</th><th scope="col" className="w-[11%]">Priority</th><th scope="col" className="hidden w-[15%] xl:table-cell">Source</th><th scope="col" className="w-[13%] !text-right">Received</th></tr></thead>
              <tbody>{shown.map((l) => (
                <tr key={l.id} onClick={() => router.push(`/admin/leads?lead=${l.id}`)} className="cursor-pointer border-b border-body/12 last:border-0 hover:bg-pearl [&>td]:px-4 [&>td]:py-3">
                  <td><Link href={`/admin/leads?lead=${l.id}`} onClick={(e) => e.stopPropagation()} className="block truncate font-semibold text-ink hover:underline">{l.name}</Link><span className="text-sm">{l.postcode}{l.origin !== "seed" && ", your test entry"}</span></td>
                  <td>{l.service}</td><td><Badge value={l.status} /></td><td><Badge value={l.priority} /></td><td className="hidden xl:table-cell">{l.source}</td><td className="text-right"><time dateTime={l.createdAt}>{day(l.createdAt)}</time></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <ul className="space-y-3 lg:hidden">{shown.map((l) => (
            <li key={l.id}><Link href={`/admin/leads?lead=${l.id}`} className="panel block p-4"><span className="flex justify-between gap-3"><strong className="text-ink">{l.name}</strong><time dateTime={l.createdAt} className="shrink-0 text-sm">{day(l.createdAt)}</time></span><span className="block">{l.service}, {l.postcode}</span><span className="mt-2 flex flex-wrap gap-x-5 text-sm"><Badge value={l.status} /><Badge value={l.priority} /></span></Link></li>
          ))}</ul>
        </>
      )}
      {adding && <LeadSheet lead={null} onClose={(saved) => { setAdding(false); if (saved) router.push(`/admin/leads?lead=${saved.id}`); }} />}
    </>
  );
}

function Detail({ lead }: { lead: Lead }) {
  const router = useRouter();
  const say = useToast();
  const [editing, setEditing] = useState(false);
  const [dropping, setDropping] = useState(false);
  const [note, setNote] = useState("");
  const change = async (patch: Partial<Lead>, text: string, done: string) => { if (await save("leads", { ...lead, ...patch })) { void logActivity(text, lead.id); say(done); return true; } return false; };
  const addNote = async () => { const text = note.trim(); if (text && (await change({ notes: [{ id: newId("N"), at: new Date().toISOString(), text }, ...lead.notes] }, `Note added to ${lead.name}`, "Note added"))) setNote(""); };
  const facts: [string, string][] = [["Requested service", lead.service], ["Tree height", lead.height], ["Property type", lead.property], ["Number of trees", lead.trees], ["Postcode", lead.postcode], ["Lead source", lead.source], ["Submitted", dayTime(lead.createdAt)], ["Preferred contact", lead.contact]];
  return (
    <>
      <Link href="/admin/leads" className="-mt-2 mb-3 inline-flex min-h-11 items-center gap-2 font-semibold text-ink hover:underline"><ArrowLeft aria-hidden="true" className="size-4" />All leads</Link>
      <PageHead title={lead.name} text={`Reference ${lead.id}`}>
        <button type="button" onClick={() => setEditing(true)} className="abtn"><Pencil aria-hidden="true" className="size-4" />Edit</button>
        <button type="button" onClick={() => setDropping(true)} className="abtn danger"><Trash2 aria-hidden="true" className="size-4" />Delete</button>
      </PageHead>
      <p className="tag -mt-3 mb-6 text-slate">{lead.origin === "seed" ? "Demonstration data: fictional customer" : lead.origin === "form" ? "Sent from the quote form in this browser" : "Added by hand in this browser"}</p>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <Panel title="The enquiry">
            <p className="max-w-[46rem] whitespace-pre-line break-words text-[1.0625rem] text-ink">{lead.description}</p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-body/15 pt-5 md:grid-cols-4">{facts.map(([k, v]) => <div key={k}><dt className="text-sm">{k}</dt><dd className="font-semibold text-ink">{v}</dd></div>)}</dl>
          </Panel>
          <Panel title="Photographs" note={lead.photos.length && lead.origin === "seed" ? "Stock pictures standing in for customer photographs" : undefined}>
            {lead.photos.length ? <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">{lead.photos.map((p, i) => <li key={i}><div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-mist">{p.src ? <AnyImage src={p.src} sizes="(max-width: 767px) 45vw, 18rem" /> : <ImageOff aria-hidden="true" className="size-6" />}</div><p className="mt-1.5 truncate text-sm">{p.src ? p.name : `${p.name} (no preview)`}</p></li>)}</ul> : <p>No photographs were attached.</p>}
          </Panel>
          <Panel title="Internal notes" note="Only seen in this dashboard">
            <form onSubmit={(e) => { e.preventDefault(); void addNote(); }}><label htmlFor="note" className="sr-only">New note</label><textarea id="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Write a note" className="input" /><button type="submit" disabled={!note.trim()} className="abtn main mt-2">Add note</button></form>
            {lead.notes.length > 0 && <ul className="mt-5 divide-y divide-body/12 border-t border-body/12">{lead.notes.map((n) => <li key={n.id} className="flex items-start justify-between gap-4 py-3"><div><p className="whitespace-pre-line break-words text-ink">{n.text}</p><time dateTime={n.at} className="text-sm">{dayTime(n.at)}</time></div><button type="button" onClick={() => void change({ notes: lead.notes.filter((x) => x.id !== n.id) }, `Note removed from ${lead.name}`, "Note removed")} className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center"><Trash2 aria-hidden="true" className="size-4" /><span className="sr-only">Delete note</span></button></li>)}</ul>}
          </Panel>
        </div>
        <div className="space-y-6 max-xl:order-first">
          <Panel title="Progress">
            <label className="block"><span className="mb-1.5 block font-semibold text-ink">Status</span><select value={lead.status} onChange={(e) => void change({ status: e.target.value as LeadStatus }, `${lead.name} moved to ${e.target.value}`, `Status set to ${e.target.value}`)} className="input">{leadStatuses.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="mt-4 block"><span className="mb-1.5 block font-semibold text-ink">Priority</span><select value={lead.priority} onChange={(e) => void change({ priority: e.target.value as Priority }, `${lead.name} set to ${e.target.value.toLowerCase()} priority`, `Priority set to ${e.target.value}`)} className="input">{priorities.map((s) => <option key={s}>{s}</option>)}</select></label>
          </Panel>
          <Panel title="Contact">
            {lead.origin === "seed" ? <><p className="flex items-center gap-3 text-ink"><Phone aria-hidden="true" className="size-4 shrink-0" />{lead.phone}</p><p className="mt-3 flex items-center gap-3 break-all text-ink"><Mail aria-hidden="true" className="size-4 shrink-0" />{lead.email}</p><p className="mt-4 text-sm">Reserved fictional details, so they are not clickable.</p></>
              : <><a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`} className="flex min-h-11 items-center gap-3 text-ink underline underline-offset-4"><Phone aria-hidden="true" className="size-4 shrink-0" />{lead.phone}</a><a href={`mailto:${lead.email}`} className="flex min-h-11 items-center gap-3 break-all text-ink underline underline-offset-4"><Mail aria-hidden="true" className="size-4 shrink-0" />{lead.email}</a></>}
          </Panel>
        </div>
      </div>
      {editing && <LeadSheet lead={lead} onClose={() => setEditing(false)} />}
      {dropping && <Confirm title="Delete this lead?" text={`${lead.name}’s enquiry and notes will be removed from this browser.`} action="Delete lead" onClose={() => setDropping(false)} onYes={async () => { if (await remove("leads", lead.id)) { void logActivity(`${lead.name}’s enquiry was deleted`); say("Lead deleted"); router.push("/admin/leads"); } }} />}
    </>
  );
}
