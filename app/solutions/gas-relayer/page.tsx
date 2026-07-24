import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import {
  PermissionsCard,
  NetworkFeeCard,
  SendMoneyCard,
} from "../../components/HeroCards";
import { InstallCommand } from "../1shot-wallet/InstallCommand";

const PATH = "/solutions/gas-relayer";
const TITLE = "1Shot API | Permissionless Gas Abstraction Relayer";
const DESCRIPTION =
  "Permissionless gas abstraction relayer built on EIP-7702 / 7710 / 7715. Sponsor transactions for any smart-account wallet with no business account and no SDK integration.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "permissionless gas abstraction",
    "gas abstraction relayer",
    "EIP-7702 relayer",
    "EIP-7710",
    "EIP-7715 permissions",
    "smart account gas sponsorship",
    "sponsored transactions",
    "stablecoin gas payments",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    type: "website",
    images: [
      {
        url: absoluteUrl(SOCIAL_LINK_PREVIEW),
        width: SOCIAL_LINK_PREVIEW_WIDTH,
        height: SOCIAL_LINK_PREVIEW_HEIGHT,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: absoluteUrl(SOCIAL_LINK_PREVIEW), alt: TITLE }],
  },
};

const SERVICE_JSONLD = {
  "@type": "Service",
  name: "1Shot Permissionless Gas Abstraction Relayer",
  serviceType: "Permissionless gas abstraction transaction relayer",
  description: DESCRIPTION,
  url: absoluteUrl(PATH),
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  areaServed: "Global",
  category: "Web3 Infrastructure",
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
      <JsonLd data={[SERVICE_JSONLD, BREADCRUMB_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <PillarsSection />
        <VisualSection />
        <CrossNetworkStablecoinSection />
        <PrfComboSection />
        <PricingSection />
        <CompatibilitySection />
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
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 text-[#239aaa] font-bold text-[10px] sm:text-xs uppercase tracking-wide sm:tracking-widest mb-6 border border-cyan-100">
              <Icon name="local_gas_station" className="text-sm" />
              Permissionless Gas Abstraction
            </div>
            <h1 className="font-headline w-full min-w-0 text-[34px] sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-900 mb-5 leading-[1.08] max-w-4xl">
              Permissionless gas{" "}
              <span className="whitespace-nowrap">abstraction</span> for{" "}
              <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
                smart accounts
              </span>
              .
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed mb-8 max-w-3xl min-w-0 [overflow-wrap:anywhere]">
              No API keys, no sdk, no paymasters, and no business signup. Fully
              permissionless and 100% non-custodial. Agent ready out-of-the-box.
            </p>
            <div className="flex w-full min-w-0 mb-8 max-w-full">
              <InstallCommand
                variant="light"
                command="npx skills add 1Shot-API/skills/public-relayer"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs/quickstarts/gas-sponsorship-eip7710"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-6 py-3 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                View documentation
                <Icon name="open_in_new" className="text-base" />
              </Link>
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
    <section className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-cyan-200 bg-cyan-50/50 p-4 sm:p-6">
      <div className="space-y-3">
        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5">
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

        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5">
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

        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5">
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

        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3.5">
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

const RELAYER_PILLARS = [
  {
    id: "no-sdk",
    title: "No API keys, no SDK",
    body: "Just point your app at relayer.1shotapi.com/relayers. No sdks, no paymasters, and no vendor sign-up - just enterprise-grade gas abstraction.",
  },
  {
    id: "upgrade-transact",
    title: "Upgrade + transact in one action",
    body: "Upgrade any EOA into an EIP-7702 smart account and execute a gas-abstracted transaction in the same atomic call.",
  },
  {
    id: "sponsor",
    title: "Sponsor exactly what matters",
    body: "Perform 7702 upgrades, token transfers, or DeFi trades — sponsor your users or let them pay in stablecoins they already hold.",
  },
  {
    id: "non-custodial",
    title: "Non-custodial by design",
    body: "EIP-7710 delegations are sophistcated user intents bound by scope, amount, expiry and outcome conditions. Users stay in full control of their keys and assets; you only ever see what they explicitly delegate.",
  },
] as const;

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
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Why teams choose it
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            The simplest path from &ldquo;user has no ETH&rdquo; to
            &ldquo;transaction confirmed&rdquo;
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Permissionless gas abstraction and intent execution built around
            wallet standards that are already shipping — EIP-7702, EIP-7710, and
            EIP-7715 — with the operational rigor to run in production.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
          {RELAYER_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex min-h-[340px] flex-col overflow-hidden rounded-2xl bg-[#eef8f9] px-6 pt-7 pb-0 sm:min-h-[360px] sm:px-8 sm:pt-8"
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
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            How a sponsored transaction flows
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-5 leading-tight">
            The account abstraction endgame.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            Save your team and your users money by upgrading to a smart account
            with EIP-7702. Your user grants an EIP-7710 permission scoped to
            your app from an EIP-7715 enabled wallet. Give the signed permission
            context to an agent and it can execute transactions on behalf of the
            user.
          </p>
          <ul className="grid gap-3">
            {[
              "Save up to 50% on gas costs compared to EIP-4337",
              "No prefunding - pay only when a transaction is confirmed",
              "Callable from any agentic environment with a simple POST request",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-cyan-50 text-[#239aaa] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="check" className="text-[14px]" />
                </span>
                <span className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t}
                </span>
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

/* ---------------- Cross-network stablecoin gas section ---------------- */

function CrossNetworkStablecoinSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1 flex items-center justify-center">
          <NetworkFeeCard />
        </div>
        <div className="order-1 lg:order-2">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Any stablecoin. Any network.
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-5 leading-tight">
            Let users pay for transactions in stablecoins they already have
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            Your users pick the token they want to pay with — USDC, USDT, USDG,
            etc. We bridge, swap, and settle the gas fee under the hood, even
            when the transaction is executing on a different network than the
            payment token sits on.
          </p>
          <ul className="grid gap-3">
            {[
              "Users never need native gas on the destination chain",
              "Transparent fee quote shown in the currency they\u2019re paying with",
              "Sub 200ms response time for fee quotes and transaction sumbission",
              "SLAs available for high-volume integrations",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-cyan-50 text-[#239aaa] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="check" className="text-[14px]" />
                </span>
                <span className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------- PRF wallet combo section --------------------- */

function PrfComboSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Better together
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-5 leading-tight">
            Pair with the 1Shot Wallet for non-custodial stablecoin payments in
            minutes
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            Combine the relayer with our passkey-derived, XSS-hardened wallet
            pattern to ship reliable stablecoin payments from day one — no seed
            phrases, no browser extensions, no custodian in the middle. Users
            sign in with a passkey; you sponsor the gas.
          </p>
          <ul className="grid gap-3 mb-8">
            {[
              "Passkey-derived Ethereum key (secp256k1), generated in an isolated iframe",
              "Total source code ownership - no vendor lock-in",
              "100% non-custodial - 0 per-signature fees",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-cyan-50 text-[#239aaa] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="check" className="text-[14px]" />
                </span>
                <span className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {t}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="/solutions/1shot-wallet"
            className="inline-flex items-center gap-2 text-[#1d7f8d] font-semibold hover:text-[#239aaa] transition-colors"
          >
            Explore the 1Shot Wallet
            <Icon name="arrow_forward" className="text-base" />
          </a>
        </div>

        <div className="order-1 lg:order-2 flex items-center justify-center">
          <SendMoneyCard />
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
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Pricing
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Transparent relayer pricing with no surprises
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            Many providers tax growth with MAU-based pricing, charging you for
            users even when they do not transact. 1Shot only charges when a
            transaction is confirmed: flat $0.01 gas fee for any transaction
            payload under $0.01, and a 20% gas premium when the gas fee is over
            $0.01. No other charges or hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-cyan-100 bg-white p-6">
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

          <div className="rounded-2xl border border-cyan-100 bg-white p-6">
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
      </div>
    </section>
  );
}

function CompatibilitySection() {
  const wallets: {
    name: string;
    tag: string;
    logo?: string;
    icon?: string;
    iconBg?: string;
    href?: string;
  }[] = [
    {
      name: "OKX Wallet",
      tag: "Smart account standard",
      logo: "/images/logos/wallets/okx-logo.svg",
      iconBg: "#9aed2c",
    },
    {
      name: "MetaMask",
      tag: "EIP-7710 smart accounts",
      logo: "/images/logos/wallets/metamask.svg",
      href: "https://eips.ethereum.org/EIPS/eip-7710",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Works out of the box
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Compatible with industry tested smart account wallets
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Built on open standards. Contact us at info@1shotapi.com about
            adding your wallet standard to the relayer.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {wallets.map((w) => {
            const content = (
              <>
                <div
                  className={
                    w.iconBg
                      ? "w-12 h-12 rounded-xl border border-black/10 flex items-center justify-center shrink-0 overflow-hidden"
                      : "w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden"
                  }
                  style={w.iconBg ? { backgroundColor: w.iconBg } : undefined}
                >
                  {w.logo ? (
                    <img
                      src={w.logo}
                      alt={`${w.name} logo`}
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <Icon
                      name={w.icon ?? "account_balance_wallet"}
                      className="text-[#1d7f8d] text-[24px]"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-headline text-base font-semibold text-slate-900">
                    {w.name}
                  </div>
                  <div className="text-sm text-slate-500 truncate">{w.tag}</div>
                </div>
                {w.href ? (
                  <Icon
                    name="arrow_outward"
                    className="text-slate-400 text-[18px] shrink-0"
                  />
                ) : null}
              </>
            );

            const baseClass =
              "flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors";

            return w.href ? (
              <a
                key={w.name}
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${baseClass} hover:border-cyan-200 hover:shadow-sm`}
              >
                {content}
              </a>
            ) : (
              <div
                key={w.name}
                className={`${baseClass} hover:border-cyan-200`}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- CTA --------------------------------- */

function CtaSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-cyan-300 font-bold text-xs uppercase tracking-widest mb-6 border border-white/10">
          <Icon name="local_gas_station" className="text-sm" />
          Start sponsoring
        </div>
        <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl font-semibold mb-5">
          Give agents an intent, not your keys.
        </h2>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
          Point at{" "}
          <span className="font-mono text-cyan-300">
            relayer.1shotapi.com/relayers
          </span>
          , provide a delegation, and start executing.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/docs/quickstarts/gas-sponsorship-eip7710"
            className="bg-white/5 border border-white/10 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
          >
            Read the docs
            <Icon name="open_in_new" className="text-base" />
          </Link>
        </div>
      </div>
    </section>
  );
}
