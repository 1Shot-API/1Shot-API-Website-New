import type { Metadata } from "next";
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

const PATH = "/solutions/conduit";
const TITLE = "1Shot Conduit | Agentic Web3 for Any Wallet";
const DESCRIPTION =
  "Turn any wallet into an agent-ready wallet. 1Shot Conduit is a non-custodial permission relayer, LLM-native API, and whitelabel UI built on EIP-7710/7715 — so any LLM can transact for a user within limits they signed.";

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
  name: "1Shot Conduit",
  serviceType: "Agentic Web3 permission relayer",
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
    { "@type": "ListItem", position: 3, name: "1Shot Conduit", item: absoluteUrl(PATH) },
  ],
};

export default function ConduitPage() {
  return (
    <>
      <JsonLd data={[SERVICE_JSONLD, BREADCRUMB_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <ValuePropsSection />
        <ComponentsSection />
        <FlowSection />
        <StandardsCallout />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative py-24 md:py-32 px-8 overflow-hidden bg-slate-50">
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
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-cyan-100/40 blur-[140px] rounded-full -mt-48 pointer-events-none"
      />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-[#239aaa] font-bold text-xs uppercase tracking-widest mb-6 border border-cyan-100">
          <span className="material-symbols-outlined text-sm">
            smart_toy
          </span>
          Agentic Web3 · EIP-7710 / 7715
        </div>
        <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
          <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
            1Shot Conduit
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Turn any wallet into an agent-ready wallet. Conduit is a
          non-custodial permission relayer, LLM-native API, and whitelabel UI
          built on <strong className="text-slate-800">EIP-7710 / 7715</strong>
          {" "}— so any AI agent can transact on a user's behalf, strictly
          within limits the user signed themselves.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="mailto:info@1shotapi.com?subject=1Shot%20Conduit%20early%20access"
            className="bg-[#239aaa] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1d7f8d] transition-colors"
          >
            Request Early Access
          </a>
          <a
            href="https://eips.ethereum.org/EIPS/eip-7710"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-slate-700 border border-slate-200 font-semibold px-6 py-3 rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2"
          >
            Read the standard
            <span className="material-symbols-outlined text-base">
              open_in_new
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ValuePropsSection() {
  const props = [
    {
      icon: "verified_user",
      title: "Fully non-custodial",
      body: "Built on open EIP-7715 / 7710 wallet standards. Users sign their own permission contexts — Conduit never holds keys, only relays what the user already authorized.",
    },
    {
      icon: "payments",
      title: "A new revenue line for wallets",
      body: "Wallets that integrate Conduit can charge their own fees on top of every agentic transaction. A compounding revenue stream on a surface that's currently free.",
    },
    {
      icon: "download_done",
      title: "Zero new installs for users",
      body: "No browser extension, no companion app. Users paste a prompt into any agentic environment they already use — OpenClaw, Codex, Cursor, Replit, etc. — and it just works.",
    },
  ];
  return (
    <section className="py-20 md:py-24 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Agentic Web3, without the custody risk
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Conduit is the bridge between LLMs and existing self-custody
            wallets. It doesn't replace your wallet — it extends it.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {props.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6"
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-50 text-[#239aaa] mb-5">
                <span className="material-symbols-outlined text-[22px]">
                  {p.icon}
                </span>
              </div>
              <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                {p.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComponentsSection() {
  const components = [
    {
      kicker: "01 · Relayer",
      icon: "compare_arrows",
      title: "Permissionless EIP-7710 relayer",
      body: "A public relayer that accepts any EIP-7710-compatible transaction with its signed permission context and executes it on the target chain. Gas is paid by the caller in stablecoin — no native-token juggling, no whitelists.",
      bullets: [
        "Any chain the user's wallet supports",
        "Stablecoin-denominated gas fees",
        "No signup, no allowlist — permissionless",
      ],
    },
    {
      kicker: "02 · API",
      icon: "api",
      title: "LLM-native webfetch API",
      body: "Conduit stores a user's signed 7710 permission context and automatically generates dynamic GET/POST routes that any AI agent can call. Drop an API key in the request body and the LLM can trigger delegated transactions — only within the bounds the user already authorized.",
      bullets: [
        "Dynamic routes per permission context",
        "Webfetch-compatible — works in any LLM tool-call surface",
        "Stateless, auth-in-body — no OAuth dance",
      ],
    },
    {
      kicker: "03 · UI",
      icon: "dashboard_customize",
      title: "Whitelabel permission builder",
      body: "A drop-in UI that wallets can rebrand. Users compose an EIP-7710 / 7715 permission context for their use case, sign it with their existing wallet, and get back a copy-pasteable system prompt containing the API key plus the routes the LLM is allowed to hit.",
      bullets: [
        "Configurable scopes, limits, and expirations",
        "Signed with the user's existing wallet",
        "One-tap prompt export for ChatGPT, Claude, Cursor, Replit…",
      ],
    },
  ];

  return (
    <section className="py-20 md:py-28 px-8 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Three components
          </div>
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            One integrated stack
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Use any component on its own, or combine all three for an
            end-to-end agentic-transaction pipeline.
          </p>
        </div>

        <div className="space-y-6">
          {components.map((c) => (
            <div
              key={c.title}
              className="grid md:grid-cols-12 gap-6 md:gap-10 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-10"
            >
              <div className="md:col-span-4 flex flex-col">
                <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-4">
                  {c.kicker}
                </div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                  <span className="material-symbols-outlined text-[24px]">
                    {c.icon}
                  </span>
                </div>
                <h3 className="font-headline text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                  {c.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-slate-700 text-base leading-relaxed mb-5">
                  {c.body}
                </p>
                <ul className="space-y-2">
                  {c.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="material-symbols-outlined text-[#239aaa] text-[18px] shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FlowSection() {
  return (
    <section className="py-20 md:py-28 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16 md:mb-24">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            The user flow
          </div>
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            From wallet to working agent in three taps
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            The user stays in control the entire time. Conduit only ever
            executes what they've already signed.
          </p>
        </div>

        <div className="flex flex-col gap-24 md:gap-32">
          <FlowStep
            step={1}
            title="Sign the permission"
            body="User picks scopes, limits, and an expiration, then signs an EIP-7710 / 7715 permission context with the wallet they already own. Nothing is custodial — the wallet just hands Conduit a signed capability."
            tone="from-indigo-50 to-indigo-100/40"
            visualSide="right"
          >
            <PermissionDialogMock />
          </FlowStep>
          <FlowStep
            step={2}
            title="Copy the system prompt"
            body="Conduit generates a pre-set system prompt containing the permission ID, API key, and the exact routes the LLM is allowed to hit. One click, ready to paste into any model."
            tone="from-cyan-50 to-cyan-100/40"
            visualSide="left"
          >
            <AgentSelectMock />
          </FlowStep>
          <FlowStep
            step={3}
            title="Use in any LLM"
            body="Paste the prompt into any LLM context with web request tools. The user asks in plain English — the model calls Conduit's API, Conduit relays, and the transaction lands on-chain within the signed limits."
            tone="from-slate-100 to-slate-200/60"
            visualSide="right"
          >
            <MobileLLMMock />
          </FlowStep>
        </div>
      </div>
    </section>
  );
}

function FlowStep({
  step,
  title,
  body,
  tone,
  visualSide,
  children,
}: {
  step: number;
  title: string;
  body: string;
  tone: string;
  visualSide: "left" | "right";
  children: React.ReactNode;
}) {
  const visualOnRight = visualSide === "right";
  return (
    <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      {/* Text column */}
      <div className={visualOnRight ? "md:order-1" : "md:order-2"}>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 rounded-full bg-[#239aaa] text-white flex items-center justify-center font-headline font-extrabold text-lg shadow-sm">
            {step}
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-[#239aaa]/40 to-transparent" />
        </div>
        <h3 className="font-headline text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 mb-4">
          {title}
        </h3>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          {body}
        </p>
      </div>

      {/* Visual column */}
      <div className={visualOnRight ? "md:order-2" : "md:order-1"}>
        <div
          className={`relative h-[520px] w-full rounded-3xl bg-gradient-to-b ${tone} border border-slate-100 p-5 md:p-6 overflow-hidden flex items-center justify-center shadow-sm`}
        >
          <div className="w-full h-full flex items-center justify-center">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Visual mocks ---------------------------- */

function PermissionDialogMock() {
  const capabilities = [
    "$50 daily spend allowance on BSC",
    "Allow swaps from USDC to WBTC",
    "Expires in 3 days",
  ];
  return (
    <div className="w-full max-w-[340px] bg-slate-200/90 backdrop-blur-sm rounded-[24px] border border-slate-300/80 shadow-xl p-5 text-slate-900 select-none">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-headline text-[18px] font-extrabold leading-tight">
            Connect to AI Agent
          </h4>
          <p className="text-slate-500 text-xs mt-1">
            Delegate EIP-7715 session management
          </p>
        </div>
        <Icon name="close" className="text-slate-400 text-[20px]" />
      </div>

      <div className="bg-indigo-50/80 rounded-2xl border border-indigo-100 p-4 mb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shrink-0">
            <Icon name="auto_awesome" className="text-[20px]" />
          </div>
          <div className="min-w-0">
            <div className="font-headline font-bold text-[13px] leading-tight">
              Let my ClawBot buy WBTC
            </div>
          </div>
        </div>
        <div className="border-t border-indigo-100 pt-3">
          <div className="text-[11px] font-bold text-slate-900 mb-2">
            Requested Capabilities:
          </div>
          <ul className="space-y-1.5 text-[11px] text-slate-700">
            {capabilities.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Icon name="check" className="text-[10px]" />
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="w-full bg-blue-700 text-white font-headline font-bold text-[13px] py-2.5 rounded-xl mb-3 shadow-sm"
      >
        Confirm Permission Delegation
      </button>
      <div className="text-center text-[12px] font-semibold text-slate-800 mb-4">
        View Technical Schema
      </div>

      <div className="bg-indigo-50/80 rounded-xl border border-indigo-100 p-2.5 flex items-start gap-2 text-[10px] italic text-slate-600 leading-snug">
        <Icon
          name="shield"
          className="text-slate-500 text-[14px] not-italic shrink-0"
        />
        <span>
          This action requires a one-time signature from your hardware wallet.
        </span>
      </div>
    </div>
  );
}

function AgentSelectMock() {
  const agents = [
    {
      name: "Codex",
      sub: "CLI coding agent",
      logo: "/images/logos/agents/codex-color.svg",
      bg: "bg-slate-100",
      selected: true,
    },
    {
      name: "OpenClaw",
      sub: "Agentic helper",
      logo: "/images/logos/agents/openclaw-dark.svg",
      bg: "bg-amber-50",
    },
    {
      name: "Replit",
      sub: "Cloud execution",
      logo: "/images/logos/agents/replit-logo.svg",
      bg: "bg-slate-100",
    },
    {
      name: "Cursor",
      sub: "IDE native",
      logo: "/images/logos/agents/cursor-logo.svg",
      bg: "bg-slate-900",
    },
  ];
  return (
    <div className="w-full max-w-[340px] bg-white/95 rounded-[22px] border border-slate-200 shadow-xl overflow-hidden text-slate-900 select-none">
      {/* Header: "Codex Wallet Budget" */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <div className="min-w-0">
          <div className="font-headline font-bold text-[13px] leading-tight">
            Codex Wallet Budget
          </div>
          <div className="text-[9px] font-mono text-slate-500 tracking-tight truncate">
            ID: PERM_0x7715_AUTO_DEFI
          </div>
        </div>
        <Icon name="close" className="text-slate-400 text-[18px] shrink-0" />
      </div>

      {/* Agent chooser — compact 2x2 grid */}
      <div className="px-4 py-3 bg-slate-50/70 border-b border-slate-100">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
          Select Agent
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {agents.map((a) => (
            <div
              key={a.name}
              className={`flex items-center gap-2 rounded-lg border p-1.5 ${
                a.selected
                  ? "bg-white border-blue-500 shadow-sm"
                  : "bg-white/70 border-slate-100"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-md ${a.bg} flex items-center justify-center shrink-0 p-0.5`}
              >
                <img
                  src={a.logo}
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold leading-tight truncate">
                  {a.name}
                </div>
                <div className="text-[8.5px] text-slate-500 leading-tight truncate">
                  {a.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System prompt card */}
      <div className="p-4">
        <div className="bg-indigo-50/60 rounded-xl border border-indigo-100 p-3 mb-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-[9px] font-bold uppercase tracking-widest text-blue-700">
              Pre-set System Prompt
            </div>
            <Icon name="content_copy" className="text-blue-700 text-[13px]" />
          </div>
          <pre className="text-[9px] font-mono leading-[1.5] text-slate-700 whitespace-pre-wrap">
            <span className="text-blue-700">{`// EIP-7715 Authorization Context`}</span>
            {"\n\n"}
            <span className="font-bold">ACT AS:</span> Financial Ops Agent
            {"\n"}
            <span className="font-bold">PERMISSION_ID:</span> 0x7715…a4f1
            {"\n"}
            <span className="font-bold">WALLET_ENDPOINT:</span>
            {"\n"}
            https://api.1shotapi.com/conduit/session
            {"\n\n"}
            <span className="italic text-slate-600">
              &quot;You are granted temporary delegation keys to perform
              &apos;swap&apos; and &apos;transfer&apos; within…
            </span>
          </pre>
        </div>

        <button
          type="button"
          className="w-full bg-blue-700 text-white font-headline font-bold text-[13px] py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm"
        >
          Launch with Context
          <Icon name="rocket_launch" className="text-[16px]" />
        </button>
      </div>
    </div>
  );
}

function MobileLLMMock() {
  return (
    <div className="relative w-[230px] h-[470px] bg-slate-950 rounded-[40px] border-[6px] border-slate-900 shadow-2xl overflow-hidden select-none">
      {/* Camera notch */}
      <div
        aria-hidden
        className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-900 rounded-full z-20"
      />

      {/* Status bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-2 pb-1 text-white text-[10px] font-semibold z-10">
        <span>1:32</span>
        <div className="flex items-center gap-1 text-[11px]">
          <Icon name="signal_cellular_alt" className="text-[11px]" />
          <Icon name="wifi" className="text-[11px]" />
          <Icon name="battery_5_bar" className="text-[12px]" />
        </div>
      </div>

      {/* ChatGPT app bar */}
      <div className="absolute top-8 left-0 right-0 flex items-center justify-between px-3 py-2 z-10">
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center">
            <Icon name="menu" className="text-slate-300 text-[14px]" />
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800">
            <Icon name="auto_awesome" className="text-indigo-400 text-[12px]" />
            <span className="text-indigo-300 text-[11px] font-semibold">
              Upgrade
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center">
            <Icon name="person_add" className="text-slate-300 text-[13px]" />
          </div>
          <div className="w-7 h-7 rounded-full border border-dashed border-slate-600" />
        </div>
      </div>

      {/* Chat area — injected system prompt as first user message */}
      <div className="absolute top-[68px] bottom-[72px] left-0 right-0 px-3 overflow-hidden flex flex-col justify-end gap-2">
        <div className="flex justify-end">
          <div className="max-w-[85%] bg-slate-800 text-white rounded-2xl rounded-br-md px-2.5 py-2 shadow-sm">
            <pre className="text-[7px] font-mono leading-[1.55] text-slate-100 whitespace-pre-wrap break-words">
              <span className="text-indigo-300">{`// EIP-7715 Authorization Context`}</span>
              {"\n\n"}
              <span className="font-bold">ACT AS:</span> Financial Ops Agent
              {"\n"}
              <span className="font-bold">PERMISSION_ID:</span> 0x7715…a4f1
              {"\n"}
              <span className="font-bold">WALLET_ENDPOINT:</span>
              {"\n"}
              https://api.1shotapi.com/conduit/session
              {"\n\n"}
              <span className="italic text-slate-300">
                &quot;You are granted temporary session keys to perform
                &apos;swap&apos; and &apos;liquidity_provision&apos; within…
              </span>
            </pre>
          </div>
        </div>
        <div
          aria-hidden
          className="flex items-center gap-1 pl-1 text-slate-500 text-[8px]"
        >
          <span className="w-1 h-1 rounded-full bg-slate-500 animate-pulse" />
          <span className="w-1 h-1 rounded-full bg-slate-500 animate-pulse [animation-delay:120ms]" />
          <span className="w-1 h-1 rounded-full bg-slate-500 animate-pulse [animation-delay:240ms]" />
        </div>
      </div>

      {/* Input bar — user's natural-language follow-up */}
      <div className="absolute bottom-5 left-3 right-3 flex items-center gap-2 z-10">
        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
          <Icon name="add" className="text-slate-300 text-[16px]" />
        </div>
        <div className="flex-1 min-w-0 flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-full px-3 py-2">
          <span className="flex-1 min-w-0 text-white text-[11px] truncate">
            Send $10 to{" "}
            <span className="underline decoration-blue-400 decoration-[1.5px] underline-offset-[3px]">
              Alex
            </span>
            <span className="inline-block w-[1px] h-3 align-middle bg-blue-400 ml-0.5 animate-pulse" />
          </span>
          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
            <Icon name="arrow_upward" className="text-slate-900 text-[14px]" />
          </div>
        </div>
      </div>

      {/* Home indicator */}
      <div
        aria-hidden
        className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-20 h-1 bg-slate-700 rounded-full"
      />
    </div>
  );
}

function StandardsCallout() {
  return (
    <section className="py-16 md:py-20 px-8 bg-slate-900 text-slate-100">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-cyan-300 font-bold text-xs uppercase tracking-widest mb-5 border border-white/10">
            <span className="material-symbols-outlined text-sm">
              hub
            </span>
            Built on open standards
          </div>
          <h2 className="font-headline text-2xl md:text-3xl font-extrabold tracking-tight mb-4">
            EIP-7715 for permission requests. EIP-7710 for delegated execution.
          </h2>
          <p className="text-slate-300 leading-relaxed max-w-2xl">
            Conduit doesn't invent a new standard — it implements the ones the
            Ethereum community is converging on. Any wallet that supports 7715
            / 7710 works out of the box, and every permission context issued
            through Conduit is portable beyond it.
          </p>
        </div>
        <div className="flex flex-col gap-3 shrink-0">
          <a
            href="https://eips.ethereum.org/EIPS/eip-7715"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-4 px-5 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <span className="font-mono text-sm font-semibold">EIP-7715</span>
            <span className="material-symbols-outlined text-base text-slate-400">
              open_in_new
            </span>
          </a>
          <a
            href="https://eips.ethereum.org/EIPS/eip-7710"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-4 px-5 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <span className="font-mono text-sm font-semibold">EIP-7710</span>
            <span className="material-symbols-outlined text-base text-slate-400">
              open_in_new
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="py-20 md:py-28 px-8 bg-slate-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-headline text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
          Ready to ship the first agentic wallet
          <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
            {" "}in your category?
          </span>
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          We're onboarding a small group of wallets and AI-first apps for the
          Conduit launch. If that's you, let's talk.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="mailto:info@1shotapi.com?subject=1Shot%20Conduit%20launch%20partner"
            className="bg-[#239aaa] text-white font-semibold px-8 py-4 rounded-lg hover:bg-[#1d7f8d] transition-colors inline-block"
          >
            Become a launch partner
          </a>
          <a
            href="/"
            className="bg-white text-slate-700 border border-slate-200 font-semibold px-8 py-4 rounded-lg hover:bg-slate-50 transition-colors inline-block"
          >
            Back to home
          </a>
        </div>
      </div>
    </section>
  );
}
