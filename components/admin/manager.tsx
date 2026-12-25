"use client";
import { useState, type ReactNode } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { newId } from "@/lib/demo/inbox";
import { logActivity, remove, save } from "@/lib/demo/store";
import type { CollectionName, Collections } from "@/lib/demo/types";
import { useDb, useToast } from "./shell";
import { Confirm, Empty, PageHead, RecordForm, Sheet, type FieldSpec } from "./ui";

type Editable = Exclude<CollectionName, "leads" | "activity">;
type Props<K extends Editable> = {
  name: K; one: string; title: string; text: string; blank: Omit<Collections[K], "id">; spec: FieldSpec<Collections[K]>[]; label: (r: Collections[K]) => string;
  /** Extra controls above the list, and which records to show. */
  filter?: { by: keyof Collections[K] & string; all: string };
  card: (r: Collections[K]) => ReactNode; grid?: string;
};

/** Add, edit and delete for one kind of website content. */
export function Manager<K extends Editable>({ name, one, title, text, blank, spec, label, filter, card, grid = "grid gap-4" }: Props<K>) {
  const items = useDb()[name] as unknown as Collections[K][];
  const say = useToast();
  const [edit, setEdit] = useState<Collections[K] | null>(null);
  const [drop, setDrop] = useState<Collections[K] | null>(null);
  const [only, setOnly] = useState("");
  const isNew = !!edit && !items.some((i) => i.id === edit.id);
  const add = () => setEdit({ ...blank, id: newId(one.slice(0, 3)) } as Collections[K]);
  const values = filter ? [...new Set(items.map((i) => String(i[filter.by])))] : [];
  const shown = filter && only && values.includes(only) ? items.filter((i) => String(i[filter.by]) === only) : items;
  return (
    <>
      <PageHead title={title} text={text}><button type="button" onClick={add} className="abtn main"><Plus aria-hidden="true" className="size-4" />Add {one}</button></PageHead>
      {filter && items.length > 0 && (
        <div className="mb-5"><label className="inline-flex items-center gap-3"><span className="font-medium text-ink">Category</span><select value={only} onChange={(e) => setOnly(e.target.value)} className="input !w-auto"><option value="">{filter.all}</option>{values.map((v) => <option key={v}>{v}</option>)}</select></label></div>
      )}
      {items.length === 0 ? <Empty title={`No ${title.toLowerCase()} yet`} text={`Add the first ${one} and it will appear on the website in this browser.`}><button type="button" onClick={add} className="abtn main">Add {one}</button></Empty> : (
        <ul className={grid}>
          {shown.map((r) => (
            <li key={r.id} className="panel flex flex-col overflow-hidden">
              <div className="flex-1">{card(r)}</div>
              <div className="flex gap-1 border-t border-body/15 px-3 py-1.5">
                <button type="button" onClick={() => setEdit(r)} className="flex min-h-11 items-center gap-2 px-2.5 font-semibold text-ink hover:underline"><Pencil aria-hidden="true" className="size-4" />Edit<span className="sr-only"> {label(r)}</span></button>
                <button type="button" onClick={() => setDrop(r)} className="flex min-h-11 items-center gap-2 px-2.5 font-semibold text-[#8a3216] hover:underline"><Trash2 aria-hidden="true" className="size-4" />Delete<span className="sr-only"> {label(r)}</span></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {edit && (
        <Sheet key={edit.id} title={isNew ? `Add ${one}` : `Edit ${one}`} onClose={() => setEdit(null)}>
          <RecordForm initial={edit} spec={spec} submit={isNew ? `Add ${one}` : "Save changes"} cancel={() => setEdit(null)} onSave={async (r) => {
            if (!(await save(name, r))) return;
            void logActivity(`${label(r)} ${isNew ? "added to" : "updated in"} ${title.toLowerCase()}`);
            setEdit(null);
            say(isNew ? `${label(r)} added` : "Changes saved");
          }} />
        </Sheet>
      )}
      {drop && <Confirm title={`Delete this ${one}?`} text={`“${label(drop)}” will be removed from the dashboard and from the website in this browser.`} action="Delete" onClose={() => setDrop(null)} onYes={async () => { if (await remove(name, drop.id)) { void logActivity(`${label(drop)} deleted from ${title.toLowerCase()}`); say(`${label(drop)} deleted`); } }} />}
    </>
  );
}
