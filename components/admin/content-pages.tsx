"use client";
import { AnyImage } from "@/components/any-image";
import { projectCategories } from "@/lib/projects";
import { gbp } from "@/lib/services";
import { logActivity, setValue } from "@/lib/demo/store";
import type { Settings } from "@/lib/demo/types";
import { Manager } from "./manager";
import { useDb, useToast } from "./shell";
import { PageHead, Panel, RecordForm } from "./ui";

export const ServicesAdmin = () => (
  <Manager name="services" one="service" title="Services" text="Names, descriptions and starting prices shown on the website." label={(r) => r.name}
    blank={{ name: "", short: "", intro: "", from: null }} grid="grid gap-4 md:grid-cols-2 2xl:grid-cols-3"
    spec={[{ key: "name", label: "Service name" }, { key: "short", label: "Short description", type: "textarea", hint: "One sentence, used in lists and cards." }, { key: "intro", label: "Full description", type: "textarea" }, { key: "from", label: "Starting price", type: "number", optional: true, hint: "Leave empty for “priced on request”." }]}
    card={(r) => <div className="p-5"><div className="flex items-baseline justify-between gap-4"><h2 className="font-display text-xl text-ink">{r.name}</h2><p className="whitespace-nowrap font-semibold text-ink">{r.from ? `from ${gbp(r.from)}` : "On request"}</p></div><p className="mt-2">{r.short}</p></div>} />
);

export const PricingAdmin = () => (
  <Manager name="prices" one="price" title="Pricing" text="The starting prices on the Pricing page, grouped by category." label={(r) => r.service} filter={{ by: "category", all: "All categories" }}
    blank={{ service: "", category: "", from: 0, note: "" }} grid="grid gap-3"
    spec={[{ key: "service", label: "Price name" }, { key: "category", label: "Category", hint: "Type an existing category, or a new one to create it." }, { key: "from", label: "Starting price", type: "number" }, { key: "note", label: "Description", type: "textarea" }]}
    card={(r) => <div className="grid gap-x-6 gap-y-1 p-5 sm:grid-cols-[1fr_10rem_6rem] sm:items-center"><div><h2 className="font-semibold text-ink">{r.service}</h2><p>{r.note}</p></div><p>{r.category}</p><p className="text-lg font-bold text-ink sm:text-right">{gbp(r.from)}</p></div>} />
);

export const TestimonialsAdmin = () => (
  <Manager name="testimonials" one="testimonial" title="Testimonials" text="Every entry here is fictional and stays labelled as demo data on the website. Replace them with genuine reviews, used with permission, before launch." label={(r) => `${r.name}, ${r.detail}`}
    blank={{ quote: "", name: "", detail: "" }} grid="grid gap-4 md:grid-cols-2"
    spec={[{ key: "quote", label: "Quote", type: "textarea" }, { key: "name", label: "Name or role", hint: "For example “Sample homeowner”. Do not use a real person’s name." }, { key: "detail", label: "Job and place" }]}
    card={(r) => <div className="p-6"><p className="tag text-slate">Demo data</p><blockquote className="mt-4 font-accent text-[1.6rem] italic leading-snug text-ink">{r.quote}</blockquote><p className="mt-4"><span className="font-semibold text-ink">{r.name}</span>, {r.detail}</p></div>} />
);

export const ProjectsAdmin = () => (
  <Manager name="projects" one="project" title="Projects" text="The Our Work gallery. Uploaded pictures are resized and kept in this browser." label={(r) => r.title} filter={{ by: "category", all: "All categories" }}
    blank={{ title: "", category: "", location: "", text: "", photo: "", before: "", after: "" }} grid="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3"
    spec={[{ key: "title", label: "Project title" }, { key: "category", label: "Category", type: "select", options: projectCategories }, { key: "location", label: "Location" }, { key: "text", label: "Description", type: "textarea" }, { key: "photo", label: "Main picture", type: "image" }, { key: "before", label: "Before picture", type: "image", optional: true }, { key: "after", label: "After picture", type: "image", optional: true, hint: "With both pictures, the gallery shows a before-and-after slider." }]}
    card={(r) => (
      <>
        <div className="relative aspect-[16/10] bg-mist"><AnyImage src={r.photo} sizes="(max-width: 639px) 90vw, 26rem" />{r.before && r.after && <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-sm font-semibold text-pearl">Before and after</span>}</div>
        <div className="p-5"><h2 className="font-display text-xl leading-snug text-ink">{r.title}</h2><p className="mt-1">{r.category}, {r.location}</p><p className="mt-3 text-sm">{r.text}</p></div>
      </>
    )} />
);

export function SettingsAdmin() {
  const { settings } = useDb();
  const say = useToast();
  return (
    <>
      <PageHead title="Settings" text="Contact details and links used across the website. Save, then open the website to see them change." />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <Panel>
          <RecordForm<Settings> initial={settings} submit="Save settings" spec={[
            { key: "name", label: "Business name", hint: "Used in the footer. The logo and page titles are part of the design and change with a rebuild." }, { key: "phone", label: "Phone", type: "tel" }, { key: "email", label: "Email", type: "email" }, { key: "city", label: "Based in" },
            { key: "areas", label: "Service areas", type: "list", hint: "One place on each line." },
            { key: "instagram", label: "Instagram link", type: "url", optional: true }, { key: "facebook", label: "Facebook link", type: "url", optional: true }, { key: "linkedin", label: "LinkedIn link", type: "url", optional: true },
          ]} onSave={async (v) => { if (await setValue("settings", v)) { void logActivity("Website settings updated"); say("Settings saved"); } }} />
        </Panel>
        <Panel title="Going live"><p>In production these values live in a database behind a secure sign-in. Every visitor sees a change, and search engines receive it in the page itself.</p><p className="mt-3">In this demo only your browser sees your edits.</p></Panel>
      </div>
    </>
  );
}
