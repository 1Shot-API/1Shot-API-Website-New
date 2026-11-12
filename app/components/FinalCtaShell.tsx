import type { ReactNode } from "react";

import { Style2Field } from "./home/HomePrimitives";

export function FinalCtaShell({
  heading,
  subcopy,
  actions,
  footer,
}: {
  heading: ReactNode;
  subcopy: ReactNode;
  actions: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section className="home-section final-cta-section overflow-hidden bg-[var(--color-page)]">
      <div className="final-cta-bleed">
        <Style2Field variant="cta" className="px-6 py-12 sm:px-12 sm:py-16">
          <div className="home-container">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-page)] px-6 py-10 text-center sm:px-10">
              {heading}
              <p className="mb-8 text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
                {subcopy}
              </p>
              <div className="flex w-full flex-col gap-3 sm:mx-auto sm:max-w-md sm:flex-row sm:justify-center">
                {actions}
              </div>
              {footer ? (
                <div className="mt-8 flex flex-col items-center">{footer}</div>
              ) : null}
            </div>
          </div>
        </Style2Field>
      </div>
    </section>
  );
}
