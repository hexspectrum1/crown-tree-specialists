"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, BarChart3, FolderOpen, Inbox, LayoutDashboard, Menu, MessageSquareQuote, PoundSterling, RotateCcw, Settings, Share2, TreePine, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { dismissError, resetDemo, useStore, type Db } from "@/lib/demo/store";
import { Confirm } from "./ui";

const groups = [
  { title: "Business", links: [{ href: "/admin", label: "Overview", icon: LayoutDashboard }, { href: "/admin/leads", label: "Leads", icon: Inbox }, { href: "/admin/analytics", label: "Analytics", icon: BarChart3 }] },
  { title: "Website content", links: [{ href: "/admin/services", label: "Services", icon: TreePine }, { href: "/admin/projects", label: "Projects", icon: FolderOpen }, { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote }, { href: "/admin/pricing", label: "Pricing", icon: PoundSterling }] },
  { title: "Setup", links: [{ href: "/admin/crm", label: "CRM", icon: Share2 }, { href: "/admin/settings", label: "Settings", icon: Settings }] },
];

const Data = createContext<Db | null>(null);
export const useDb = () => useContext(Data)!;
const Toast = createContext<(text: string) => void>(() => {});
export const useToast = () => useContext(Toast);

export function AdminShell({ children }: { children: ReactNode }) {
  const { db, error } = useStore();
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [menu, setMenu] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [ask, setAsk] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef(0);
  const say = useCallback((t: string) => { setToast(t); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setToast(""), 3500); }, []);
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [pathname]);
  const waiting = db?.leads.filter((l) => l.status === "New").length ?? 0;

  return (
    <div className="admin min-h-dvh bg-pearl lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <a href="#main" className="fixed left-4 top-4 z-[70] -translate-y-24 bg-white px-5 py-3 font-semibold text-ink focus:translate-y-0">Skip to content</a>
      <aside className="on-dark bg-ink text-pearl lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto">
        <div className="flex h-16 items-center justify-between px-5 lg:h-20 lg:shrink-0"><Link href="/admin" aria-label="Dashboard overview"><Logo /></Link>
          <button type="button" aria-expanded={menu} aria-controls="admin-nav" onClick={() => setMenu(!menu)} className="-mr-2 grid size-11 place-items-center lg:hidden">{menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}<span className="sr-only">{menu ? "Close menu" : "Open menu"}</span></button>
        </div>
        <div id="admin-nav" className={`${menu ? "block" : "hidden"} px-3 pb-5 lg:flex lg:flex-1 lg:flex-col`}>
          <nav aria-label="Dashboard" className="space-y-5 lg:mt-3">
            {groups.map((g) => (
              <div key={g.title}><h2 className="px-3 pb-1 text-sm text-pearl/70">{g.title}</h2>
                <ul>{g.links.map(({ href, label, icon: Icon }) => {
                  const on = pathname === href;
                  return <li key={href}><Link href={href} aria-current={on ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium transition-colors ${on ? "bg-pearl text-ink" : "hover:bg-pearl/10"}`}><Icon aria-hidden="true" strokeWidth={1.6} className="size-5" />{label}{label === "Leads" && waiting > 0 && <span className={`ml-auto rounded-full px-2 text-sm font-semibold ${on ? "bg-ink text-pearl" : "bg-champagne text-ink"}`}>{waiting}<span className="sr-only"> new</span></span>}</Link></li>;
                })}</ul>
              </div>
            ))}
          </nav>
          <div className="mt-6 border-t border-pearl/20 pt-4 lg:mt-auto">
            <Link href="/" className="flex min-h-11 items-center gap-3 px-3 font-medium hover:text-champagne"><ArrowUpRight aria-hidden="true" strokeWidth={1.6} className="size-5" />View website</Link>
            <button type="button" onClick={() => setAsk(true)} className="flex min-h-11 w-full items-center gap-3 px-3 font-medium hover:text-champagne"><RotateCcw aria-hidden="true" strokeWidth={1.6} className="size-5" />Reset demo data</button>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <p className="border-b border-slate/25 bg-[#efe3cd] px-5 py-2.5 text-sm text-ink lg:px-10"><strong>Demonstration dashboard.</strong> All people and figures are fictional. Changes are saved in this browser only, and there is no sign-in, so please do not enter real customer details.</p>
        {error && <div role="alert" className="flex items-center justify-between gap-4 bg-[#8a3216] px-5 py-3 font-medium text-white lg:px-10"><p>{error}</p><button type="button" onClick={dismissError} className="grid size-9 shrink-0 place-items-center"><X aria-hidden="true" className="size-4" /><span className="sr-only">Dismiss</span></button></div>}
        <main id="main" tabIndex={-1} className="mx-auto max-w-[88rem] px-5 py-8 outline-none lg:px-10 lg:py-10">
          {db ? <Data.Provider value={db}><Toast.Provider key={epoch} value={say}>{children}</Toast.Provider></Data.Provider> : !error && <Loading />}
        </main>
      </div>
      <div role="status" className={`fixed bottom-5 right-5 z-50 rounded-xl bg-ink px-5 py-3.5 font-medium text-pearl shadow-lg transition-opacity ${toast ? "" : "pointer-events-none opacity-0"}`}>{toast}</div>
      {ask && <Confirm title="Reset demo data?" text="This removes every change and test enquiry saved in this browser, and restores the original sample data. It cannot be undone." action="Reset demo data" onYes={async () => { if (await resetDemo()) { setEpoch((n) => n + 1); say("Demo data restored"); } }} onClose={() => setAsk(false)} />}
    </div>
  );
}

function Loading() {
  return (
    <div role="status"><span className="sr-only">Loading the dashboard</span>
      <div aria-hidden="true" className="animate-pulse space-y-6"><div className="h-10 w-64 bg-mist" /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-32 bg-mist/70" />)}</div><div className="h-80 bg-mist/50" /></div>
    </div>
  );
}
