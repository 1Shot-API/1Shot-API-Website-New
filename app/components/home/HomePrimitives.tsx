import Link from "next/link";
import type { ComponentProps, ElementType, ReactNode } from "react";
import { getStyle2Sources } from "../../lib/style2";
import type { IconName } from "../../lib/icon-map";
import { Icon } from "../Icon";

function joinClasses(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export function Style2Field({
  variant,
  className,
  children,
}: {
  variant: "hero" | "cta" | "art-panel";
  className?: string;
  children?: ReactNode;
}) {
  const sources = getStyle2Sources();

  return (
    <div
      className={joinClasses("style2-field", `style2-field--${variant}`, className)}
    >
      <picture aria-hidden className="style2-field__media">
        {sources.avif ? (
          <source type="image/avif" srcSet={sources.avif} />
        ) : null}
        {sources.webp ? (
          <source type="image/webp" srcSet={sources.webp} />
        ) : null}
        <img
          src={sources.png}
          alt=""
          width={1536}
          height={1024}
          decoding="async"
          fetchPriority={variant === "hero" ? "high" : "low"}
          draggable={false}
          className="style2-field__img"
        />
      </picture>
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function AccentHeading({
  as: Tag = "h2",
  before,
  accent,
  after,
  lineBreakBeforeAccent = false,
  className,
}: {
  as?: ElementType;
  before?: string;
  accent: string;
  after?: string;
  lineBreakBeforeAccent?: boolean;
  className?: string;
}) {
  return (
    <Tag className={joinClasses("home-heading", className)}>
      {before}
      {lineBreakBeforeAccent ? <br /> : null}
      {!lineBreakBeforeAccent && before ? " " : null}
      <span className="heading-accent">{accent}</span>
      {after}
    </Tag>
  );
}

export function SectionEyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={joinClasses("section-eyebrow", className)}>{children}</p>;
}

export function SectionPulseDivider() {
  return (
    <div className="section-pulse-divider" aria-hidden>
      <div className="section-pulse-divider__rail section-pulse-divider__rail--left" />
      <svg
        className="section-pulse-divider__mark"
        viewBox="0 0 144 144"
      >
        <circle
          cx="73.5"
          cy="72"
          r="46.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
        />
        <circle cx="72" cy="72" r="21.6" fill="currentColor" />
      </svg>
      <div className="section-pulse-divider__rail section-pulse-divider__rail--right" />
    </div>
  );
}

export function ProductPanel({
  children,
  className,
  as: Tag = "article",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={joinClasses("product-panel", className)}>{children}</Tag>;
}

export function ProductIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <span className={joinClasses("product-icon", className)}>
      <Icon name={name} className="text-xl" />
    </span>
  );
}

export function InlineArrowLink({
  children,
  className,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link {...props} className={joinClasses("inline-arrow-link group", className)}>
      <span>{children}</span>
      <Icon
        name="arrow_forward"
        className="text-base transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function EvidenceLine({
  markSrc,
  markAlt,
  children,
}: {
  markSrc: string;
  markAlt: string;
  children: ReactNode;
}) {
  return (
    <div className="evidence-line">
      <img
        src={markSrc}
        alt={markAlt}
        height={24}
        className="h-6 w-auto max-h-6 object-contain object-left"
      />
      <span>{children}</span>
    </div>
  );
}

export function OnRampPartnerMarks({
  circleLabel,
  arcLabel,
}: {
  circleLabel: string;
  arcLabel: string;
}) {
  return (
    <div
      className="onramp-partner-marks"
      aria-label={`${circleLabel}. USDC. ${arcLabel}.`}
    >
      <div className="onramp-partner-marks__item">
        <img
          src="/images/logos/platforms/circle-logo-stacked.svg"
          alt="Circle"
          className="onramp-partner-marks__mark onramp-partner-marks__mark--circle"
        />
      </div>
      <span aria-hidden className="onramp-partner-marks__plus">
        +
      </span>
      <div className="onramp-partner-marks__item">
        <img
          src="/images/logos/platforms/USDC Lockup.svg"
          alt="USDC"
          className="onramp-partner-marks__mark onramp-partner-marks__mark--usdc"
        />
      </div>
      <span aria-hidden className="onramp-partner-marks__plus">
        +
      </span>
      <div className="onramp-partner-marks__item">
        <img
          src="/images/logos/platforms/Arc_Logo_Black.svg"
          alt="Arc"
          className="onramp-partner-marks__mark onramp-partner-marks__mark--arc"
        />
      </div>
    </div>
  );
}
