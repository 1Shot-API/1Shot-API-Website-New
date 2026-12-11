import type { Metadata } from "next";
import Link from "next/link";

import { FinalCtaShell } from "../../components/FinalCtaShell";
import { Footer } from "../../components/Footer";
import {
  PermissionsCard,
  NetworkFeeCard,
} from "../../components/HeroCards";
import { AccentHeading } from "../../components/home/HomePrimitives";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { PlansPurchaseLegalNotice } from "../../components/PlansPurchaseLegalNotice";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import { InstallCommand } from "../1shot-wallet/InstallCommand";

import {
  GAS_RELAYER_COMPAT_HEADING,
  GAS_RELAYER_COMPAT_BODY,
  GAS_RELAYER_COMPAT_WALLETS,
  GAS_RELAYER_DESCRIPTION,
  GAS_RELAYER_FLOW_BODY,
  GAS_RELAYER_FLOW_BULLETS,
  GAS_RELAYER_FLOW_HEADING,
  GAS_RELAYER_HERO_SUBCOPY,
  GAS_RELAYER_PILLARS_HEADING,
  GAS_RELAYER_PILLARS_SUBCOPY,
  GAS_RELAYER_PRICING_BODY,
  GAS_RELAYER_PRICING_HEADING,
  GAS_RELAYER_STABLECOIN_BODY,
  GAS_RELAYER_STABLECOIN_BULLETS,
  GAS_RELAYER_STABLECOIN_HEADING,
  GAS_RELAYER_SOLANA_BODY,
  GAS_RELAYER_SOLANA_BULLETS,
  GAS_RELAYER_SOLANA_HEADING,
  GAS_RELAYER_SOLANA_LINK,
  GAS_RELAYER_TITLE,
  RELAYER_FAQ,
  RELAYER_PILLARS,
  RELAYER_READING,
  type RelayerFaqItem,
} from "./gas-relayer-page-content";


const PATH = "/solutions/gas-relayer";
const TITLE = GAS_RELAYER_TITLE;
const DESCRIPTION = GAS_RELAYER_DESCRIPTION;
const META_DESCRIPTION = pageMetaDescription(DESCRIPTION);
const RELAYER_OG_IMAGE = "/images/preview/1Shot Relayer Link Preview.png";
const RELAYER_OG_IMAGE_WIDTH = 1280;
const RELAYER_OG_IMAGE_HEIGHT = 720;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: META_DESCRIPTION,
  keywords: [
    "permissionless gas abstraction",
    "gas abstraction relayer",
    "EIP-7702 relayer",
    "EIP-7710",
    "EIP-7715 permissions",
    "smart account gas sponsorship",
    "sponsored transactions",
    "stablecoin gas payments",
    "Solana gas sponsorship",
    "pay Solana fees in USDC",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: META_DESCRIPTION,
    url: absoluteUrl(PATH),
    type: "website",
    images: [
      {
        url: absoluteUrl(encodeURI(RELAYER_OG_IMAGE)),
        width: RELAYER_OG_IMAGE_WIDTH,
        height: RELAYER_OG_IMAGE_HEIGHT,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: TITLE,
    description: META_DESCRIPTION,
    images: [
      {
        url: absoluteUrl(encodeURI(RELAYER_OG_IMAGE)),
        alt: TITLE,
      },
    ],
  },
};

const SERVICE_JSONLD = {
  "@type": "Service",
  name: "1Shot Permissionless Gas Abstraction Relayer",
  serviceType: "Permissionless gas abstraction transaction relayer",
  description: META_DESCRIPTION,
  url: absoluteUrl(PATH),
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  areaServed: "Global",
  category: "Web3 Infrastructure",
};

const FAQ_JSONLD = {
  "@type": "FAQPage",
  mainEntity: RELAYER_FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const BREADCRUMB_JSONLD = {
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Solutions",
      item: `${SITE_URL}/#solutions`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Permissionless Gas Abstraction Relayer",
      item: absoluteUrl(PATH),
    },
  ],
};

export default function GasRelayerPage() {
  return (
    <>
      <JsonLd data={[SERVICE_JSONLD, BREADCRUMB_JSONLD, FAQ_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <PillarsSection />
        <VisualSection />
        <SolanaSection />
        <CrossNetworkStablecoinSection />
        <PricingSection />
        <CompatibilitySection />
        <ReadingSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------ Hero ------------------------------ */

function HeroSection() {
  return (
    <section className="relative w-full min-w-0 max-w-full overflow-x-clip py-16 md:py-24 px-5 sm:px-8 bg-slate-50">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #94a3b8 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 right-1/4 w-[32rem] max-w-[100vw] h-[32rem] bg-cyan-100/40 blur-[140px] rounded-full -mt-48 pointer-events-none"
      />

      <div className="relative z-10 w-full min-w-0 max-w-6xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,460px)] lg:items-start">
          <div className="min-w-0 w-full max-w-full">
            <h1 className="font-headline w-full min-w-0 text-[34px] sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-900 mb-5 leading-[1.08] max-w-4xl">
              <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
                Permissionless
              </span>
              <br />
              gas <span className="whitespace-nowrap">abstraction</span>.
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed mb-8 max-w-3xl min-w-0 [overflow-wrap:anywhere]">
              {GAS_RELAYER_HERO_SUBCOPY}
            </p>
            <div className="mb-10 flex flex-wrap gap-3">
              <Link
                href="/docs/quickstarts/gas-sponsorship-eip7710"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-6 py-3 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                View documentation
                <Icon name="open_in_new" className="text-base" />
              </Link>
              <Link
                href={GAS_RELAYER_SOLANA_LINK.href}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-6 py-3 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                Solana sponsorship
                <Icon name="open_in_new" className="text-base" />
              </Link>
            </div>
            <div className="flex w-full min-w-0 max-w-full">
              <InstallCommand
                variant="light"
                command="npx skills add 1Shot-API/skills/public-relayer"
              />
            </div>
          </div>
          <HeroRelayerFlowCard />
        </div>
      </div>
    </section>
  );
}

function HeroRelayerFlowCard() {
  return (
    <section className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-cyan-50/50 p-4 sm:p-6">
      <div className="space-y-3">
        <div className="min-w-0 rounded-xl border border-[var(--color-border)] bg-white p-3.5">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              1
            </span>
            <p className="min-w-0 text-xs sm:text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
              Authorize smart-account upgrade if needed
            </p>
          </div>
          <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(120px,0.9fr)_auto_minmax(0,1.4fr)] sm:items-center">
            <div className="min-w-[120px] whitespace-nowrap rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-xs sm:text-sm font-semibold text-slate-900">
              EVM Account
            </div>
            <div className="flex flex-col items-center gap-1 text-slate-500">
              <Icon name="autorenew" className="text-[18px]" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Local
              </span>
            </div>
            <div className="w-full rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2 text-center text-xs sm:text-sm text-slate-800">
              Authorize & Delegate
            </div>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-[var(--color-border)] bg-white p-3.5">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              2
            </span>
            <p className="min-w-0 text-xs sm:text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
              Get fee data for gas sponsorship
            </p>
          </div>
          <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,0.72fr)_auto_minmax(0,1.7fr)] sm:items-center">
            <div className="space-y-2 w-full">
              <div className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-xs sm:text-sm font-semibold text-slate-900">
                Agent
              </div>
            </div>
            <div className="flex justify-center">
              <Icon
                name="arrow_forward"
                className="text-[18px] text-slate-500"
              />
            </div>
            <div className="w-full min-w-0 rounded-lg border-2 border-[#239aaa] bg-cyan-50 px-3 py-2 text-center text-xs sm:text-sm font-bold text-[#1d7f8d] [overflow-wrap:anywhere]">
              relayer_getFeeData
            </div>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-[var(--color-border)] bg-white p-3.5">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              3
            </span>
            <p className="min-w-0 text-xs sm:text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
              Submit to the public relayer
            </p>
          </div>
          <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,0.72fr)_auto_minmax(0,1.7fr)] sm:items-center">
            <div className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-xs sm:text-sm font-semibold text-slate-900">
              Agent
            </div>
            <div className="flex justify-center">
              <Icon
                name="arrow_forward"
                className="text-[18px] text-slate-500"
              />
            </div>
            <div className="w-full min-w-0 rounded-lg border-2 border-[#239aaa] bg-cyan-50 px-3 py-2 text-center text-xs sm:text-sm font-bold text-[#1d7f8d] [overflow-wrap:anywhere]">
              relayer_send7710Transaction
            </div>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-[var(--color-border)] bg-white p-3.5">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              4
            </span>
            <p className="min-w-0 text-xs sm:text-sm font-semibold text-slate-900 [overflow-wrap:anywhere]">
              Poll relayer status
            </p>
          </div>
          <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,0.72fr)_auto_minmax(0,1.7fr)] sm:items-center">
            <div className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-xs sm:text-sm font-semibold text-slate-900">
              Agent
            </div>
            <div className="flex justify-center">
              <Icon name="sync" className="text-[18px] text-slate-500" />
            </div>
            <div className="w-full min-w-0 rounded-lg border-2 border-[#239aaa] bg-cyan-50 px-3 py-2 text-center text-xs sm:text-sm font-bold text-[#1d7f8d] [overflow-wrap:anywhere]">
              relayer_getStatus
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Pillars ----------------------------- */

const PILLAR_GRADIENT_CLASS: Record<
  (typeof RELAYER_PILLARS)[number]["id"],
  string
> = {
  "no-sdk": "use-case-hero-gradient",
  "upgrade-transact": "use-case-automate-gradient",
  sponsor: "use-case-identity-gradient",
  "non-custodial": "use-case-hero-gradient",
};

function PillarVisual({
  id,
}: {
  id: (typeof RELAYER_PILLARS)[number]["id"];
}) {
  switch (id) {
    case "no-sdk":
      return (
        <div className="relative mx-auto w-full max-w-[300px]">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="flex items-center gap-1.5 border-b border-slate-100 px-3.5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="ml-2 text-[10px] font-medium text-slate-400">
                relayer.json
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[11px] leading-5 sm:text-[12px]">
              <code>
                <span className="text-slate-400">POST </span>
                <span className="text-[#0c6bb8]">
                  relayer.1shotapi.com/relayers
                </span>
                {"\n"}
                <span className="text-[#c2410c]">{"{"}</span>
                {"\n"}
                <span className="text-slate-800">{'  "method": '}</span>
                <span className="text-[#b45309]">
                  &quot;relayer_getFeeData&quot;
                </span>
                <span className="text-slate-800">,</span>
                {"\n"}
                <span className="text-slate-800">{'  "params": '}</span>
                <span className="text-[#b45309]">[]</span>
                {"\n"}
                <span className="text-[#c2410c]">{"}"}</span>
              </code>
            </pre>
          </div>
        </div>
      );

    case "upgrade-transact":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 text-[11px] font-medium text-slate-500">
              One signature, one atomic call
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-center text-[11px] font-semibold text-slate-800">
                EOA
              </div>
              <span className="text-[#239aaa] text-xs font-bold">→</span>
              <div className="rounded-xl border-2 border-[#239aaa] bg-[#e8f6f8] px-2.5 py-2 text-center text-[10px] font-bold leading-tight text-[#1d7f8d]">
                7702 + transaction
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-center text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
              Confirmed onchain
            </div>
          </div>
        </div>
      );

    case "sponsor":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 text-[11px] font-medium text-slate-500">
              Gas sponsorship policy
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-[#e8f6f8] px-3 py-2.5 ring-1 ring-[#239aaa]/25">
                <span className="text-sm font-semibold text-slate-900">
                  7702 upgrade
                </span>
                <span className="text-[11px] font-semibold text-emerald-600">
                  Sponsored
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <span className="text-sm font-semibold text-slate-900">
                  Token transfer
                </span>
                <span className="text-[11px] font-semibold text-emerald-600">
                  Sponsored
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <img
                    alt="USDC logo"
                    src="/images/logos/tokens/CircleUSDC.svg"
                    className="h-5 w-5 shrink-0"
                  />
                  <span className="text-sm font-semibold text-slate-900">
                    DeFi swap
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#239aaa]">
                  Pay in USDC
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case "non-custodial":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-500">
                EIP-7710 delegation
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#239aaa]">
                Scoped
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <span className="text-[11px] text-slate-500">Amount</span>
                <span className="text-sm font-semibold text-slate-900">
                  100 USDC max
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <span className="text-[11px] text-slate-500">Expiry</span>
                <span className="text-sm font-semibold text-slate-900">
                  7 days
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#e8f6f8] px-3 py-2.5 ring-1 ring-[#239aaa]/25">
                <span className="text-[11px] text-slate-500">Outcome</span>
                <span className="text-sm font-semibold text-slate-900">
                  Success only
                </span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

function PillarsSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            {GAS_RELAYER_PILLARS_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {GAS_RELAYER_PILLARS_SUBCOPY}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
          {RELAYER_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className={`flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] px-6 pt-7 pb-0 sm:min-h-[360px] sm:px-8 sm:pt-8 ${PILLAR_GRADIENT_CLASS[pillar.id]}`}
            >
              <h3 className="font-headline text-xl font-semibold text-slate-900 mb-2">
                {pillar.title}
              </h3>
              <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed max-w-md">
                {pillar.body}
              </p>
              <div
                className="relative mt-auto flex flex-1 items-end justify-center pt-8 pb-0"
                aria-hidden
              >
                <div className="w-full translate-y-3 sm:translate-y-4">
                  <PillarVisual id={pillar.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Visual / Flow --------------------------- */

function VisualSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-5 leading-tight">
            {GAS_RELAYER_FLOW_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            {GAS_RELAYER_FLOW_BODY}
          </p>
          <ul className="space-y-3 list-disc pl-5 marker:text-[#239aaa]">
            {GAS_RELAYER_FLOW_BULLETS.map((t) => (
              <li
                key={t}
                className="text-slate-700 text-sm md:text-base leading-relaxed pl-1"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 lg:order-2 flex items-center justify-center">
          <PermissionsCard />
        </div>
      </div>
    </section>
  );
}

function SolanaFeeCard() {
  return (
    <div
      className="relative w-full max-w-[440px] rounded-[2rem] border border-[var(--color-border)] bg-white p-7 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)]"
      aria-hidden
    >
      <div className="mb-6 flex items-center gap-3">
        <img
          alt=""
          src="/images/logos/networks/solana-logo.svg"
          width={32}
          height={32}
          loading="lazy"
          decoding="async"
          className="h-8 w-8 shrink-0"
        />
        <h3 className="font-headline text-lg font-semibold text-slate-900">
          Solana transaction
        </h3>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#e8f6f8] px-3.5 py-3 ring-1 ring-[#239aaa]/25">
          <span className="text-sm text-slate-600">Network fee</span>
          <span className="text-sm font-semibold text-[#1d7f8d]">
            Paid by 1Shot
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-3">
          <span className="text-sm text-slate-600">You approve</span>
          <span className="text-sm font-semibold text-slate-900">
            One signature
          </span>
        </div>
      </div>

      <div className="mt-6 mb-2 text-xs text-slate-400">
        Inside the transaction
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-3 rounded-xl border border-slate-100 px-3.5 py-3">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
            1
          </span>
          <span className="text-sm font-semibold text-slate-900">
            Your app&apos;s action
          </span>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-slate-100 px-3.5 py-3">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
            2
          </span>
          <img
            alt=""
            src="/images/logos/tokens/CircleUSDC.svg"
            width={20}
            height={20}
            loading="lazy"
            decoding="async"
            className="h-5 w-5 shrink-0"
          />
          <span className="min-w-0 flex-1 text-sm font-semibold text-slate-900">
            Fee: 0.01 USDC
          </span>
          <span className="rounded-full bg-[#e8f6f8] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1d7f8d]">
            fee
          </span>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-emerald-50 px-3 py-2.5 text-center text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
        Confirmed, 0 SOL spent
      </div>
    </div>
  );
}

function SolanaSection() {
  return (
    <section className="border-b border-slate-100 bg-white px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 flex items-center justify-center lg:order-1">
          <SolanaFeeCard />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="mb-5 font-headline text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl md:text-4xl">
            {GAS_RELAYER_SOLANA_HEADING}
          </h2>
          <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            {GAS_RELAYER_SOLANA_BODY}
          </p>
          <ul className="mb-6 list-disc space-y-3 pl-5 marker:text-[#239aaa]">
            {GAS_RELAYER_SOLANA_BULLETS.map((item) => (
              <li
                key={item}
                className="pl-1 text-sm leading-relaxed text-slate-700 md:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
          <Link
            href={GAS_RELAYER_SOLANA_LINK.href}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
          >
            {GAS_RELAYER_SOLANA_LINK.label}
            <Icon name="arrow_forward" className="text-base" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Cross-network stablecoin gas section ---------------- */

function CrossNetworkStablecoinSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 flex items-center justify-center">
          <NetworkFeeCard />
        </div>
        <div className="order-1">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-5 leading-tight">
            {GAS_RELAYER_STABLECOIN_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            {GAS_RELAYER_STABLECOIN_BODY}
          </p>
          <ul className="space-y-3 list-disc pl-5 marker:text-[#239aaa]">
            {GAS_RELAYER_STABLECOIN_BULLETS.map((t) => (
              <li
                key={t}
                className="text-slate-700 text-sm md:text-base leading-relaxed pl-1"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Compatibility ------------------------- */

function PricingSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            {GAS_RELAYER_PRICING_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            {GAS_RELAYER_PRICING_BODY}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-50 text-[#1d7f8d] text-xs font-bold uppercase tracking-wider mb-4">
              Under $0.01 gas
            </div>
            <div className="font-headline text-3xl font-semibold text-slate-900 mb-2">
              $0.01
            </div>
            <p className="text-slate-600">
              Flat fee per transaction. Great for batching.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-50 text-[#1d7f8d] text-xs font-bold uppercase tracking-wider mb-4">
              Over $0.01 gas
            </div>
            <div className="font-headline text-3xl font-semibold text-slate-900 mb-2">
              20%
            </div>
            <p className="text-slate-600">
              Premium applied to the network gas cost.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <PlansPurchaseLegalNotice />
          <p className="mt-3 text-sm text-slate-600">
            <Link
              href="/pricing"
              className="text-[#239aaa] hover:underline decoration-cyan-500/30"
            >
              See pricing
            </Link>{" "}
            for the wallet, relayer, and developer platform.
          </p>
        </div>
      </div>
    </section>
  );
}

function CompatibilitySection() {
  const walletLogos: Record<
    string,
    { logo: string; iconBg?: string }
  > = {
    "OKX Wallet": {
      logo: "/images/logos/wallets/okx-logo.svg",
      iconBg: "#9aed2c",
    },
    MetaMask: {
      logo: "/images/logos/wallets/metamask.svg",
    },
  };

  return (
    <section className="pt-16 md:pt-24 pb-10 md:pb-12 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            {GAS_RELAYER_COMPAT_HEADING}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {GAS_RELAYER_COMPAT_BODY}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {GAS_RELAYER_COMPAT_WALLETS.map((w) => {
            const branding = walletLogos[w.name];
            const content = (
              <>
                <div
                  className={
                    branding.iconBg
                      ? "w-12 h-12 rounded-xl border border-black/10 flex items-center justify-center shrink-0 overflow-hidden"
                      : "w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden"
                  }
                  style={
                    branding.iconBg
                      ? { backgroundColor: branding.iconBg }
                      : undefined
                  }
                >
                  <img
                    src={branding.logo}
                    alt={`${w.name} logo`}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-headline text-base font-semibold text-slate-900">
                    {w.name}
                  </div>
                  <div className="text-sm text-slate-500 truncate">{w.tag}</div>
                </div>
                <Icon
                  name={
                    w.href.startsWith("/") ? "arrow_forward" : "arrow_outward"
                  }
                  className="text-slate-400 text-[18px] shrink-0"
                />
              </>
            );

            const baseClass =
              "flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5 transition-colors hover:border-[var(--color-border-strong)] hover:shadow-sm";

            if (w.href.startsWith("/")) {
              return (
                <Link key={w.name} href={w.href} className={baseClass}>
                  {content}
                </Link>
              );
            }

            return (
              <a
                key={w.name}
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className={baseClass}
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Related reading ---------------------------- */

function ReadingSection() {
  return (
    <section className="px-5 sm:px-8 pb-16 md:pb-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-slate-900 mb-6">
          Related reading
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {RELAYER_READING.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex h-full items-start justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-5 transition-colors hover:border-[var(--color-border-strong)] hover:shadow-sm"
              >
                <span className="font-headline text-base font-semibold text-slate-900">
                  {item.label}
                </span>
                <Icon
                  name="arrow_forward"
                  className="text-slate-400 text-[18px] shrink-0"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------- FAQ --------------------------------- */

function FaqAnswer({ item }: { item: RelayerFaqItem }) {
  if (!item.answerLink) {
    return item.answer;
  }

  const { phrase, href } = item.answerLink;
  const [before, after] = item.answer.split(phrase);
  if (after === undefined) {
    return item.answer;
  }

  const className =
    "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";
  const link = href.startsWith("/") ? (
    <Link href={href} className={className}>
      {phrase}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {phrase}
    </a>
  );

  return (
    <>
      {before}
      {link}
      {after}
    </>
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
            Questions about the relayer
          </h2>
        </div>
        <dl className="space-y-6">
          {RELAYER_FAQ.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <dt className="font-headline text-base md:text-lg font-semibold text-slate-900 mb-3">
                {item.question}
              </dt>
              <dd className="text-slate-600 text-sm md:text-base leading-relaxed">
                <FaqAnswer item={item} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* --------------------------------- CTA --------------------------------- */

function CtaSection() {
  return (
    <FinalCtaShell
      heading={
        <AccentHeading
          before="Give agents "
          accent="an intent"
          after=", not your keys."
          className="mb-4"
        />
      }
      subcopy={
        <>
          Point at{" "}
          <span className="font-mono text-[var(--color-link)]">
            relayer.1shotapi.com/relayers
          </span>
          , provide a delegation, and start executing. For Solana, submit a
          user-signed transaction whose fee payer is the relayer.
        </>
      }
      actions={
        <Link
          href="/docs/quickstarts/gas-sponsorship-eip7710"
          className="btn-primary inline-flex w-full items-center justify-center gap-2 sm:w-auto"
        >
          Read the docs
          <Icon name="open_in_new" className="text-base" />
        </Link>
      }
    />
  );
}
