"use client";
import { useState } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { useOverride } from "@/lib/demo/live";

/** Shown only to someone who has changed content in the demo dashboard on this device. */
export function EditNotice() {
  const edited = [useOverride("settings"), useOverride("prices"), useOverride("projects"), useOverride("services"), useOverride("testimonials")].some(Boolean);
  const [shut, setShut] = useState(false);
  if (!edited || shut) return null;
  return (
    <div role="status" className="on-dark fixed bottom-20 left-3 z-40 flex max-w-[21rem] items-start gap-2 glass rounded-3xl [--tint:0.88] py-3 pl-4 pr-1 text-sm leading-normal text-pearl shadow-lg lg:bottom-5 lg:left-6">
      <p className="py-1">You are previewing dashboard edits. Only this browser can see them. <Link href="/admin" className="font-semibold text-champagne underline underline-offset-4">Open dashboard</Link></p>
      <button type="button" onClick={() => setShut(true)} className="grid size-11 shrink-0 place-items-center"><X aria-hidden="true" className="size-4" /><span className="sr-only">Hide this notice</span></button>
    </div>
  );
}
