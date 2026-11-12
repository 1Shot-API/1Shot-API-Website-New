import type { ReactNode } from "react";

import { Nav } from "./Nav";

type LegalDocumentShellProps = {
  heading: string;
  effectiveDate?: string;
  children: ReactNode;
};

export function LegalDocumentShell({
  heading,
  effectiveDate,
  children,
}: LegalDocumentShellProps) {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <article className="max-w-3xl mx-auto px-8 py-20">
          <header className="mb-12 border-b border-slate-200 pb-8">
            <div className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa] mb-3">
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 font-headline mb-4">
              {heading}
            </h1>
            {effectiveDate ? (
              <p className="text-sm text-slate-500">
                Effective Date: {effectiveDate}
              </p>
            ) : null}
          </header>
          {children}
        </article>
      </main>
    </>
  );
}
