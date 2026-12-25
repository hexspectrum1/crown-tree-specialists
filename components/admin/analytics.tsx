"use client";
import { useState } from "react";
import { GA_ID } from "@/lib/analytics";
import { sampleAnalytics } from "@/lib/demo/analytics-sample";
import { Area, Bars, ChartPanel, Columns, Stat } from "./charts";
import { PageHead, Panel } from "./ui";

export function AnalyticsAdmin() {
  const [months, setMonths] = useState(12);
  const d = sampleAnalytics(months);
  const gsc = !!process.env.NEXT_PUBLIC_GSC_VERIFICATION;
  const over = `over ${months} months`;
  return (
    <>
      <PageHead title="Analytics" text="An example of the reports a live site would show. These figures are invented and do not measure this website.">
        <label className="flex items-center gap-3"><span className="font-medium text-ink">Period</span><select value={months} onChange={(e) => setMonths(Number(e.target.value))} className="input !w-auto"><option value={3}>Last 3 months</option><option value={6}>Last 6 months</option><option value={12}>Last 12 months</option></select></label>
      </PageHead>
      <p className="tag mb-5 text-slate">Sample data: not live analytics</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Visitors" value={d.totalVisitors} note={`Sample total ${over}`} />
        <Stat label="Quote submissions" value={d.totalEnquiries} note={`Sample total ${over}`} />
        <Stat label="Conversion rate" value={`${((d.totalEnquiries / d.totalVisitors) * 100).toFixed(1)}%`} note="Submissions divided by visitors" />
        <Stat label="Most requested" value={d.services[0].label} note={`${d.services[0].value} of ${d.totalEnquiries} sample enquiries`} />
      </div>
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-2">
        <ChartPanel title="Website visitors" note="Sample data, by month" data={d.visitors} unit="Visitors"><Area data={d.visitors} unit="Visitors" /></ChartPanel>
        <ChartPanel title="Monthly enquiries" note="Sample data, by month" data={d.enquiries} unit="Enquiries"><Columns data={d.enquiries} unit="Enquiries" /></ChartPanel>
        <div className="space-y-6">
          <ChartPanel title="Most requested services" note="Sample data" data={d.services} unit="Enquiries"><Bars data={d.services} unit="Enquiries" /></ChartPanel>
          <Panel title="Google Analytics 4" action={<Status on={!!GA_ID} />}><p>{GA_ID ? "A measurement ID is present in this build. The tag loads only after a visitor agrees to analytics." : "The site is ready for GA4, but no measurement ID has been added, so nothing is being measured."}</p><p className="mt-3">Set <code>NEXT_PUBLIC_GA_ID</code> when building. The quote form then reports when it is started, each step, and each delivered request. Showing GA4 figures on this page also needs the Google Analytics Data API, called from a server.</p></Panel>
        </div>
        <div className="space-y-6">
          <ChartPanel title="Lead sources" note="Sample data" data={d.sources} unit="Enquiries"><Bars data={d.sources} unit="Enquiries" /></ChartPanel>
          <ChartPanel title="Devices" note="Sample data" data={d.devices} unit="Visitors"><Bars data={d.devices} unit="Visitors" /></ChartPanel>
          <Panel title="Google Search Console" action={<Status on={gsc} />}><p>{gsc ? "A verification tag is present in this build." : "No verification tag has been added."}</p><p className="mt-3">Set <code>NEXT_PUBLIC_GSC_VERIFICATION</code> to prove ownership, then submit <code>sitemap.xml</code>. Search queries and rankings can be read through the Search Console API from a server.</p></Panel>
        </div>
      </div>
    </>
  );
}
const Status = ({ on }: { on: boolean }) => <span className="shrink-0 rounded-full border border-body/35 px-2.5 py-0.5 text-sm font-semibold text-ink">{on ? "Tag added" : "Not connected"}</span>;
