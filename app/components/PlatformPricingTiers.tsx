import { Icon } from "./Icon";
import { PlansPurchaseLegalNotice } from "./PlansPurchaseLegalNotice";

export type PlatformPricingTier = {
  name: string;
  price: string;
  priceSuffix?: string;
  tagline: string;
  quota: string;
  cta: string;
  href: string;
  external?: boolean;
  highlighted?: boolean;
};

export function PlatformPricingTiers({
  tiers,
  showLegalNotice = true,
}: {
  tiers: readonly PlatformPricingTier[];
  showLegalNotice?: boolean;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {tiers.map((t) => (
        <div
          key={t.name}
          className={`relative flex flex-col rounded-2xl border p-6 transition-colors ${
            t.highlighted
              ? "border-[var(--color-border)] bg-white shadow-xl shadow-cyan-100/60 ring-1 ring-[#239aaa]/20"
              : "border-[var(--color-border)] bg-slate-50/60 hover:border-[var(--color-border-strong)] hover:bg-white"
          }`}
        >
          {t.highlighted ? (
            <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#239aaa] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
              Most popular
            </span>
          ) : null}

          <div className="mb-4">
            <div className="font-headline text-lg font-semibold text-slate-900">
              {t.name}
            </div>
            <p className="text-sm text-slate-600 mt-1 leading-snug">
              {t.tagline}
            </p>
          </div>

          <div className="flex items-baseline gap-1 mb-5">
            <span className="font-headline text-4xl font-semibold text-slate-900">
              {t.price}
            </span>
            {t.priceSuffix ? (
              <span className="text-slate-500 text-sm font-semibold">
                {t.priceSuffix}
              </span>
            ) : null}
          </div>

          <div className="flex items-start gap-2 text-sm text-slate-700 mb-6">
            <Icon
              name="bolt"
              className="text-[16px] text-[#239aaa] mt-0.5 shrink-0"
            />
            <span className="leading-snug">{t.quota}</span>
          </div>

          {showLegalNotice ? (
            <div className="mt-auto mb-4">
              <PlansPurchaseLegalNotice />
            </div>
          ) : null}

          <a
            href={t.href}
            target={t.external ? "_blank" : undefined}
            rel={t.external ? "noopener noreferrer" : undefined}
            className={`mt-auto inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              t.highlighted
                ? "bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {t.cta}
            <Icon
              name={t.external ? "arrow_outward" : "mail"}
              className="text-base"
            />
          </a>
        </div>
      ))}
    </div>
  );
}
