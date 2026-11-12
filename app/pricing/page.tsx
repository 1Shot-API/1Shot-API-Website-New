import type { Metadata } from "next";
import Link from "next/link";

import { FinalCtaShell } from "../components/FinalCtaShell";
import { Footer } from "../components/Footer";
import { AccentHeading } from "../components/home/HomePrimitives";
import { Icon } from "../components/Icon";
import { JsonLd } from "../components/JsonLd";
import { Nav } from "../components/Nav";
import { PlansPurchaseLegalNotice } from "../components/PlansPurchaseLegalNotice";
import { PlatformPricingTiers } from "../components/PlatformPricingTiers";
import { LEGAL_ROUTES } from "../lib/legal";
import { pageMetaDescription } from "../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../lib/site";
import { DEVPLATFORM_PRICING_TIERS } from "../solutions/devplatform/devplatform-page-content";

import {
  PRICING_CTA_ACCENT,
  PRICING_CTA_BEFORE,
  PRICING_CTA_SUBCOPY,
  PRICING_DESCRIPTION,
  PRICING_FAQ,
  PRICING_HERO_HEADING,
  PRICING_HERO_SUBCOPY,
  PRICING_PATH,
  PRICING_PLATFORM_HEADING,
  PRICING_PLATFORM_SUBCOPY,
  PRICING_RELAYER_BANDS,
  PRICING_RELAYER_BODY,
  PRICING_RELAYER_EXAMPLE,
  PRICING_RELAYER_HEADING,
  PRICING_TITLE,
  PRICING_WALLET_BULLETS,
  PRICING_WALLET_HEADING,
  PRICING_WALLET_PRICE,
  PRICING_WALLET_PRICE_NOTE,
  PRICING_WALLET_RELAYER_NOTE,
} from "./pricing-page-content";

const META_DESCRIPTION = pageMetaDescription(PRICING_DESCRIPTION);

const linkClassName =
  "text-[#239aaa] hover:underline decoration-cyan-500/30 transition-all";

export const metadata: Metadata = {
  title: { absolute: PRICING_TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: PRICING_PATH },
  openGraph: {
    title: PRICING_TITLE,
    description: META_DESCRIPTION,
    url: absoluteUrl(PRICING_PATH),
    type: "website",
    images: [
      {
        url: absoluteUrl(SOCIAL_LINK_PREVIEW),
        width: SOCIAL_LINK_PREVIEW_WIDTH,
        height: SOCIAL_LINK_PREVIEW_HEIGHT,
        alt: PRICING_TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: PRICING_TITLE,
    description: META_DESCRIPTION,
    images: [{ url: absoluteUrl(SOCIAL_LINK_PREVIEW), alt: PRICING_TITLE }],
  },
};

const BREADCRUMB_JSONLD = {
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Pricing",
      item: absoluteUrl(PRICING_PATH),
    },
  ],
};

const FAQ_JSONLD = {
  "@type": "FAQPage",
  mainEntity: PRICING_FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const PAGE_JSONLD = {
  "@type": "WebPage",
  name: PRICING_TITLE,
  description: META_DESCRIPTION,
  url: absoluteUrl(PRICING_PATH),
  isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[PAGE_JSONLD, BREADCRUMB_JSONLD, FAQ_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <WalletSection />
        <RelayerSection />
        <PlatformSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

function HeroSection() {
  return (
    <section className="px-5 sm:px-8 pt-12 pb-4 md:pt-20 md:pb-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Pricing
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 mb-5 leading-tight">
            {PRICING_HERO_HEADING}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {PRICING_HERO_SUBCOPY}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a href="#wallet" className={linkClassName}>
              Wallet
            </a>
            <a href="#relayer" className={linkClassName}>
              Relayer
            </a>
            <a href="#platform" className={linkClassName}>
              Developer platform
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WalletSection() {
  return (
    <section
      id="wallet"
      className="scroll-mt-24 pt-0 pb-16 md:pb-24 px-5 sm:px-8 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-8">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900">
            {PRICING_WALLET_HEADING}
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-stretch">
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-xl shadow-cyan-100/60 ring-1 ring-[#239aaa]/20">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-50 text-[#1d7f8d] text-xs font-bold uppercase tracking-wider mb-4">
              {PRICING_WALLET_HEADING}
            </div>
            <div className="font-headline text-5xl font-semibold text-slate-900 mb-2">
              {PRICING_WALLET_PRICE}
            </div>
            <p className="text-slate-600">{PRICING_WALLET_PRICE_NOTE}</p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-slate-50/60 p-6">
            <ul className="space-y-3">
              {PRICING_WALLET_BULLETS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-slate-700">
                  <Icon
                    name="check"
                    className="text-[18px] text-[#239aaa] mt-0.5 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-base text-slate-600 leading-relaxed">
          {PRICING_WALLET_RELAYER_NOTE}{" "}
          <Link href="/solutions/1shot-wallet" className={linkClassName}>
            Explore the wallet
          </Link>
          .{" "}
          <Link href="/blog/best-embedded-wallets" className={linkClassName}>
            Compare embedded wallet pricing
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function RelayerSection() {
  return (
    <section
      id="relayer"
      className="scroll-mt-24 py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            {PRICING_RELAYER_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            {PRICING_RELAYER_BODY}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {PRICING_RELAYER_BANDS.map((band) => (
            <div
              key={band.label}
              className="rounded-2xl border border-[var(--color-border)] bg-white p-6"
            >
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-50 text-[#1d7f8d] text-xs font-bold uppercase tracking-wider mb-4">
                {band.label}
              </div>
              <div className="font-headline text-3xl font-semibold text-slate-900 mb-2">
                {band.price}
              </div>
              <p className="text-slate-600">{band.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-base text-slate-700 leading-relaxed">
          {PRICING_RELAYER_EXAMPLE}
        </p>

        <p className="mt-4 text-sm text-slate-500 leading-relaxed">
          Relayer use is subject to the{" "}
          <Link
            href={LEGAL_ROUTES.publicInfrastructureTerms.path}
            className={linkClassName}
          >
            Public Infrastructure Terms
          </Link>
          .{" "}
          <Link href="/solutions/gas-relayer" className={linkClassName}>
            See the relayer
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function PlatformSection() {
  return (
    <section
      id="platform"
      className="scroll-mt-24 py-16 md:py-24 px-5 sm:px-8 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            {PRICING_PLATFORM_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {PRICING_PLATFORM_SUBCOPY}{" "}
            <Link href="/solutions/devplatform" className={linkClassName}>
              See the developer platform
            </Link>
            .
          </p>
        </div>

        <PlatformPricingTiers
          tiers={DEVPLATFORM_PRICING_TIERS}
          showLegalNotice={false}
        />
        <div className="mt-6">
          <PlansPurchaseLegalNotice />
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section
      id="faq"
      className="py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-t border-slate-100"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 md:mb-12">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            FAQ
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900">
            Pricing questions
          </h2>
        </div>
        <dl className="space-y-6">
          {PRICING_FAQ.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <dt className="font-headline text-base md:text-lg font-semibold text-slate-900 mb-3">
                {item.question}
              </dt>
              <dd className="text-slate-600 text-sm md:text-base leading-relaxed">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <FinalCtaShell
      heading={
        <AccentHeading
          before={PRICING_CTA_BEFORE}
          accent={PRICING_CTA_ACCENT}
          className="mb-4"
        />
      }
      subcopy={PRICING_CTA_SUBCOPY}
      actions={
        <>
          <Link
            href="/solutions/1shot-wallet"
            className="btn-primary inline-flex w-full items-center justify-center gap-2 sm:w-auto"
          >
            Explore the wallet
            <Icon name="arrow_forward" className="text-base" />
          </Link>
          <a
            href="https://app.1shotapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex w-full items-center justify-center gap-2 sm:w-auto"
          >
            Open the dashboard
            <Icon name="arrow_outward" className="text-base" />
          </a>
        </>
      }
      footer={
        <Link
          href="/docs/quickstarts/gas-sponsorship-eip7710"
          className="text-sm font-semibold text-[#239aaa] hover:underline decoration-cyan-500/30"
        >
          Read the relayer docs
        </Link>
      }
    />
  );
}
