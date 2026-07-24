import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import { InstallCommand } from "./InstallCommand";
import { EmbeddedWalletHero } from "./EmbeddedWalletHero";
import { WalletPageTabs } from "./WalletPageTabs";
import {
  WALLET_DESCRIPTION,
  WALLET_FAQ,
  WALLET_KEYWORDS,
  WALLET_OG_IMAGE,
  WALLET_PATH,
  WALLET_TITLE,
  WALLET_USE_CASES,
  type WalletFaqItem,
} from "./wallet-page-seo";

export const metadata: Metadata = {
  title: WALLET_TITLE,
  description: WALLET_DESCRIPTION,
  keywords: WALLET_KEYWORDS,
  alternates: { canonical: WALLET_PATH },
  openGraph: {
    title: WALLET_TITLE,
    description: WALLET_DESCRIPTION,
    url: absoluteUrl(WALLET_PATH),
    type: "website",
    images: [
      {
        url: absoluteUrl(WALLET_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: WALLET_TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: WALLET_TITLE,
    description: WALLET_DESCRIPTION,
    images: [{ url: absoluteUrl(WALLET_OG_IMAGE), alt: WALLET_TITLE }],
  },
};

const SERVICE_JSONLD = {
  "@type": "Service",
  name: "1Shot Wallet",
  serviceType: "Enterprise embedded wallet infrastructure",
  description: WALLET_DESCRIPTION,
  url: absoluteUrl(WALLET_PATH),
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  areaServed: "Global",
  category: "Web3 Infrastructure",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Fintech, neobank, and Web3 product teams",
  },
  offers: {
    "@type": "Offer",
    description:
      "Permissionless embed with no MAU tiers, no per-signature metering, and no vendor API key required.",
  },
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
      name: "1Shot Wallet",
      item: absoluteUrl(WALLET_PATH),
    },
  ],
};

const FAQ_JSONLD = {
  "@type": "FAQPage",
  mainEntity: WALLET_FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function OneShotWalletPage() {
  return (
    <>
      <JsonLd data={[SERVICE_JSONLD, BREADCRUMB_JSONLD, FAQ_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <EnterpriseUseCasesSection />
        <WalletPageTabs />
        <FaqSection />
        {/* SkillInstallDemoSection — hidden for now */}
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------ Hero ------------------------------ */

function HeroSection() {
  return (
    <section className="relative w-full min-w-0 max-w-full overflow-x-clip py-16 md:py-28 px-5 sm:px-8 bg-slate-50">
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
      <div className="relative z-10 w-full min-w-0 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-center">
        <div className="min-w-0 w-full max-w-full">
          <h1 className="font-headline w-full min-w-0 text-[24px] sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-900 mb-6 leading-[1.12] sm:leading-[1.05] [overflow-wrap:normal] [word-break:normal] [hyphens:none]">
            The{" "}
            <span className="whitespace-nowrap bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
              permissionless
            </span>{" "}
            embedded{"\u00A0"}wallet{" "}
            <span className="whitespace-nowrap bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
              you own
            </span>
            .
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mb-8 min-w-0 [overflow-wrap:anywhere]">
            Stop renting your user layer from middlemen. Let customers hold,
            move, and spend stablecoins directly in your existing product
            experience. Fully non-custodial, with no API keys, paymasters,
            middlemen, or rent fees.
          </p>

          <div className="mb-10 flex flex-wrap gap-3">
            <Link
              href="/playground"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#239aaa] px-5 py-2.5 text-white font-semibold hover:bg-[#1d7f8d] transition-colors"
            >
              Open Wallet Playground
              <Icon name="arrow_forward" className="text-base" />
            </Link>
            <Link
              href="/docs/quickstarts/1shot-wallet"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-5 py-2.5 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
            >
              Read the quickstart
              <Icon name="open_in_new" className="text-base" />
            </Link>
          </div>

          <div className="flex w-full min-w-0">
            <InstallCommand variant="light" />
          </div>
        </div>

        <div className="relative w-full min-w-0 max-w-full">
          <EmbeddedWalletHero />
        </div>
      </div>
    </section>
  );
}

function UseCaseVisual({
  id,
}: {
  id: (typeof WALLET_USE_CASES)[number]["id"];
}) {
  switch (id) {
    case "fintech":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
                style={{
                  background:
                    "linear-gradient(145deg, #2cb2c5 0%, #239aaa 55%, #1d7f8d 100%)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M12 3c-2.8 2.4-4.5 5.2-4.5 7.8a4.5 4.5 0 1 0 9 0C16.5 8.2 14.8 5.4 12 3Z"
                    fill="currentColor"
                    opacity="0.95"
                  />
                  <circle cx="12" cy="11" r="1.6" fill="#1d7f8d" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-slate-500">
                  Stablecoin account
                </div>
                <div className="truncate text-sm font-semibold text-slate-900">
                  Passkey secured
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 px-3.5 py-3">
              <div className="text-[11px] font-medium text-slate-500 mb-1">
                Available balance
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-headline text-2xl font-semibold text-slate-900">
                  $2,480.00
                </span>
                <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1d7f8d] ring-1 ring-cyan-100">
                  USDC
                </span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-slate-500">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Face ID ready · no seed phrase
            </div>
          </div>
        </div>
      );

    case "marketplaces":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-medium text-slate-500">
                Checkout
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                3% off
              </span>
            </div>
            <div className="flex items-end justify-between gap-3 mb-4">
              <div>
                <div className="text-[11px] text-slate-500 mb-0.5">Total</div>
                <div className="font-headline text-2xl font-semibold text-slate-900">
                  $42.00
                </div>
              </div>
              <div className="text-right text-[11px] text-slate-400 line-through">
                $43.30
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <img
                    alt="USDC logo"
                    src="/images/logos/tokens/CircleUSDC.svg"
                    className="h-6 w-6 shrink-0"
                  />
                  <span className="text-sm font-semibold text-slate-800">
                    Pay with USDC
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#239aaa]">
                  Selected
                </span>
              </div>
              <div className="flex items-center justify-between px-1 text-[11px] text-slate-500">
                <span>Network fee</span>
                <span className="font-semibold text-emerald-600">Covered</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "agents":
      return (
        <div className="relative mx-auto w-full max-w-[300px]">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="flex items-center gap-1.5 border-b border-slate-100 px-3.5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="ml-2 text-[10px] font-medium text-slate-400">
                delegate.ts
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[11px] leading-5 sm:text-[12px]">
              <code>
                <span className="text-slate-400">{"await "}</span>
                <span className="text-[#0c6bb8]">ows</span>
                <span className="text-slate-800">.delegate(</span>
                <span className="text-[#c2410c]">{"{"}</span>
                {"\n"}
                <span className="text-slate-800">{"  to: "}</span>
                <span className="text-[#b45309]">agent</span>
                <span className="text-slate-800">,</span>
                {"\n"}
                <span className="text-slate-800">{"  limit: "}</span>
                <span className="text-[#b45309]">&quot;100 USDC&quot;</span>
                <span className="text-slate-800">,</span>
                {"\n"}
                <span className="text-slate-800">{"  until: "}</span>
                <span className="text-[#b45309]">&quot;outcome&quot;</span>
                <span className="text-slate-800">,</span>
                {"\n"}
                <span className="text-[#c2410c]">{"}"}</span>
                <span className="text-slate-800">)</span>
              </code>
            </pre>
          </div>
        </div>
      );

    case "identity":
      return (
        <div className="relative mx-auto w-full max-w-[280px]">
          <div className="rounded-2xl bg-white p-4 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-500">
                Share with verifier
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#239aaa]">
                1 of 3
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 rounded-xl bg-[#e8f6f8] px-3 py-2.5 ring-1 ring-[#239aaa]/25">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#239aaa] text-white">
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3 w-3"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M3.5 8.5 6.5 11.5 12.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  Age over 18
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5">
                <span className="h-5 w-5 rounded-full ring-1 ring-slate-300" />
                <span className="text-sm font-medium text-slate-500">
                  Full legal name
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5">
                <span className="h-5 w-5 rounded-full ring-1 ring-slate-300" />
                <span className="text-sm font-medium text-slate-500">
                  Home address
                </span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

function EnterpriseUseCasesSection() {
  return (
    <section className="py-16 md:py-20 px-5 sm:px-8 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-12">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Embedded wallet infrastructure for product teams
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Ship passkey-native accounts, stablecoin balances, and agent
            permissions without renting a closed user layer from a wallet
            vendor.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
          {WALLET_USE_CASES.map((item) => (
            <article
              key={item.id}
              className="flex min-h-[340px] flex-col overflow-hidden rounded-2xl bg-[#eef8f9] px-6 pt-7 pb-0 sm:min-h-[360px] sm:px-8 sm:pt-8"
            >
              <h3 className="font-headline text-xl font-semibold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed max-w-md">
                {item.body}
              </p>
              <div
                className="relative mt-auto flex flex-1 items-end justify-center pt-8 pb-0"
                aria-hidden
              >
                <div className="w-full translate-y-3 sm:translate-y-4">
                  <UseCaseVisual id={item.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqAnswer({ item }: { item: WalletFaqItem }) {
  if (!item.answerLink) {
    return item.answer;
  }

  const { phrase, href } = item.answerLink;
  const [before, after] = item.answer.split(phrase);
  if (after === undefined) {
    return item.answer;
  }

  return (
    <>
      {before}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
      >
        {phrase}
      </a>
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
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Embedded wallet questions from enterprise teams
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Evaluating a{" "}
            <Link
              href="/blog/rip-embedded-wallets-stop-paying-privy"
              className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
            >
              Privy alternative
            </Link>{" "}
            or planning a security review? Start here — then explore{" "}
            <a
              href="#architecture"
              className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
            >
              Architecture
            </a>{" "}
            and the{" "}
            <Link
              href="/docs/quickstarts/1shot-wallet"
              className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
            >
              passkey wallet quickstart
            </Link>
            .
          </p>
        </div>
        <dl className="space-y-6">
          {WALLET_FAQ.map((item) => (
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

function SkillInstallDemoSection() {
  const cliOutput = [
    "┌   skills",
    "│",
    "◇  Source: https://github.com/1Shot-API/skills.git (1shot-wallet)",
    "│",
    "◇  Repository cloned",
    "│",
    "◇  Found 1 skill",
    "●  Skill: 1shot-wallet",
  ];

  const requestLines = [
    "Add the 1Shot wallet to my store,",
    "let the user create a stablecoin wallet",
    "on their profile page and prompt them to add USDT.",
    "Give them a 3% discount if they purchase",
    "using thier stablecoin wallet",
  ];

  return (
    <section className="relative overflow-hidden py-16 md:py-24 px-5 sm:px-8 bg-slate-950 text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148, 163, 184, 0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.18) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
        <div className="order-1 min-w-0 lg:order-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-400/10 text-cyan-200 font-bold text-[10px] sm:text-xs uppercase tracking-widest mb-5 border border-cyan-300/20">
            <Icon name="auto_awesome" className="text-sm" />
            Skill-driven integration
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold mb-5">
            Install the 1Shot Wallet skill, then tell the agent what to ship.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            The skill gives the agent everything it needs to integrate and
            customize the 1Shot Wallet for your product.
          </p>
          <div className="mt-6">
            <Link
              href="/docs/quickstarts/1shot-wallet"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400/15 border border-cyan-300/30 px-5 py-2.5 text-cyan-100 font-semibold hover:bg-cyan-400/25 transition-colors"
            >
              View Docs
              <Icon name="open_in_new" className="text-base" />
            </Link>
          </div>
        </div>

        <div className="order-2 relative min-w-0 lg:order-1">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2rem] bg-cyan-400/10 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-2xl shadow-cyan-950/40">
            <input
              id="prf-terminal-replay"
              type="checkbox"
              className="prf-replay-toggle sr-only"
              aria-label="Replay terminal animation"
            />
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-300/80" />
                <label
                  htmlFor="prf-terminal-replay"
                  className="h-3 w-3 rounded-full bg-emerald-400/80 cursor-pointer transition-all hover:scale-125 hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                  title="Replay terminal animation"
                  aria-label="Replay terminal animation"
                />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                ghost terminal
              </div>
            </div>

            <div className="prf-terminal-body min-h-[28rem] space-y-5 p-4 sm:p-6 font-mono text-[9px] sm:text-[11px] leading-relaxed text-slate-200">
              <div>
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Icon name="person" className="text-[15px] text-cyan-300" />
                  <span>alice@1shot</span>
                </div>
                <div className="text-cyan-100">
                  <span className="text-cyan-400">$ </span>
                  <span className="prf-terminal-type prf-type-command">
                    npx skills add 1Shot-API/skills/1shot-wallet
                  </span>
                </div>
              </div>

              <div
                className="prf-terminal-reveal rounded-2xl border border-white/10 bg-black/30 p-3 text-slate-300"
                style={{ animationDelay: "1900ms" }}
              >
                {cliOutput.map((line, index) => (
                  <div
                    key={`${line}-${index}`}
                    className="prf-terminal-reveal whitespace-pre-wrap [overflow-wrap:anywhere]"
                    style={{ animationDelay: `${2100 + index * 210}ms` }}
                  >
                    {line}
                  </div>
                ))}
              </div>

              <div
                className="prf-terminal-reveal"
                style={{ animationDelay: "4100ms" }}
              >
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Icon name="chat" className="text-[15px] text-cyan-300" />
                  <span>alice prompt</span>
                </div>
                <div className="rounded-2xl rounded-tl-sm border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-50">
                  <span className="block">
                    <span className="prf-terminal-type prf-type-request-1">
                      {requestLines[0]}
                    </span>
                  </span>
                  <span className="block">
                    <span className="prf-terminal-type prf-type-request-2">
                      {requestLines[1]}
                    </span>
                  </span>
                  <span className="block">
                    <span className="prf-terminal-type prf-type-request-3">
                      {requestLines[2]}
                    </span>
                  </span>
                  <span className="block">
                    <span className="prf-terminal-type prf-type-request-4">
                      {requestLines[3]}
                    </span>
                  </span>
                  <span className="inline-block prf-terminal-type prf-type-request-5">
                    {requestLines[4]}
                  </span>
                </div>
              </div>

              <div
                className="prf-terminal-reveal"
                style={{ animationDelay: "10500ms" }}
              >
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Icon
                    name="smart_toy"
                    className="text-[15px] text-emerald-300"
                  />
                  <span>Coding agent</span>
                </div>
                <div className="min-w-0 rounded-2xl rounded-tl-sm border border-emerald-300/20 bg-emerald-300/10 p-3 text-emerald-50">
                  <span className="prf-terminal-type prf-type-agent [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
                    I&apos;ll implement the wallet, found skill, reviewing
                    iframe pattern...
                  </span>
                  <span
                    className="inline-block h-3 w-[1px] translate-y-0.5 bg-emerald-300 animate-pulse sm:inline-block max-sm:mt-0.5 max-sm:align-baseline"
                    aria-hidden
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- CTA ---------------------------------- */

function CtaSection() {
  return (
    <section className="py-16 md:py-28 px-5 sm:px-8 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-cyan-300 font-bold text-xs tracking-wide sm:tracking-widest mb-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          <Icon name="arrow_forward" className="text-sm" />
          See it in action
        </Link>
        <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl font-semibold mb-5">
          Stop renting your user layer.
        </h2>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
          The first and only permissionless embedded wallet. Never pay for MAUs
          or user ops again.
        </p>
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col sm:flex-row gap-3 justify-center w-full">
            <Link
              href="/docs/quickstarts/1shot-wallet"
              className="bg-[#239aaa] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1d7f8d] transition-colors inline-flex items-center justify-center gap-2"
            >
              Read the quickstart
              <Icon name="open_in_new" className="text-base" />
            </Link>
            <Link
              href="/blog/rip-embedded-wallets-stop-paying-privy"
              className="bg-white/5 border border-white/10 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              Privy alternative analysis
              <Icon name="arrow_forward" className="text-base" />
            </Link>
          </div>
          <div className="flex w-full flex-col items-center">
            <InstallCommand
              variant="dark"
              label="Install the 1Shot Wallet skill"
              centered
            />
          </div>
        </div>
      </div>
    </section>
  );
}
