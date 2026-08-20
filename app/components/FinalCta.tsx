"use client";

import Link from "next/link";
import {
  HOME_CTA_SUBCOPY,
  HOME_ROUTES,
} from "../lib/markdown/home-page-content";
import { trackHomeCta } from "../lib/home-analytics";
import {
  AccentHeading,
  Style2Field,
} from "./home/HomePrimitives";

export function FinalCta() {
  return (
    <section className="home-section final-cta-section overflow-hidden bg-[var(--color-page)]">
      <div className="final-cta-bleed">
        <Style2Field variant="cta" className="px-6 py-12 sm:px-12 sm:py-16">
          <div className="home-container">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-page)] px-6 py-10 text-center sm:px-10">
            <AccentHeading
              before="Put a stablecoin wallet"
              accent="inside your product"
              after="."
              lineBreakBeforeAccent
              className="mb-4"
            />
            <p className="mb-8 text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
              {HOME_CTA_SUBCOPY}
            </p>
            <div className="flex w-full flex-col gap-3 sm:mx-auto sm:max-w-md sm:flex-row sm:justify-center">
              <a
                href={HOME_ROUTES.contact}
                className="btn-primary w-full sm:w-auto"
                onClick={() => trackHomeCta("talk_to_us_click", "final_cta")}
              >
                Talk to Us
              </a>
              <Link
                href={HOME_ROUTES.playground}
                className="btn-secondary w-full sm:w-auto"
                onClick={() => trackHomeCta("see_wallet_click", "final_cta")}
              >
                See the Wallet
              </Link>
            </div>
            </div>
          </div>
        </Style2Field>
      </div>
    </section>
  );
}
