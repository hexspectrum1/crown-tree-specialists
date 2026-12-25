import type { ReactNode } from "react";
import { Masthead } from "./masthead";

export function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Masthead size="d2" title={title} />
      <section className="sec bg-pearl !pt-16">
        <div className="wrap">
          <div className="prose-legal max-w-[44rem]">
            <p className="border-l-2 border-gold pl-5"><strong>Template text.</strong> This page belongs to a demonstration website. Have it reviewed and completed with your registered business details before launch.</p>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
