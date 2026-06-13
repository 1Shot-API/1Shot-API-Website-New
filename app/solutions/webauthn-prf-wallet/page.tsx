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

const PATH = "/solutions/webauthn-prf-wallet";
const TITLE = "1Shot API | WebAuthn PRF Wallet";
const DESCRIPTION =
  "Ship a passkey-powered Ethereum wallet experience that is secure by design, easy for users, and entirely under your control.";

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
  name: "1Shot WebAuthn PRF Wallet",
  serviceType: "Embedded non-custodial wallet infrastructure",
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
    { "@type": "ListItem", position: 3, name: "WebAuthn PRF Wallet", item: absoluteUrl(PATH) },
  ],
};

export default function WebAuthnPrfWalletPage() {
  return (
    <>
      <JsonLd data={[SERVICE_JSONLD, BREADCRUMB_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <SkillInstallDemoSection />
        <WhyTeamsSection />
        <HowItWorksSection />
        <NativeKeySection />
        <TrustBoundarySection />
        <ComparisonSection />
        <SequenceFlowSection />
        <CompatibilitySection />
        <UseCasesSection />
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
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 text-[#239aaa] font-bold text-[10px] sm:text-xs uppercase tracking-wide sm:tracking-widest mb-6 border border-cyan-100">
            <Icon name="fingerprint" className="text-sm shrink-0" />
            <span className="leading-tight">Passkey-native wallet pattern</span>
          </div>
          <h1 className="font-headline w-full min-w-0 text-[24px] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.12] sm:leading-[1.05] text-balance [overflow-wrap:normal] [word-break:normal] [hyphens:none]">
            The embedded,{" "}
            <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
              non-custodial wallet
            </span>{" "}
            you own.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mb-8 min-w-0 [overflow-wrap:anywhere]">
            Stop renting your user-layer from middlemen. Ship a passkey-powered 
            Ethereum wallet experience that is secure by
            design, easy for users, and entirely under your control. Your app
            derives wallet keys from WebAuthn PRF, runs signing in an isolated
            iframe, and keeps private keys out of your backend forever.
          </p>

          <ul className="grid sm:grid-cols-3 gap-3 mb-10 min-w-0">
            {[
              "No extensions",
              "No vendor lock-in",
              "No custody risk",
            ].map((t) => (
              <li
                key={t}
                className="flex min-w-0 items-start gap-2 bg-white rounded-xl border border-slate-100 px-3 py-2.5 text-sm font-semibold text-slate-800"
              >
                <Icon
                  name="block"
                  className="text-[#239aaa] text-[18px] shrink-0 mt-0.5"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{t}</span>
              </li>
            ))}
          </ul>

          <div className="flex w-full min-w-0">
            <InstallCommand variant="light" />
          </div>
        </div>

        <div className="relative w-full min-w-0 max-w-full">
          <ArchitectureDiagram />
        </div>
      </div>
    </section>
  );
}

function ArchitectureDiagram() {
  const clientNodes: { icon: string; label: string; sub: string }[] = [
    { icon: "fingerprint", label: "Passkey", sub: "Face ID · Touch ID · PIN" },
    { icon: "vpn_key", label: "PRF output", sub: "HMAC-SHA-256 · per credential" },
    { icon: "key_vertical", label: "secp256k1 key", sub: "HKDF → valid EVM key" },
    { icon: "shield_lock", label: "Iframe signer", sub: "Isolated · same-origin" },
  ];
  return (
    <div className="relative w-full min-w-0 max-w-full overflow-hidden bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 p-4 sm:p-6 md:p-7">
      <div className="text-[10px] font-label font-bold uppercase tracking-wider sm:tracking-[0.3em] text-[#239aaa] mb-4 [overflow-wrap:anywhere]">
        Architecture
      </div>

      {/* Client pipeline */}
      <div className="min-w-0 rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50/60 to-white p-3 sm:p-4 mb-4">
        <div className="flex min-w-0 items-center justify-between gap-2 mb-3">
          <span className="min-w-0 text-[10px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-widest text-slate-500 [overflow-wrap:anywhere]">
            Client · secure zone
          </span>
          <Icon
            name="lock"
            className="shrink-0 text-[#239aaa] text-[16px]"
          />
        </div>
        <ol className="flex min-w-0 flex-col gap-2">
          {clientNodes.map((n, i) => (
            <li key={n.label} className="relative min-w-0 group/step">
              <div
                className="flex min-w-0 items-center gap-2.5 sm:gap-3 bg-white border border-slate-100 rounded-xl px-2.5 sm:px-3 py-2.5 shadow-sm transition-all duration-200 ease-out group-hover/step:-translate-y-0.5 group-hover/step:border-[#239aaa]/50 group-hover/step:shadow-md group-hover/step:shadow-cyan-100/60"
              >
                <span
                  className="h-8 w-8 overflow-hidden rounded-lg bg-cyan-50 text-[#239aaa] flex items-center justify-center shrink-0 transition-all duration-200 ease-out group-hover/step:bg-[#239aaa] group-hover/step:text-white group-hover/step:scale-110"
                >
                  <Icon name={n.icon} className="text-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-headline font-bold text-slate-900 text-sm leading-tight transition-colors duration-200 group-hover/step:text-[#1d7f8d] [overflow-wrap:anywhere]">
                    {n.label}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 min-w-0 [overflow-wrap:anywhere]">
                    {n.sub}
                  </div>
                </div>
              </div>
              {i < clientNodes.length - 1 ? (
                <div className="flex justify-center my-0.5">
                  <Icon
                    name="arrow_downward"
                    className="text-slate-300 text-[16px] transition-all duration-200 group-hover/step:text-[#239aaa] group-hover/step:translate-y-0.5"
                  />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="mt-3 flex min-w-0 items-start gap-2 bg-white/80 border border-cyan-100 rounded-lg px-2.5 sm:px-3 py-2">
          <Icon
            name="draw"
            className="text-[#239aaa] text-[18px] shrink-0 mt-0.5"
          />
          <div className="min-w-0 text-[10px] sm:text-[11px] text-slate-700 font-semibold [overflow-wrap:anywhere]">
            Out: signatures only · keys never leave the iframe
          </div>
        </div>
      </div>

      {/* Server zone */}
      <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
        <div className="flex min-w-0 items-center justify-between gap-2 mb-3">
          <span className="min-w-0 text-[10px] sm:text-xs font-bold uppercase tracking-tight sm:tracking-widest text-slate-500 [overflow-wrap:anywhere]">
            Server zone
          </span>
          <Icon name="cloud" className="shrink-0 text-slate-400 text-[16px]" />
        </div>
        <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="flex min-w-0 items-center gap-2 bg-white border border-slate-100 rounded-lg px-2.5 sm:px-3 py-2">
            <Icon
              name="shuffle"
              className="shrink-0 text-slate-600 text-[16px]"
            />
            <span className="min-w-0 text-[10px] sm:text-[11px] font-semibold text-slate-700 [overflow-wrap:anywhere]">
              Challenge
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-2 bg-white border border-slate-100 rounded-lg px-2.5 sm:px-3 py-2">
            <Icon
              name="verified"
              className="shrink-0 text-slate-600 text-[16px]"
            />
            <span className="min-w-0 text-[10px] sm:text-[11px] font-semibold text-slate-700 [overflow-wrap:anywhere]">
              Verify signature
            </span>
          </div>
        </div>
        <div className="mt-3 text-[10px] sm:text-[11px] italic text-slate-500 leading-snug [overflow-wrap:anywhere]">
          No private keys. No PRF output. No derived material. Ever.
        </div>
      </div>
    </div>
  );
}

/* ------------------------ Skill Install Demo ------------------------ */

function SkillInstallDemoSection() {
  const cliOutput = [
    "┌   skills",
    "│",
    "◇  Source: https://github.com/1Shot-API/skills.git (webauthn-prf-wallet)",
    "│",
    "◇  Repository cloned",
    "│",
    "◇  Found 1 skill",
    "●  Skill: webauthn-prf-wallet",
  ];

  const requestLines = [
    "Add the prf passkey wallet to my store,",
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
            Install the 1Shot PRF skill, then tell the agent what to ship.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            The skill gives the agent the sharp edges up front: PRF derivation,
            iframe isolation, platform gating, and the stablecoin checkout
            wiring your product needs.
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
                    npx skills add 1Shot-API/skills/webauthn-prf-wallet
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

/* ------------------------ Why Teams Choose ------------------------ */

function WhyTeamsSection() {
  const props = [
    {
      icon: "extension_off",
      title: "No 3rd-party wallet software",
      body: "Users sign in with native passkeys instead of installing extensions or external wallet apps. Onboarding finishes in one biometric tap.",
    },
    {
      icon: "code",
      title: "100% source-code ownership",
      body: "Implement directly in your stack and control every line of client and server logic. No SDK black boxes, no usage metering, no dashboards that own your user.",
    },
    {
      icon: "shield_lock",
      title: "Fully non-custodial",
      body: "Your server never receives private keys, PRF output, or derived key material. The only thing leaving the client is a signature.",
    },
    {
      icon: "dashboard_customize",
      title: "Embeddable across products",
      body: "Expose wallet capabilities through an iframe so third-party applications can integrate your wallet UX without inheriting custody.",
    },
    {
      icon: "fingerprint",
      title: "Modern auth UX",
      body: "Biometric and passkey prompts replace seed-phrase friction for everyday users. Face ID in, signed transaction out.",
    },
    {
      icon: "security",
      title: "Security-forward architecture",
      body: "Key material stays in an isolated same-origin iframe context, shrinking the blast radius of any XSS or supply-chain compromise in the parent app.",
    },
  ];
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Why teams choose this approach
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            The passkey-first wallet pattern
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Everything you get without handing your users — or your wallet
            stack — to someone else.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {props.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6 hover:border-cyan-200 hover:bg-white transition-colors"
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-50 text-[#239aaa] mb-5">
                <Icon name={p.icon} className="text-[22px]" />
              </div>
              <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                {p.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- How It Works ----------------------------- */

function HowItWorksSection() {
  const steps = [
    {
      kicker: "01",
      icon: "fingerprint",
      title: "Passkey authentication",
      body: "User completes a WebAuthn ceremony — Face ID, Touch ID, fingerprint, or PIN — on the device they already own.",
    },
    {
      kicker: "02",
      icon: "vpn_key",
      title: "Deterministic key derivation",
      body: "WebAuthn PRF output is transformed via HKDF-SHA-256 into a valid secp256k1 private key, on-device, every time.",
    },
    {
      kicker: "03",
      icon: "shield_lock",
      title: "Isolated signing runtime",
      body: "The key exists only in a same-origin iframe context and signs through a narrow, typed RPC interface — never exposed to the parent app.",
    },
    {
      kicker: "04",
      icon: "dashboard_customize",
      title: "Embeddable wallet interface",
      body: "Third-party apps consume wallet actions through iframe embedding. They get signatures and addresses — and never touch keys.",
    },
  ];
  return (
    <section id="how-it-works" className="py-16 md:py-28 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            How it works
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Four steps from passkey to signature
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            No seed phrases, no server-side keys, no vendor in the middle. Just
            deterministic client-side cryptography.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div
              key={s.title}
              className="relative bg-white rounded-2xl border border-slate-100 p-6 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-11 h-11 rounded-xl bg-cyan-50 text-[#239aaa] flex items-center justify-center">
                  <Icon name={s.icon} className="text-[22px]" />
                </span>
                <span className="font-mono text-[11px] font-bold text-[#239aaa] tracking-widest">
                  {s.kicker}
                </span>
              </div>
              <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                {s.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Native EVM Key ---------------------------- */

function NativeKeySection() {
  const points: { icon: string; label: string }[] = [
    {
      icon: "offline_bolt",
      label:
        "Standard EOA — no per-user smart-contract deploy on first transaction",
    },
    {
      icon: "verified",
      label: "Signatures verify natively in any EVM contract, on any chain",
    },
    {
      icon: "hub",
      label:
        "Drop-in with 1Shot's public relayers, public RPCs, and any wallet connector",
    },
    {
      icon: "savings",
      label:
        "No account-abstraction bundlers, no P-256 precompile dependencies, no custom validation contracts",
    },
  ];
  return (
    <section className="py-16 md:py-28 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              Native EVM, out of the box
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-5 leading-tight">
              A real EVM key —{" "}
              <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
                not a smart-wallet workaround.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              Most passkey wallets hand you a P-256 key — which forces you into
              a smart-contract wallet, on-chain signature validation, and
              per-user deployments just to send a transaction. The PRF pattern
              instead derives a{" "}
              <strong className="text-slate-900">
                native secp256k1 EVM private key
              </strong>{" "}
              on-device. Exactly what MetaMask, hardware wallets, and every EVM
              tool already speak.
            </p>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7">
              The result is a standard EOA that works everywhere — including{" "}
              <strong className="text-slate-900">
                1Shot's public relayers, out of the box
              </strong>
              . Sign a transaction in the iframe, hand the signed payload to a
              relayer, and it lands on-chain like any other EOA tx.
            </p>
            <ul className="grid gap-2.5">
              {points.map((p) => (
                <li key={p.label} className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-cyan-50 text-[#239aaa] flex items-center justify-center shrink-0">
                    <Icon name={p.icon} className="text-[18px]" />
                  </span>
                  <span className="text-slate-700 text-sm md:text-base pt-1.5 leading-relaxed">
                    {p.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2">
            <KeyComparisonCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function KeyComparisonCard() {
  const passkey = [
    "Passkey ceremony → P-256 key",
    "Deploy smart-contract wallet",
    "On-chain P-256 signature validation",
    "Bundler + paymaster → tx lands",
  ];
  const prf = [
    "Passkey → PRF → secp256k1 EOA key",
    "No contract to deploy",
    "Native ECDSA signature — verifies anywhere",
    "1Shot relayer → tx lands",
  ];
  return (
    <div className="relative bg-gradient-to-br from-slate-50 to-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 p-5 sm:p-6">
      <div className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-slate-500 mb-5">
        Key-type comparison
      </div>

      <div className="grid gap-4 sm:gap-5">
        {/* Typical passkey wallet path */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3 gap-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Typical passkey wallet
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
              P-256 · smart wallet
            </span>
          </div>
          <ol className="flex flex-col gap-2">
            {passkey.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-2.5 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2"
              >
                <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-bold font-mono shrink-0">
                  {i + 1}
                </span>
                <span className="text-slate-700 text-[12px] sm:text-[13px] font-semibold leading-tight">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* PRF wallet path */}
        <div className="rounded-2xl border border-[#239aaa]/40 bg-gradient-to-br from-cyan-50/70 to-white p-4 sm:p-5 shadow-md shadow-cyan-100/60">
          <div className="flex items-center justify-between mb-3 gap-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#239aaa]">
              PRF wallet · this pattern
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#239aaa] text-white text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
              secp256k1 · EOA
            </span>
          </div>
          <ol className="flex flex-col gap-2">
            {prf.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-2.5 bg-white border border-cyan-100 rounded-lg px-3 py-2"
              >
                <span className="w-5 h-5 rounded-full bg-[#239aaa] text-white flex items-center justify-center text-[10px] font-bold font-mono shrink-0">
                  {i + 1}
                </span>
                <span className="text-slate-800 text-[12px] sm:text-[13px] font-semibold leading-tight">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl bg-slate-900 text-slate-100 px-3.5 py-3">
          <Icon
            name="bolt"
            className="text-cyan-300 text-[18px] shrink-0 mt-0.5"
          />
          <div className="text-[12px] leading-relaxed">
            <span className="text-white font-semibold">
              Same key works with 1Shot relayers.
            </span>{" "}
            No bundler middleware, no contract upgrades, no chain-by-chain
            P-256 precompile guesswork.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Trust Boundary ---------------------------- */

function TrustBoundarySection() {
  const security = [
    "Private key derivation and signing stay client-side.",
    "Backend is limited to WebAuthn challenge generation + signature verification.",
    "No key export to server, logs, analytics pipelines, or third-party custody layers.",
    "Same-origin iframe isolation and CSP hardening improve defense-in-depth.",
  ];
  return (
    <section className="py-16 md:py-28 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Trust boundary
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Where keys live — and where they don't
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            One diagram tells security reviewers everything they need to know.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 items-stretch">
          <TrustBoundaryDiagram />
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 flex flex-col">
            <h3 className="font-headline text-xl font-bold text-slate-900 mb-5">
              Security positioning
            </h3>
            <ul className="space-y-3">
              {security.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#239aaa] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="check" className="text-[12px]" />
                  </span>
                  <span className="text-slate-700 text-sm md:text-base leading-relaxed">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBoundaryDiagram() {
  const clientItems = [
    { icon: "fingerprint", label: "Passkey ceremony" },
    { icon: "key_vertical", label: "PRF output · HKDF" },
    { icon: "vpn_key", label: "secp256k1 private key" },
    { icon: "draw", label: "Transaction signer" },
  ];
  const serverItems = [
    { icon: "shuffle", label: "Challenge generation" },
    { icon: "verified", label: "Signature verification" },
  ];
  return (
    <div className="relative rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-5 md:p-6 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-5 items-stretch">
        {/* Client zone */}
        <div className="rounded-2xl border-2 border-dashed border-[#239aaa]/50 bg-cyan-50/40 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#239aaa]">
              Client · secure zone
            </span>
            <Icon name="lock" className="text-[#239aaa] text-[16px]" />
          </div>
          <ul className="space-y-2">
            {clientItems.map((i) => (
              <li
                key={i.label}
                className="flex items-center gap-2 bg-white rounded-lg border border-cyan-100 px-2.5 py-2"
              >
                <Icon
                  name={i.icon}
                  className="text-[#239aaa] text-[14px] shrink-0"
                />
                <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                  {i.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Boundary — vertical column on desktop, horizontal row on mobile */}
        <div className="relative flex md:flex-col items-center justify-between py-1 md:py-2 px-2 md:px-0 gap-2 md:gap-0">
          <div
            aria-hidden
            className="absolute md:inset-y-0 md:left-1/2 md:-translate-x-1/2 md:w-px md:border-l-2 md:border-t-0 inset-x-0 top-1/2 -translate-y-1/2 h-px border-t-2 border-dashed border-slate-300"
          />
          <div className="relative z-10 bg-white border border-slate-200 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-500">
            Boundary
          </div>
          <div className="relative z-10 bg-white border border-slate-200 rounded-full w-7 h-7 flex items-center justify-center">
            <Icon
              name="arrow_forward"
              className="text-slate-500 text-[14px] md:rotate-90"
            />
          </div>
          <div className="relative z-10 bg-white border border-slate-200 rounded-full px-2 py-1 text-[9px] font-semibold text-slate-500">
            public key
          </div>
        </div>

        {/* Server zone */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Server zone
            </span>
            <Icon name="cloud" className="text-slate-400 text-[16px]" />
          </div>
          <ul className="space-y-2">
            {serverItems.map((i) => (
              <li
                key={i.label}
                className="flex items-center gap-2 bg-white rounded-lg border border-slate-100 px-2.5 py-2"
              >
                <Icon
                  name={i.icon}
                  className="text-slate-500 text-[14px] shrink-0"
                />
                <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                  {i.label}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-lg bg-white/80 border border-dashed border-slate-300 px-2.5 py-2">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">
              Not present
            </div>
            <div className="text-[11px] text-slate-500 italic leading-snug">
              private keys · PRF output · seed material
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Comparison ------------------------------ */

function ComparisonSection() {
  const rows: { label: string; values: [string, string, string] }[] = [
    {
      label: "User install required",
      values: ["Yes — browser extension", "No — hosted", "No — native passkey"],
    },
    {
      label: "Key custody",
      values: ["User (extension vendor)", "Vendor holds keys", "User — client-only"],
    },
    {
      label: "Source-code control",
      values: ["Vendor-controlled", "Vendor-controlled", "Full ownership"],
    },
    {
      label: "Iframe embeddable",
      values: ["No", "Limited · custody-bound", "Yes · same-origin isolation"],
    },
    {
      label: "Server key exposure",
      values: ["None", "Full custody", "None"],
    },
  ];
  const columns: {
    title: string;
    sub: string;
    tone: "neutral" | "warn" | "brand";
  }[] = [
    { title: "Extension wallet", sub: "MetaMask-style", tone: "neutral" },
    { title: "Hosted custodial", sub: "SaaS wallet vendor", tone: "warn" },
    { title: "Embedded PRF", sub: "This pattern", tone: "brand" },
  ];
  return (
    <section className="py-16 md:py-28 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            No third-party dependency
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            How it compares
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Three wallet models, side-by-side.
          </p>
        </div>

        <div className="overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="min-w-[720px] bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            {/* Header row */}
            <div className="grid grid-cols-[1.2fr_repeat(3,1fr)] border-b border-slate-100">
              <div className="p-5 bg-slate-50/60" />
              {columns.map((c) => (
                <div
                  key={c.title}
                  className={`p-5 border-l border-slate-100 ${
                    c.tone === "brand"
                      ? "bg-gradient-to-br from-cyan-50 to-white"
                      : c.tone === "warn"
                        ? "bg-amber-50/40"
                        : "bg-slate-50/60"
                  }`}
                >
                  <div
                    className={`font-headline font-bold text-sm md:text-base ${
                      c.tone === "brand" ? "text-[#1d7f8d]" : "text-slate-900"
                    }`}
                  >
                    {c.title}
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-slate-500 font-bold mt-0.5">
                    {c.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* Rows */}
            {rows.map((row, idx) => (
              <div
                key={row.label}
                className={`grid grid-cols-[1.2fr_repeat(3,1fr)] ${
                  idx < rows.length - 1 ? "border-b border-slate-100" : ""
                }`}
              >
                <div className="p-4 md:p-5 bg-slate-50/60 flex items-center text-sm font-semibold text-slate-700">
                  {row.label}
                </div>
                {row.values.map((v, i) => {
                  const isBrand = i === 2;
                  return (
                    <div
                      key={i}
                      className={`p-4 md:p-5 border-l border-slate-100 text-sm leading-relaxed ${
                        isBrand
                          ? "bg-cyan-50/30 text-slate-900 font-semibold"
                          : "text-slate-600"
                      }`}
                    >
                      {v}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Sequence Flow ------------------------------ */

function SequenceFlowSection() {
  const lanes = ["User", "Parent App", "Wallet Iframe", "Server"];
  const messages: { from: number; to: number; label: string; tone?: "reply" }[] =
    [
      { from: 0, to: 1, label: "Click sign-in" },
      { from: 1, to: 3, label: "Request options" },
      { from: 3, to: 1, label: "Challenge + PRF salt", tone: "reply" },
      { from: 1, to: 2, label: "signIn(username)" },
      { from: 2, to: 0, label: "Face ID / PIN prompt" },
      { from: 0, to: 2, label: "Biometric OK", tone: "reply" },
      { from: 2, to: 2, label: "HKDF → secp256k1" },
      { from: 2, to: 3, label: "Auth response" },
      { from: 3, to: 2, label: "Session", tone: "reply" },
      { from: 2, to: 1, label: "Ready · address only", tone: "reply" },
    ];
  return (
    <section className="py-16 md:py-28 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Sequence flow
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Registration &amp; signing at a glance
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A swimlane for technical buyers and security reviewers: who talks
            to whom, and what the payload actually is.
          </p>
        </div>

        <div className="overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="min-w-[720px] bg-slate-50/60 rounded-3xl border border-slate-100 p-6 md:p-8">
            {/* Lane headers */}
            <div className="grid grid-cols-4 gap-3 mb-5">
              {lanes.map((l, i) => (
                <div
                  key={l}
                  className={`rounded-xl px-3 py-2.5 text-center text-xs md:text-sm font-headline font-bold ${
                    i === 2
                      ? "bg-[#239aaa] text-white"
                      : "bg-white border border-slate-200 text-slate-800"
                  }`}
                >
                  {l}
                </div>
              ))}
            </div>

            {/* Messages */}
            <ol className="relative grid grid-cols-4 gap-x-3 gap-y-2">
              {/* Lane lines */}
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  aria-hidden
                  className="absolute top-0 bottom-0"
                  style={{
                    left: `calc(${(i + 0.5) * 25}% - 1px)`,
                    width: 2,
                    background:
                      "repeating-linear-gradient(to bottom, #e2e8f0 0 6px, transparent 6px 12px)",
                  }}
                />
              ))}

              {messages.map((m, i) => (
                <SequenceMessage key={i} msg={m} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function SequenceMessage({
  msg,
}: {
  msg: { from: number; to: number; label: string; tone?: "reply" };
}) {
  const { from, to, label, tone } = msg;
  const min = Math.min(from, to);
  const span = Math.abs(to - from) + 1;
  const self = from === to;
  const reply = tone === "reply";
  return (
    <li
      className="relative z-10"
      style={{ gridColumnStart: min + 1, gridColumnEnd: `span ${span}` }}
    >
      <div
        className={`relative flex items-center gap-2 rounded-lg px-3 py-2 shadow-sm border text-[11px] md:text-xs font-semibold ${
          self
            ? "bg-cyan-50/80 border-cyan-200 text-[#1d7f8d] italic"
            : reply
              ? "bg-white border-slate-200 text-slate-700"
              : "bg-[#239aaa] text-white border-[#239aaa]"
        }`}
      >
        {!self ? (
          <Icon
            name={
              from > to
                ? "arrow_back"
                : reply
                  ? "arrow_back"
                  : "arrow_forward"
            }
            className={`text-[14px] shrink-0 ${
              reply ? "text-slate-400" : "text-white/80"
            } ${from > to && !reply ? "text-white/80" : ""}`}
          />
        ) : (
          <Icon
            name="autorenew"
            className="text-[#239aaa] text-[14px] shrink-0"
          />
        )}
        <span className="truncate">{label}</span>
      </div>
    </li>
  );
}

/* ---------------------------- Compatibility Card ---------------------------- */

function CompatibilitySection() {
  return (
    <section className="py-16 md:py-28 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Compatibility &amp; fallback
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            PRF-first, with a path for every user
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            PRF is the happy path. For platforms that don't support it yet —
            we ship a graceful LongBlob + recovery-phrase fallback so no user
            is left out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <CompatPath
            kicker="Primary"
            title="PRF-first flow"
            tone="brand"
            icon="fingerprint"
            support="Chrome · Safari · Edge · Android (Chrome) · macOS · iOS 17+"
            points={[
              "Deterministic HKDF → secp256k1 derivation",
              "One passkey = one wallet, per credential",
              "Zero client-side secrets persisted",
            ]}
          />
          <CompatPath
            kicker="Fallback"
            title="LongBlob + recovery phrase"
            tone="neutral"
            icon="shield"
            support="Firefox-for-Android · in-app webviews · legacy authenticators"
            points={[
              "32-byte key stored inside the credential via credBlob / largeBlob",
              "Multiple passkeys can share the same wallet",
              "AES-256 recovery phrase encrypts a server-side backup ciphertext",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function CompatPath({
  kicker,
  title,
  tone,
  icon,
  support,
  points,
}: {
  kicker: string;
  title: string;
  tone: "brand" | "neutral";
  icon: string;
  support: string;
  points: string[];
}) {
  const brand = tone === "brand";
  return (
    <div
      className={`rounded-3xl p-6 md:p-8 border ${
        brand
          ? "border-[#239aaa]/40 bg-gradient-to-br from-cyan-50/70 to-white shadow-xl shadow-cyan-100/40"
          : "border-slate-100 bg-white shadow-sm"
      }`}
    >
      <div className="flex items-center justify-between mb-5">
        <div
          className={`text-[10px] font-bold uppercase tracking-[0.3em] ${
            brand ? "text-[#239aaa]" : "text-slate-500"
          }`}
        >
          {kicker}
        </div>
        <span
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            brand ? "bg-[#239aaa] text-white" : "bg-slate-100 text-slate-600"
          }`}
        >
          <Icon name={icon} className="text-[20px]" />
        </span>
      </div>
      <h3 className="font-headline text-xl md:text-2xl font-extrabold text-slate-900 mb-3">
        {title}
      </h3>
      <div className="text-[11px] font-mono text-slate-500 mb-5 leading-snug">
        {support}
      </div>
      <ul className="space-y-2.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5">
            <span
              className={`w-4 h-4 rounded-full shrink-0 mt-0.5 flex items-center justify-center ${
                brand ? "bg-[#239aaa] text-white" : "bg-slate-200 text-slate-600"
              }`}
            >
              <Icon name="check" className="text-[11px]" />
            </span>
            <span className="text-sm text-slate-700 leading-relaxed">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------- Use Cases ------------------------------- */

function UseCasesSection() {
  const uses = [
    {
      icon: "smartphone",
      title: "Embedded wallets for consumer apps",
      body: "Add a native wallet to your product without a wallet browser extension.",
    },
    {
      icon: "rocket_launch",
      title: "Passkey-first onboarding",
      body: "Replace seed-phrase onboarding with a single biometric tap for Web3 products.",
    },
    {
      icon: "store",
      title: "Browser-native wallets",
      body: "Wallet-as-a-pattern: absolutely no user limits or dependencies on external providers.",
    },
    {
      icon: "hub",
      title: "Partner portals with delegated access",
      body: "Secure, policy-bound wallet access for partners who should not hold keys directly.",
    },
    {
      icon: "extension",
      title: "Developer platforms with wallet features",
      body: "Expose wallet actions to customer apps via iframe — without inheriting their custody risk.",
    },
  ];
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-12 items-start">
          <div>
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              Built for control and interoperability
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-5">
              Grow distribution without handing over your wallet.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              You don't have to choose between ownership and ecosystem
              compatibility. Keep full control over wallet logic, policies, and
              source code — and still let external apps integrate your wallet
              through a clean embedded interface.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Grow distribution without handing core wallet infrastructure to
              a third-party provider.
            </p>
          </div>

          <div>
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-slate-500 mb-5">
              Ideal use cases
            </div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {uses.map((u) => (
                <li
                  key={u.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 hover:bg-white hover:border-cyan-200 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-50 text-[#239aaa] mb-3">
                    <Icon name={u.icon} className="text-[18px]" />
                  </span>
                  <div className="font-headline font-bold text-slate-900 text-sm mb-1.5">
                    {u.title}
                  </div>
                  <div className="text-[13px] text-slate-600 leading-relaxed">
                    {u.body}
                  </div>
                </li>
              ))}
            </ul>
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
          We're pairing with a small set of launch partners building consumer
          apps, white-labeled wallets, and delegated-access portals. Let's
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
