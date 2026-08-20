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
}: {
  title: string;
  body: string;
  icon: IconName;
}) {
  return (
    <ProductPanel className="grid h-full min-h-[168px] grid-cols-[2.5rem_minmax(0,1fr)] content-start gap-x-3 gap-y-2 bg-[var(--color-surface)]">
      <ProductIcon name={icon} className="col-start-1 row-start-1 self-center" />
      <h3 className="col-start-2 row-start-1 min-w-0 self-center font-headline text-base font-semibold text-[var(--color-text-primary)]">
        {title}
      </h3>
      <p className="col-start-2 row-start-2 min-w-0 text-sm leading-relaxed text-[var(--color-text-body)]">
        {body}
      </p>
    </ProductPanel>
  );
}

export function HomeEnterpriseBenefits() {
  return (
    <section className="home-section home-benefits-section border-b border-[var(--color-border)]">
      <div className="home-container">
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
