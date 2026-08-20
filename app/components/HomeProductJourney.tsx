import {
  HOME_EVIDENCE_ARC,
  HOME_EVIDENCE_CIRCLE,
  HOME_JOURNEY_EYEBROW,
  HOME_JOURNEY_HEADING_ACCENT,
  HOME_JOURNEY_HEADING_BEFORE,
  HOME_JOURNEY_INTRO,
  HOME_JOURNEY_STEPS,
  HOME_ONRAMP_BADGE,
  HOME_ONRAMP_BODY,
  HOME_ONRAMP_TITLE,
} from "../lib/markdown/home-page-content";
import type { IconName } from "../lib/icon-map";
import { Icon } from "./Icon";
import {
  AccentHeading,
  OnRampPartnerMarks,
  SectionEyebrow,
} from "./home/HomePrimitives";

const STEP_ICONS: IconName[] = [
  "person_add",
  "input",
  "swap_horiz",
  "output",
];

export function HomeProductJourney() {
  return (
    <section className="home-section border-b border-[var(--color-border)] bg-[var(--color-surface-brand)]">
      <div className="home-container">
        <div className="mb-8 max-w-2xl md:mb-10">
          <SectionEyebrow>{HOME_JOURNEY_EYEBROW}</SectionEyebrow>
          <AccentHeading
            before={HOME_JOURNEY_HEADING_BEFORE}
            accent={HOME_JOURNEY_HEADING_ACCENT}
            className="mb-3"
          />
          <p className="text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg">
            {HOME_JOURNEY_INTRO}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[#f1f6f7] p-6 sm:p-8">
          <div
            aria-hidden
            className="technical-dot-field absolute right-0 top-0 h-1/2 w-2/5"
          />
          <ol className="relative z-10 grid gap-0 md:grid-cols-4 md:gap-6">
            <div
              aria-hidden
              className="absolute bottom-8 left-5 top-8 w-0.5 bg-[var(--style2-teal-light)] md:bottom-auto md:left-0 md:right-0 md:top-6 md:h-0.5 md:w-auto"
            />
            {HOME_JOURNEY_STEPS.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0 md:flex-col md:gap-3 md:pb-0 md:text-center">
                <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-4 border-[#f1f6f7] bg-[var(--color-action)] text-sm font-semibold text-white md:mx-auto">
                  <span className="sr-only">Step {index + 1}</span>
                  <Icon name={STEP_ICONS[index]} className="text-[18px]" />
                </div>
                <div className="min-w-0 pt-0.5 md:pt-0">
                  <h3 className="mb-1 font-headline text-lg font-semibold text-[var(--color-text-primary)]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-body)]">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative z-10 mt-8">
            <p className="coming-soon-badge mb-2">{HOME_ONRAMP_BADGE}</p>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-text-body)]">
              <span className="font-headline font-semibold text-[var(--color-text-primary)]">
                {HOME_ONRAMP_TITLE}:
              </span>{" "}
              {HOME_ONRAMP_BODY}
            </p>
            <OnRampPartnerMarks
              circleLabel={HOME_EVIDENCE_CIRCLE}
              arcLabel={HOME_EVIDENCE_ARC}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
