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
import { InstallCommand } from "./InstallCommand";
import { EmbeddedWalletHero } from "./EmbeddedWalletHero";
import { WalletPageTabs } from "./WalletPageTabs";

const PATH = "/solutions/1shot-wallet";
const TITLE = "1Shot API | 1Shot Wallet";
const DESCRIPTION =
  "A permissionless, non-custodial embedded wallet for any application.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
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
  name: "1Shot Wallet",
  serviceType: "Permissionless embedded wallet infrastructure",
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
    { "@type": "ListItem", position: 2, name: "Solutions", item: `${SITE_URL}/#solutions` },
    { "@type": "ListItem", position: 3, name: "1Shot Wallet", item: absoluteUrl(PATH) },
  ],
};

export default function OneShotWalletPage() {
  return (
    <>
      <JsonLd data={[SERVICE_JSONLD, BREADCRUMB_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <WalletPageTabs />
        <SkillInstallDemoSection />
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
          <h1 className="font-headline w-full min-w-0 text-[24px] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.12] sm:leading-[1.05] [overflow-wrap:normal] [word-break:normal] [hyphens:none]">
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
            Stop renting your user layer from middlemen. Ship a customizable embedded wallet
            experience with no API keys, MAU overhead or user op fees.
          </p>

          <div className="mb-10">
            <Link
              href="/playground"
              className="inline-flex items-center gap-2 rounded-lg bg-[#239aaa] px-5 py-2.5 text-white font-semibold hover:bg-[#1d7f8d] transition-colors"
            >
              Open Wallet Playground
              <Icon name="arrow_forward" className="text-base" />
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
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-5">
            Install the 1Shot Wallet skill, then tell the agent what to ship.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            The skill gives the agent everything it needs to integrate and customize the 1Shot Wallet for your product.
          </p>
          <div className="mt-6">
            <Link
              href="/docs/quickstarts/passkey-wallet-prf"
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
                  <Icon name="smart_toy" className="text-[15px] text-emerald-300" />
                  <span>Coding agent</span>
                </div>
                <div className="min-w-0 rounded-2xl rounded-tl-sm border border-emerald-300/20 bg-emerald-300/10 p-3 text-emerald-50">
                  <span className="prf-terminal-type prf-type-agent [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
                    I&apos;ll implement the wallet, found skill, reviewing iframe
                    pattern...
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
        <a
          href="https://1shotpay.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-cyan-300 font-bold text-xs tracking-wide sm:tracking-widest mb-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          <Icon name="open_in_new" className="text-sm" />
          See it in action
        </a>
        <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-5">
          Ship a wallet your users — and your security team — can trust.
        </h2>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
          We&apos;re pairing with a small set of launch partners building consumer
          apps, white-labeled wallets, and delegated-access portals. Let&apos;s
          talk.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center sm:items-end">
          <InstallCommand variant="dark" />
          <a
            href="/docs/quickstarts/passkey-wallet-prf"
            className="bg-white/5 border border-white/10 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2 h-fit"
          >
            Read the quickstart
            <Icon name="open_in_new" className="text-base" />
          </a>
        </div>
      </div>
    </section>
  );
}
