import { HOME_USE_CASES, HOME_USE_CASES_EYEBROW } from "../lib/markdown/home-page-content";
import type { IconName } from "../lib/icon-map";
import { HomeAnalyticsLink } from "./HomeAnalyticsLink";
import { Icon } from "./Icon";
import {
  AccentHeading,
  ProductIcon,
  SectionEyebrow,
} from "./home/HomePrimitives";

const USE_CASE_ICONS: IconName[] = [
  "credit_card",
  "payments",
  "dashboard",
  "hub",
];

export function HomeUseCases() {
  return (
    <section className="home-section home-use-cases-section relative overflow-hidden border-b border-[var(--color-border)]">
      <div aria-hidden className="home-use-cases-section__background" />
      <div className="home-container relative z-10">
        <div className="mb-5 max-w-2xl md:mb-6">
          <SectionEyebrow>{HOME_USE_CASES_EYEBROW}</SectionEyebrow>
          <AccentHeading
            before="Embedded wallets for products that "
            accent="move money"
          />
        </div>

        <div className="grid auto-rows-fr gap-4 md:grid-cols-2">
          {HOME_USE_CASES.map((useCase, index) => (
            <HomeAnalyticsLink
              key={useCase.title}
              href={useCase.href}
              eventLabel={`use_case_${useCase.title.toLowerCase().replaceAll(" ", "_")}`}
              aria-label={`${useCase.title}: ${useCase.body}`}
              className="group flex h-full min-h-[220px] flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-brand)] p-6 transition-colors hover:bg-[var(--color-surface-brand-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              <div className="flex items-start justify-between gap-4">
                <ProductIcon name={USE_CASE_ICONS[index]} />
                <Icon
                  name="arrow_forward"
                  className="shrink-0 text-[18px] text-[var(--color-link)] transition-transform group-hover:translate-x-0.5"
                />
              </div>
              <div className="mt-4">
                <h3 className="mb-1 font-headline text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
                  {useCase.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-body)]">
                {useCase.body}
              </p>
              <div className="mt-auto pt-6 text-center">
                <p className="font-mono text-base font-semibold leading-relaxed text-slate-700">
                  {useCase.flow}
                </p>
              </div>
            </HomeAnalyticsLink>
          ))}
        </div>
      </div>
    </section>
  );
}
