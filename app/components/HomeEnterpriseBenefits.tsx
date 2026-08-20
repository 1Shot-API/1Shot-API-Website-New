import { HOME_BENEFITS, HOME_BENEFITS_EYEBROW } from "../lib/markdown/home-page-content";
import type { IconName } from "../lib/icon-map";
import {
  AccentHeading,
  ProductIcon,
  ProductPanel,
  SectionEyebrow,
} from "./home/HomePrimitives";

const BENEFIT_ICONS: IconName[] = [
  "payments",
  "fingerprint",
  "lock_open",
  "local_gas_station",
  "credit_card",
  "palette",
];

function BenefitCard({
  title,
  body,
  icon,
  tone,
}: {
  title: string;
  body: string;
  icon: IconName;
  tone: "a" | "b" | "c";
}) {
  return (
    <ProductPanel className={`product-panel--tone-${tone} flex h-full min-h-[164px] flex-col items-start gap-0 border-0`}>
      <ProductIcon name={icon} className="mb-3" />
      <div className="min-w-0">
        <h3 className="mb-1 font-headline text-base font-semibold text-[var(--color-text-primary)] sm:mb-1.5">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-text-body)]">{body}</p>
      </div>
    </ProductPanel>
  );
}

const BENEFIT_TONES = ["a", "b", "c", "b", "a", "c"] as const;

export function HomeEnterpriseBenefits() {
  return (
    <section className="home-section home-benefits-section relative overflow-hidden border-b border-[var(--color-border)]">
      <div aria-hidden className="home-benefits-section__background" />
      <div className="home-container relative z-10">
        <div className="mb-7 max-w-2xl md:mb-8">
          <SectionEyebrow>{HOME_BENEFITS_EYEBROW}</SectionEyebrow>
          <AccentHeading before="Built for " accent="stablecoin payments" />
        </div>

        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_BENEFITS.map((benefit, index) => (
            <BenefitCard
              key={benefit.title}
              title={benefit.title}
              body={benefit.body}
              icon={BENEFIT_ICONS[index]}
              tone={BENEFIT_TONES[index]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
