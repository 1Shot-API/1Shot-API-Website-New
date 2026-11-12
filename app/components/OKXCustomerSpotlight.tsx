import Link from "next/link";

import {
  HOME_OKX_BODY,
  HOME_OKX_CARD_HEADLINE,
  HOME_OKX_CASE_STUDY_CTA,
  HOME_OKX_EYEBROW,
  HOME_PLATFORM_STATS,
  HOME_ROUTES,
} from "../lib/markdown/home-page-content";

import {
  AccentHeading,
  SectionEyebrow,
} from "./home/HomePrimitives";
import { HomeAnalyticsLink } from "./HomeAnalyticsLink";
import { Icon } from "./Icon";

const STABLECOIN_LOGOS = [
  {
    name: "USDC",
    src: "/images/logos/tokens/CircleUSDC.svg",
  },
  {
    name: "USDT",
    src: "/images/logos/tokens/tetherUSD.svg",
  },
  {
    name: "USDG",
    src: "/images/logos/tokens/GlobalDollarUSDG.svg",
  },
] as const;

function ProofStat({
  value,
  label,
  detail,
  className = "",
}: {
  value: string;
  label: string;
  detail?: string;
  className?: string;
}) {
  return (
    <div
      className={className}
      aria-label={`${value} ${label}${detail ? `, ${detail}` : ""}`}
    >
      <div
        aria-hidden
        className="font-headline text-2xl font-semibold tabular-nums text-[var(--color-text-primary)] sm:text-3xl"
      >
        {value}
      </div>
      <div className="mt-1 text-sm leading-snug text-[var(--color-text-body)]">{label}</div>
      {detail ? (
        <div className="mt-2 flex items-center gap-2" aria-hidden>
          {STABLECOIN_LOGOS.map((token) => (
            <img
              key={token.name}
              src={token.src}
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function OKXCustomerSpotlight() {
  return (
    <section className="home-section border-b border-[var(--color-border)] bg-[var(--color-surface-neutral)]">
      <div className="home-container">
        <SectionEyebrow>{HOME_OKX_EYEBROW}</SectionEyebrow>
        <AccentHeading
          before="Production infrastructure,"
          accent="proven at wallet scale"
          lineBreakBeforeAccent
          className="mb-8 max-w-3xl"
        />

        <article className="home-card overflow-hidden shadow-[var(--panel-shadow)]">
          <div className="grid md:grid-cols-2 md:items-stretch">
            <div className="relative flex items-center justify-center bg-slate-900 p-4 md:p-6">
              <img
                src="/images/blog/GasStation.jpeg"
                alt="OKX Wallet Gas Station powered by 1Shot API"
                width={859}
                height={678}
                loading="lazy"
                decoding="async"
                className="max-h-56 w-auto max-w-full rounded-lg object-contain md:max-h-none"
              />
            </div>

            <div className="relative flex flex-col justify-center p-6 md:p-8">
              <HomeAnalyticsLink
                href={HOME_ROUTES.okxCaseStudy}
                eventLabel="okx_case_study"
                aria-label={HOME_OKX_CASE_STUDY_CTA}
                className="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full bg-[var(--color-action)] text-white shadow-md transition-all hover:scale-105 hover:bg-[var(--color-action-hover)]"
              >
                <Icon name="arrow_outward" className="text-[20px]" />
              </HomeAnalyticsLink>

              <div className="pr-14">
                <h3 className="mb-4 font-headline text-xl font-semibold leading-tight text-[var(--color-text-primary)] md:text-2xl lg:text-3xl">
                  {HOME_OKX_CARD_HEADLINE}
                </h3>
                <p className="mb-4 text-base leading-relaxed text-[var(--color-text-body)]">
                  {HOME_OKX_BODY}
                </p>
                <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                  Powered by our{" "}
                  <Link
                    href={HOME_ROUTES.gasRelayer}
                    className="font-semibold text-[var(--color-link)] hover:text-[var(--color-link-hover)] hover:underline"
                  >
                    permissionless gas abstraction relayer
                  </Link>
                  .{" "}
                  <HomeAnalyticsLink
                    href={HOME_ROUTES.okxCaseStudy}
                    eventLabel="okx_case_study"
                    className="font-semibold text-[var(--color-link)] hover:text-[var(--color-link-hover)] hover:underline"
                  >
                    {HOME_OKX_CASE_STUDY_CTA}
                  </HomeAnalyticsLink>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--color-border)] bg-white px-4 py-7 sm:px-6 md:px-8">
            <div className="grid grid-cols-2 gap-y-7 lg:grid-cols-4 lg:gap-y-0">
              {HOME_PLATFORM_STATS.map((stat, index) => (
                <ProofStat
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  detail={"detail" in stat ? stat.detail : undefined}
                  className={`px-3 first:pl-0 lg:px-6 lg:first:pl-0 ${
                    index === 0
                      ? ""
                      : index === 2
                      ? "lg:border-l lg:border-[var(--color-border)]"
                      : "border-l border-[var(--color-border)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
