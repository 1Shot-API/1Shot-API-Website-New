import {
  HOME_USE_CASES,
  HOME_USE_CASES_EYEBROW,
  HOME_USE_CASES_HEADING_ACCENT,
  HOME_USE_CASES_HEADING_BEFORE,
} from "../lib/markdown/home-page-content";

import { AccentHeading, SectionEyebrow } from "./home/HomePrimitives";
import { HomeAnalyticsLink } from "./HomeAnalyticsLink";
import { Icon } from "./Icon";

export function HomeUseCases() {
  return (
    <section className="home-section home-use-cases-section border-b border-[var(--color-border)]">
      <div className="home-container relative z-10">
        <div className="mb-5 max-w-2xl md:mb-6">
          <SectionEyebrow>{HOME_USE_CASES_EYEBROW}</SectionEyebrow>
          <AccentHeading
            before={HOME_USE_CASES_HEADING_BEFORE}
            accent={HOME_USE_CASES_HEADING_ACCENT}
            after="."
            lineBreakBeforeAccent
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-stretch">
          <div className="flex min-h-0 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-brand)] p-10 sm:p-12 lg:h-full lg:p-14">
            <img
              src="/images/artwork/1shot-penrose-triangle-card-art.png"
              alt=""
              aria-hidden
              width={2048}
              height={1778}
              loading="lazy"
              decoding="async"
              className="h-auto max-h-full w-full max-w-sm object-contain"
            />
          </div>

          <div className="grid gap-4 lg:h-full lg:auto-rows-fr">
            {HOME_USE_CASES.map((useCase) => (
              <HomeAnalyticsLink
                key={useCase.title}
                href={useCase.href}
                eventLabel={`use_case_${useCase.title.toLowerCase().replaceAll(" ", "_")}`}
                aria-label={`${useCase.title}: ${useCase.body}`}
                className="home-use-case-card group flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:bg-[var(--color-surface-neutral)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              >
                <div className="flex min-h-0 flex-1 items-start gap-4">
                  <div className="home-use-case-card__content min-w-0 flex-1">
                    <h3 className="font-headline text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
                      {useCase.title}
                    </h3>
                    <p className="home-use-case-card__description mt-1 text-sm leading-relaxed text-[var(--color-text-body)]">
                      {useCase.body}
                    </p>
                  </div>
                  <Icon
                    name="arrow_forward"
                    className="mt-0.5 shrink-0 text-[18px] text-[var(--color-link)] transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </HomeAnalyticsLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
