"use client";

import Link from "next/link";

import { trackHomeCta } from "../lib/home-analytics";
import {
  HOME_ARCHITECTURE_TRUST_POINTS,
  HOME_DEV_PATHS,
  HOME_EMBEDDED_WALLET_ARTICLE_LINK,
  HOME_EVIDENCE_KMS,
  HOME_ROUTES,
  HOME_TECH_EYEBROW,
  HOME_TECH_INTRO,
} from "../lib/markdown/home-page-content";

import {
  AccentHeading,
  EvidenceLine,
  SectionEyebrow,
} from "./home/HomePrimitives";
import { Icon } from "./Icon";
import { OwsProxyTerminal } from "./OwsProxyTerminal";

const TECHNICAL_LINKS = [
  ...HOME_DEV_PATHS.map(({ title, href }) => ({ title, href })),
  {
    title: HOME_EMBEDDED_WALLET_ARTICLE_LINK,
    href: HOME_ROUTES.embeddedWalletArticle,
  },
] as const;

export function HomeTechnicalSection() {
  return (
    <section className="home-section home-section--on-brand border-b border-[var(--color-border)] bg-[var(--color-surface-brand)]">
      <div className="home-container">
        <div className="mb-8 max-w-3xl md:mb-10">
          <SectionEyebrow>{HOME_TECH_EYEBROW}</SectionEyebrow>
          <AccentHeading
            before="Open embedded wallet infrastructure,"
            accent="built for you."
            lineBreakBeforeAccent
            className="mb-3"
          />
          <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
            {HOME_TECH_INTRO}
          </p>
        </div>

        <div className="home-technical-bleed">
          <div className="home-technical-card overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <div className="grid min-w-0 items-stretch lg:grid-cols-2">
              <div className="min-w-0 divide-y divide-[var(--color-border)]">
                {HOME_ARCHITECTURE_TRUST_POINTS.map((point, index) => (
                  <div
                    key={point.title}
                    className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 px-4 py-5 sm:px-6"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface-brand-strong)] font-mono text-xs font-semibold text-[var(--color-action)]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0">
                      <h3 className="mb-1 font-headline text-base font-semibold text-[var(--color-text-primary)]">
                        {"href" in point ? (
                          <Link
                            href={point.href}
                            className="hover:text-[var(--color-link)]"
                            onClick={() =>
                              trackHomeCta("dev_path_click", point.title)
                            }
                          >
                            {point.title}
                          </Link>
                        ) : (
                          point.title
                        )}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                        {point.body}
                      </p>
                      {index === 2 ? (
                        <div className="mt-3">
                          <EvidenceLine
                            markSrc="/images/logos/platforms/icons8-google-cloud.svg"
                            markAlt="Google Cloud"
                          >
                            {HOME_EVIDENCE_KMS}
                          </EvidenceLine>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              <div className="min-w-0 border-t border-slate-800 bg-[var(--color-code)] lg:border-l lg:border-t-0">
                <OwsProxyTerminal variant="plain" />
              </div>
            </div>

            <div className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)] bg-[var(--color-surface)] md:flex md:divide-x md:divide-y-0">
              {TECHNICAL_LINKS.map((path) => (
                <Link
                  key={path.title}
                  href={path.href}
                  className="group flex min-h-11 min-w-0 flex-1 items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-neutral)] hover:text-[var(--color-link)]"
                  onClick={() => trackHomeCta("dev_path_click", path.title)}
                >
                  <span className="min-w-0">{path.title}</span>
                  <Icon
                    name="arrow_forward"
                    className="shrink-0 text-[16px] text-slate-400 group-hover:text-[var(--color-link)]"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
