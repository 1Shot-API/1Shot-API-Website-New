import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { FinalCtaShell } from "../../components/FinalCtaShell";
import { Footer } from "../../components/Footer";
import { AccentHeading } from "../../components/home/HomePrimitives";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

import { EmbeddedWalletHero } from "./EmbeddedWalletHero";
import { InstallCommand } from "./InstallCommand";
import {
  WALLET_CTA_SUBCOPY,
  WALLET_DESCRIPTION,
  WALLET_FAQ,
  WALLET_KEYWORDS,
  WALLET_OG_IMAGE,
  WALLET_OG_IMAGE_HEIGHT,
  WALLET_OG_IMAGE_WIDTH,
  WALLET_PATH,
  WALLET_TITLE,
  WALLET_USE_CASES,
  type WalletFaqItem,
} from "./wallet-page-seo";
import { WalletPageTabs } from "./WalletPageTabs";

const META_DESCRIPTION = pageMetaDescription(WALLET_DESCRIPTION);

export const metadata: Metadata = {
  title: { absolute: WALLET_TITLE },
  description: META_DESCRIPTION,
  keywords: WALLET_KEYWORDS,
  alternates: { canonical: WALLET_PATH },
  openGraph: {
    title: WALLET_TITLE,
    description: META_DESCRIPTION,
    url: absoluteUrl(WALLET_PATH),
    type: "website",
    images: [
      {
        url: absoluteUrl(encodeURI(WALLET_OG_IMAGE)),
        width: WALLET_OG_IMAGE_WIDTH,
        height: WALLET_OG_IMAGE_HEIGHT,
        alt: WALLET_TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: WALLET_TITLE,
    description: META_DESCRIPTION,
    images: [
      {
        url: absoluteUrl(encodeURI(WALLET_OG_IMAGE)),
        alt: WALLET_TITLE,
      },
    ],
  },
};

const SERVICE_JSONLD = {
  "@type": "Service",
  name: "1Shot Wallet",
  serviceType: "Enterprise embedded wallet infrastructure",
  description: META_DESCRIPTION,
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
          <h1 className="font-headline w-full min-w-0 text-[34px] sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-900 mb-5 leading-[1.08] max-w-4xl">
            The{" "}
            <span className="whitespace-nowrap bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
              free
            </span>{" "}
            embedded
            <br />
            wallet{"\u00A0"}
            <span className="whitespace-nowrap bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
              you own
            </span>
            .
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mb-8 min-w-0 [overflow-wrap:anywhere]">
            Stop renting your user layer from middlemen. Let customers hold,
            move, and spend Bitcoin and stablecoins directly in your existing product
            experience. Fully non-custodial, with no API keys, paymasters, or rent fees.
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
          <EmbeddedWalletHero analyticsSurface="wallet_page" />
        </div>
      </div>
    </section>
  );
}

const USE_CASE_MOCKUP_HEIGHT = "h-[304px]";

function UseCaseMockupFrame({
  variant,
  children,
}: {
  variant: "light" | "dark";
  children: ReactNode;
}) {
  const shell =
    variant === "light"
      ? "bg-white shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5"
      : "bg-[#0b1526] shadow-[0_12px_40px_-16px_rgba(15,23,42,0.35)] ring-1 ring-white/10";

  return (
    <div className="relative mx-auto w-full max-w-[280px]" aria-hidden>
      <div
        className={`flex ${USE_CASE_MOCKUP_HEIGHT} flex-col overflow-hidden rounded-2xl px-4 pt-4 pb-5 ${shell}`}
      >
        {children}
      </div>
    </div>
  );
}

function UseCaseVisual({
  id,
}: {
  id: (typeof WALLET_USE_CASES)[number]["id"];
}) {
  switch (id) {
    case "global-payments":
      return (
        <UseCaseMockupFrame variant="light">
            <h4 className="font-headline text-lg font-semibold text-slate-900">
              Confirm transfer
            </h4>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              yourapp.com is requesting to send tokens from your wallet. Review
              the amount and recipient before confirming.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="relative shrink-0">
                <img
                  alt=""
                  src="/images/logos/tokens/CircleUSDC.svg"
                  className="h-11 w-11"
                />
                <img
                  alt=""
                  src="/images/logos/networks/Arc_network.png"
                  className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full ring-2 ring-white"
                />
              </div>
              <div>
                <div className="font-headline text-xl font-semibold text-slate-900">
                  10 USDC
                </div>
                <span className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-600">
                  ARC
                </span>
              </div>
            </div>
            <div className="mt-auto pt-3 mb-1.5">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                TO
              </div>
              <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
                <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-slate-700">
                  0xE936e8FAf4A565…a505055B71C17604
                </span>
                <Icon
                  name="content_copy"
                  className="shrink-0 text-base text-slate-400"
                />
              </div>
            </div>
        </UseCaseMockupFrame>
      );

    case "automate":
      return (
        <UseCaseMockupFrame variant="light">
          <h4 className="font-headline text-base font-semibold leading-snug text-slate-900">
            Grant spending permission
          </h4>
          <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-slate-500">
            yourapp.com wants a periodic ERC-20 spending permission for
            0x247fbE45D9Cd37dE7730ddac9fCA973DAb082 on Ethereum.
          </p>
          <div className="mt-3">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              App
            </div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900">
              yourapp.com
            </div>
          </div>
          <div className="mt-3">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Delegate
            </div>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
              <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-slate-700">
                0x247fbE45D9Cd37…973DAb082103
              </span>
              <Icon
                name="content_copy"
                className="shrink-0 text-base text-slate-400"
              />
            </div>
          </div>
          <div className="mt-auto grid grid-cols-2 gap-x-3 gap-y-3 pt-3">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Network
              </div>
              <div className="mt-0.5 text-sm font-semibold text-slate-900">
                Ethereum
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Permission
              </div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-slate-800">
                erc20-token-periodic
              </div>
            </div>
          </div>
        </UseCaseMockupFrame>
      );

    case "onramp":
      return (
        <UseCaseMockupFrame variant="dark">
            <div className="mb-3 flex shrink-0 items-center justify-between">
              <span className="text-[11px] font-medium text-slate-400">
                Add funds
              </span>
              <span
                aria-hidden
                className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200"
              >
                <span className="text-xs leading-none">🇺🇸</span>
                US
              </span>
            </div>
            <div className="mb-3 shrink-0 text-center">
              <div className="inline-flex items-baseline justify-center gap-px">
                <span className="font-headline text-[1.625rem] font-normal leading-none text-slate-400/90 translate-y-[-0.06em]">
                  $
                </span>
                <span className="font-headline text-[2.625rem] font-semibold leading-none tracking-tight text-white tabular-nums">
                  50
                </span>
              </div>
              <div className="mt-3 flex justify-center gap-2">
                {(["30", "50", "100"] as const).map((amount) => (
                  <span
                    key={amount}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      amount === "50"
                        ? "ring-2 ring-sky-400 text-white"
                        : "ring-1 ring-white/15 text-slate-400"
                    }`}
                  >
                    ${amount}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-auto shrink-0 overflow-hidden rounded-xl bg-[#111d33] ring-1 ring-white/10">
              <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2.5">
                <div className="relative shrink-0">
                  <img
                    alt=""
                    src="/images/logos/tokens/CircleUSDC.svg"
                    className="h-9 w-9"
                    aria-hidden
                  />
                  <img
                    alt=""
                    src="/images/logos/networks/Arc_network.png"
                    className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full ring-2 ring-[#111d33]"
                    aria-hidden
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] text-slate-500">Fund</div>
                  <div className="truncate text-sm font-semibold text-white">
                    USDC on Arc
                  </div>
                </div>
                <Icon
                  name="chevron_right"
                  className="shrink-0 text-lg text-slate-500"
                />
              </div>
              <div className="flex items-center gap-3 px-3 py-2.5">
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-300"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                    <path
                      d="M4 20V10M10 20V4M16 20v-6M22 20V8"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                    <rect
                      x="2"
                      y="8"
                      width="20"
                      height="12"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] text-slate-500">Pay with</div>
                  <div className="text-sm font-semibold text-white">
                    Bank transfer
                  </div>
                </div>
                <Icon
                  name="chevron_right"
                  className="shrink-0 text-lg text-slate-500"
                />
              </div>
            </div>
        </UseCaseMockupFrame>
      );
  }
}

const USE_CASE_GRADIENT_CLASS: Record<
  (typeof WALLET_USE_CASES)[number]["id"],
  string
> = {
  "global-payments": "use-case-hero-gradient",
  automate: "use-case-automate-gradient",
  onramp: "use-case-identity-gradient",
};

function EnterpriseUseCasesSection() {
  return (
    <section className="py-16 md:py-20 px-5 sm:px-8 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-12">
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Embedded wallet infrastructure for product teams
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Ship free passkey-native accounts for Bitcoin, Solana and EVM
            networks without renting a closed user layer from a wallet
            vendor.{" "}
            <Link
              href="/blog/what-are-embedded-wallets"
              className="inline-flex items-center gap-1 text-[#0c6bb8] font-semibold hover:text-[#0a5e9f] transition-colors"
            >
              Learn what an embedded wallet is.
              <Icon name="open_in_new" className="text-base" />
            </Link>{" "}
            <Link
              href="/blog/stablecoin-onboarding-conversion"
              className="inline-flex items-center gap-1 text-[#0c6bb8] font-semibold hover:text-[#0a5e9f] transition-colors"
            >
              See why stablecoin onboarding loses most users.
              <Icon name="open_in_new" className="text-base" />
            </Link>{" "}
            <Link
              href="/blog/best-embedded-wallets"
              className="inline-flex items-center gap-1 text-[#0c6bb8] font-semibold hover:text-[#0a5e9f] transition-colors"
            >
              Compare embedded wallet pricing.
              <Icon name="open_in_new" className="text-base" />
            </Link>{" "}
            <Link
              href="/blog/erc-7730-clear-signing"
              className="inline-flex items-center gap-1 text-[#0c6bb8] font-semibold hover:text-[#0a5e9f] transition-colors"
            >
              See how clear signing replaces blind signing.
              <Icon name="open_in_new" className="text-base" />
            </Link>
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {WALLET_USE_CASES.map((item) => (
            <article
              key={item.id}
              className={`flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] px-6 pt-7 sm:min-h-[360px] sm:px-8 sm:pt-8 pb-0 ${USE_CASE_GRADIENT_CLASS[item.id]}`}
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
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Embedded wallet questions from enterprise teams
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Evaluating{" "}
            <Link
              href="/blog/what-are-embedded-wallets"
              className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
            >
              embedded wallets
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

// Kept for when the skill-install demo returns to the page (see "hidden for now" above).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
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
    <FinalCtaShell
      heading={
        <AccentHeading
          before="Stop renting "
          accent="your user layer."
          className="mb-4"
        />
      }
      subcopy={WALLET_CTA_SUBCOPY}
      actions={
        <>
          <Link
            href="/docs/quickstarts/1shot-wallet"
            className="btn-primary inline-flex w-full items-center justify-center gap-2 sm:w-auto"
          >
            Read the quickstart
            <Icon name="open_in_new" className="text-base" />
          </Link>
          <Link
            href="/blog/what-are-embedded-wallets"
            className="btn-secondary inline-flex w-full items-center justify-center gap-2 sm:w-auto"
          >
            What is an Embedded Wallet?
            <Icon name="arrow_forward" className="text-base" />
          </Link>
        </>
      }
      footer={
        <InstallCommand
          centered
          label="Install the 1Shot Wallet skill"
        />
      }
    />
  );
}
