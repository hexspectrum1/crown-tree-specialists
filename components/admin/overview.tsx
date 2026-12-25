"use client";
import Link from "next/link";
import { leadStatuses } from "@/lib/demo/types";
import { since } from "@/lib/demo/dates";
import { Bars, ChartPanel, Stat } from "./charts";
import { useDb } from "./shell";
import { Badge, PageHead, Panel } from "./ui";

export function OverviewAdmin() {
  const { leads, projects, activity } = useDb();
  const count = (...s: string[]) => leads.filter((l) => s.includes(l.status)).length;
  const won = count("Won"), lost = count("Lost");
  const stages = leadStatuses.map((s) => ({ label: s, value: count(s) }));
  const newest = [...leads].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  return (
    <>
      <PageHead title="Overview" text="Where enquiries stand today, worked out from the demo leads in this browser."><Link href="/request-a-quote" className="abtn">Try the quote form</Link><Link href="/admin/leads" className="abtn main">Open leads</Link></PageHead>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total enquiries" value={leads.length} note={`${leads.filter((l) => Date.now() - Date.parse(l.createdAt) < 30 * 864e5).length} in the last 30 days`} />
        <Stat label="New leads" value={count("New")} note="Waiting for a first reply" />
        <Stat label="Pending quotes" value={count("Quote Requested", "Quote Sent")} note={`${count("Quote Requested")} to write, ${count("Quote Sent")} awaiting an answer`} />
        <Stat label="Completed projects" value={projects.length} note="Sample projects shown on Our Work" />
      </div>
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-2">
        <ChartPanel title="Lead conversion" note={won + lost ? `${Math.round((won / (won + lost)) * 100)}% of decided enquiries were won (${won} of ${won + lost})` : "No enquiry has been decided yet"} data={stages} unit="Leads"><Bars data={stages} unit="Leads" /></ChartPanel>
        <Panel title="Recent activity">
          {activity.length ? <ol className="divide-y divide-body/12">{activity.slice(0, 7).map((a) => <li key={a.id} className="flex justify-between gap-6 py-2.5">{a.lead && leads.some((l) => l.id === a.lead) ? <Link href={`/admin/leads?lead=${a.lead}`} className="text-ink underline-offset-4 hover:underline">{a.text}</Link> : <span>{a.text}</span>}<time dateTime={a.at} className="shrink-0 text-sm">{since(a.at)}</time></li>)}</ol> : <p>Nothing has happened yet.</p>}
        </Panel>
        <Panel title="Newest enquiries" className="xl:col-span-2" action={<Link href="/admin/leads" className="font-semibold text-ink underline underline-offset-4">See all</Link>}>
          {newest.length ? <ul className="divide-y divide-body/12">{newest.map((l) => <li key={l.id}><Link href={`/admin/leads?lead=${l.id}`} className="grid gap-x-6 gap-y-0.5 py-3 hover:bg-pearl sm:grid-cols-[1.2fr_1fr_9.5rem_7rem]"><strong className="text-ink">{l.name}</strong><span>{l.service}</span><Badge value={l.status} /><span className="text-sm sm:text-right">{since(l.createdAt)}</span></Link></li>)}</ul> : <p>No enquiries yet. Send one with the quote form to see it here.</p>}
        </Panel>
      </div>
    </>
  );
}
