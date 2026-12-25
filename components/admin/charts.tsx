"use client";
import { useRef, useState, type ReactNode } from "react";
import { Panel } from "./ui";

export type Point = { label: string; value: number };
const FILL = "#4a6076";
const nf = new Intl.NumberFormat("en-GB");
/** A round top for the axis, with four even steps. */
const ceiling = (max: number) => {
  const step = Math.max(1, max / 4);
  const p = 10 ** Math.floor(Math.log10(step));
  return 4 * ([1, 2, 2.5, 5, 7.5, 10].map((m) => m * p).find((s) => s >= step && Number.isInteger(s)) ?? Math.ceil(step));
};

/** Every chart can be read as a table instead, so no figure depends on seeing or hovering over a shape. */
export function ChartPanel({ title, note, data, unit, className, children }: { title: string; note?: string; data: Point[]; unit: string; className?: string; children: ReactNode }) {
  const [table, setTable] = useState(false);
  return (
    <Panel title={title} note={note} className={className} action={<button type="button" aria-pressed={table} onClick={() => setTable(!table)} className="-my-2 min-h-11 shrink-0 font-semibold text-ink underline underline-offset-4">{table ? "Show chart" : "Show table"}<span className="sr-only">: {title}</span></button>}>
      {table ? (
        <table className="w-full"><caption className="sr-only">{title}</caption><thead><tr className="border-b border-body/25"><th scope="col" className="py-2">Name</th><th scope="col" className="py-2 !text-right">{unit}</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.label} className="border-b border-body/10"><td className="py-2">{d.label}</td><td className="py-2 text-right tabular-nums text-ink">{nf.format(d.value)}</td></tr>)}</tbody></table>
      ) : children}
    </Panel>
  );
}

function Tip({ d, unit, x, y }: { d: Point; unit: string; x: number; y: number }) {
  return <div className="pointer-events-none absolute z-10 whitespace-nowrap rounded-xl bg-ink px-3 py-2 text-sm text-pearl" style={{ left: `${x}%`, bottom: `calc(${y}% + 10px)`, transform: `translateX(-${x}%)` }}><strong className="tabular-nums">{nf.format(d.value)}</strong> {unit.toLowerCase()}<br />{d.label}</div>;
}
function Frame({ top, data, children, onHover, summary }: { top: number; data: Point[]; children: ReactNode; onHover: (i: number | null) => void; summary: string }) {
  const plot = useRef<HTMLDivElement>(null);
  const every = Math.ceil(data.length / 6);
  return (
    <div role="img" aria-label={summary} className="text-sm">
      <div className="flex h-60">
        <div className="relative w-11 shrink-0 tabular-nums">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="absolute right-3 translate-y-1/2 leading-none" style={{ bottom: `${i * 25}%` }}>{nf.format((top / 4) * i)}</span>)}</div>
        <div ref={plot} onPointerMove={(e) => { const r = plot.current!.getBoundingClientRect(); onHover(Math.min(data.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * data.length)))); }} onPointerLeave={() => onHover(null)} className="relative flex-1">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`absolute inset-x-0 border-t ${i ? "border-body/12" : "border-body/45"}`} style={{ bottom: `${i * 25}%` }} />)}
          {children}
        </div>
      </div>
      <div className="ml-11 mt-2 flex">{data.map((d, i) => <span key={d.label} className="flex-1 text-center">{i % every === 0 ? <span className="inline-block w-0 whitespace-nowrap"><span className="inline-block -translate-x-1/2">{d.label.slice(0, 3)}</span></span> : null}</span>)}</div>
    </div>
  );
}
const describe = (data: Point[], unit: string) => `${unit} from ${data[0]?.label} (${nf.format(data[0]?.value ?? 0)}) to ${data.at(-1)?.label} (${nf.format(data.at(-1)?.value ?? 0)}). Use Show table for every value.`;

export function Columns({ data, unit }: { data: Point[]; unit: string }) {
  const [at, setAt] = useState<number | null>(null);
  const top = ceiling(Math.max(...data.map((d) => d.value)));
  return (
    <Frame top={top} data={data} onHover={setAt} summary={describe(data, unit)}>
      <div className="absolute inset-0 flex items-end">{data.map((d, i) => <span key={d.label} className="flex h-full flex-1 items-end justify-center px-px"><span className="w-full max-w-6 rounded-t-[4px] transition-opacity" style={{ height: `${(d.value / top) * 100}%`, background: FILL, opacity: at === null || at === i ? 1 : 0.45 }} /></span>)}</div>
      {at !== null && data[at] && <Tip d={data[at]} unit={unit} x={((at + 0.5) / data.length) * 100} y={(data[at].value / top) * 100} />}
    </Frame>
  );
}

export function Area({ data, unit }: { data: Point[]; unit: string }) {
  const [at, setAt] = useState<number | null>(null);
  const top = ceiling(Math.max(...data.map((d) => d.value)));
  const x = (i: number) => ((i + 0.5) / data.length) * 100;
  const y = (v: number) => (v / top) * 100;
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)} ${100 - y(d.value)}`).join("");
  return (
    <Frame top={top} data={data} onHover={setAt} summary={describe(data, unit)}>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible"><path d={`${line}L${x(data.length - 1)} 100L${x(0)} 100Z`} fill={FILL} opacity="0.12" /><path d={line} fill="none" stroke={FILL} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
      {at !== null && data[at] && (
        <><span className="absolute inset-y-0 border-l border-body/50" style={{ left: `${x(at)}%` }} /><span className="absolute size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full ring-2 ring-white" style={{ left: `${x(at)}%`, bottom: `${y(data[at].value)}%`, background: FILL }} /><Tip d={data[at]} unit={unit} x={x(at)} y={y(data[at].value)} /></>
      )}
    </Frame>
  );
}

/** Horizontal bars with the value written beside each one. */
export function Bars({ data, unit }: { data: Point[]; unit: string }) {
  const top = Math.max(1, ...data.map((d) => d.value));
  const sum = data.reduce((n, d) => n + d.value, 0) || 1;
  return (
    <ul className="space-y-3.5">
      {data.map((d) => (
        <li key={d.label} title={`${d.label}: ${nf.format(d.value)} ${unit.toLowerCase()}`} className="group">
          <div className="flex justify-between gap-4"><span>{d.label}</span><span className="tabular-nums text-ink"><strong>{nf.format(d.value)}</strong> <span className="text-body">({Math.round((d.value / sum) * 100)}%)</span></span></div>
          <div className="mt-1 h-2.5"><span className="block h-full min-w-px rounded-r-[4px] transition-opacity group-hover:opacity-75" style={{ width: `${(d.value / top) * 100}%`, background: FILL }} /></div>
        </li>
      ))}
    </ul>
  );
}

export const Stat = ({ label, value, note }: { label: string; value: string | number; note: string }) => (
  <div className="panel p-5"><h2 className="font-medium">{label}</h2><p className={`mt-1 flex min-h-10 items-end font-semibold leading-none tracking-tight text-ink ${typeof value === "string" && value.length > 8 ? "text-[1.6rem]" : "text-[2.5rem]"}`}>{typeof value === "number" ? nf.format(value) : value}</p><p className="mt-3 text-sm">{note}</p></div>
);
