import type { Metadata } from "next";
import type { ReactNode } from "react";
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
import { InstallCommand } from "../webauthn-prf-wallet/InstallCommand";
import { NamefiCustomerSpotlight } from "../../components/NamefiCustomerSpotlight";

const PATH = "/solutions/devplatform";
const TITLE = "1Shot API | Self-service Web3 Platform";
const DESCRIPTION =
  "Institutional-grade server wallets, prebuilt smart-contract skills, a unified transaction dashboard, and real-time webhooks — all in one developer platform.";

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
  name: "1Shot Developer Platform",
  serviceType: "Web3 developer platform",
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
    { "@type": "ListItem", position: 3, name: "Developer Platform", item: absoluteUrl(PATH) },
  ],
};

export default function DevPlatformPage() {
  return (
    <>
      <JsonLd data={[SERVICE_JSONLD, BREADCRUMB_JSONLD]} />
      <Nav />
      <main className="pt-20">
        <HeroSection />
        <NamefiCustomerSpotlight />
        <PillarsSection />
        <WalletsMockSection />
        <TransactionsMockSection />
        <PricingSection />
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

      <div className="relative z-10 w-full min-w-0 max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 text-[#239aaa] font-bold text-xs uppercase tracking-widest mb-6 border border-cyan-100">
            <Icon name="dashboard" className="text-sm" />
            Self-service Web3 Platform
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-5 leading-[1.08] [overflow-wrap:anywhere]">
            One platform to ship{" "}
            <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
              production-grade Web3
            </span>{" "}
            — without the boilerplate.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed">
            Server wallets, prebuilt contract skills, a unified transaction
            dashboard, and real-time webhooks. The full stack for teams building
            agents, neobanks, and money flows on EVM.
          </p>
        </div>

        <div className="lg:col-span-5 w-full min-w-0">
          <div className="relative rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm shadow-xl shadow-slate-200/50 p-6 sm:p-7 flex flex-col gap-6">
            <div className="flex flex-wrap gap-3">
              <a
                href="https://app.1shotapi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#239aaa] px-5 py-3 text-white font-semibold hover:bg-[#1d7f8d] transition-colors"
              >
                Launch the dashboard
                <Icon name="arrow_outward" className="text-base" />
              </a>
              <a
                href="https://docs.1shotapi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-5 py-3 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                View documentation
                <Icon name="open_in_new" className="text-base" />
              </a>
            </div>

            <div className="w-full min-w-0">
              <InstallCommand
                command="npx skills add 1Shot-API/skills/1shot-api"
                label="Install the 1Shot API skill"
              />
            </div>

            <div>
              <div className="text-[10px] font-label font-bold uppercase tracking-widest text-slate-500 mb-3">
                Plug the 1Shot MCP into your coding agent
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://cursor.com/en-US/install-mcp?name=1Shot%20API&config=eyJ1cmwiOiJodHRwczovL21jcC4xc2hvdGFwaS5jb20vbWNwIiwidHJhbnNwb3J0Ijoic3RyZWFtYWJsZUh0dHAiLCJhdXRoIjp7IkNMSUVOVF9JRCI6IlA1SmR1dzgwdnBWQUlOZ1c4bG5Od2dhazlBTGdmQklTIiwic2NvcGVzIjpbIm9wZW5pZCIsInByb2ZpbGUiLCJlbWFpbCIsIm9mZmxpbmVfYWNjZXNzIl19LCJoZWFkZXJzIjp7fX0%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex transition-transform hover:-translate-y-0.5"
                  aria-label="Add 1Shot API MCP to Cursor"
                >
                  <img
                    src="/images/logos/agents/add-to-cursor.svg"
                    alt="Add to Cursor"
                    width={140}
                    height={32}
                    decoding="async"
                    className="h-8 w-auto"
                  />
                </a>
                <a
                  href="https://replit.com/integrations?mcp=eyJkaXNwbGF5TmFtZSI6IjFTaG90IEFQSSIsImJhc2VVcmwiOiJodHRwczovL21jcC4xc2hvdGFwaS5jb20vbWNwIn0="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex transition-transform hover:-translate-y-0.5"
                  aria-label="Add 1Shot API MCP to Replit"
                >
                  <img
                    src="/images/logos/agents/add-to-replit.svg"
                    alt="Add to Replit"
                    width={140}
                    height={36}
                    decoding="async"
                    className="h-9 w-auto"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Pillars ------------------------------ */

function PillarsSection() {
  const pillars: { icon: string; title: string; body: ReactNode }[] = [
    {
      icon: "inventory_2",
      title: "Import verified contracts or bring your own",
      body: (
        <>
          Pull from the{" "}
          <Link
            href="/1shotprompts"
            className="font-semibold text-[#239aaa] hover:underline"
          >
            1Shot Prompts
          </Link>{" "}
          library of pre-verified smart contracts, or generate endpoints for any
          custom, unverified contract with or without an ABI.
        </>
      ),
    },
    {
      icon: "groups",
      title: "Unlimited team members",
      body: "Invite your whole org at no extra cost. Role-based access, per-project permissions, and SSO-friendly auth out of the box.",
    },
    {
      icon: "receipt_long",
      title: "Unified transaction history dashboard",
      body: "Every API-driven tx across every chain in one view — status, gas, counterparties, and calldata. Export full transaction history.",
    },
    {
      icon: "webhook",
      title: "Webhook events for real-time status",
      body: "Subscribe to confirmations, failures, and mempool events. Signed payloads, automatic retries, and per-project delivery logs.",
    },
    {
      icon: "hub",
      title: "Most popular EVM chains supported",
      body: "Ethereum, Base, Arbitrum, Optimism, Polygon, BSC, Avalanche, Linea, and more — with consistent APIs across every network.",
    },
    {
      icon: "account_balance_wallet",
      title: "Private x402 Facilitator",
      body: "Facilitate x402 payments in any compatible token from relayer wallets you control with the fastest settlement times available.",
    },
  ];
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            What you get
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            A complete backend for any Web3 product
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Batteries-included infrastructure so your team can focus on product
            instead of plumbing.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p) => (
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

/* ------------------------- Server Wallets mock ------------------------- */

function WalletsMockSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Server wallets
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-5 leading-tight">
            Institutional-grade signing, managed for you
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            Programmatic signing wallets across every supported chain, with
            real-time balance tracking, role-scoped access, and keys secured in
            Google KMS. Provision a wallet in seconds — no HSM operator
            required.
          </p>
          <ul className="grid gap-3">
            {[
              "Per-project spending limits and approvers",
              "Balance & asset-distribution analytics out of the box",
              "Unlimited team members across your organization",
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

        <div className="order-1 lg:order-2">
          <ServerWalletsMock />
        </div>
      </div>
    </section>
  );
}

function ServerWalletsMock() {
  const wallets: {
    name: string;
    chainLabel: string;
    chainLogo: string;
    addr: string;
    bal: string;
  }[] = [
    {
      name: "Main Treasury",
      chainLabel: "Ethereum",
      chainLogo: "/images/logos/networks/ethereum-eth-logo.png",
      addr: "0x71C...4f32",
      bal: "1.2 ETH",
    },
    {
      name: "Op-Stack Deployer",
      chainLabel: "Optimism",
      chainLogo: "/images/logos/networks/optimism-logo.png",
      addr: "0x2aF...9e21",
      bal: "0.05 ETH",
    },
    {
      name: "Gas Reserve",
      chainLabel: "Polygon",
      chainLogo: "/images/logos/networks/polygon-logo.png",
      addr: "0x99B...d221",
      bal: "120 POL",
    },
    {
      name: "L2 Liquidity",
      chainLabel: "Base",
      chainLogo: "/images/logos/networks/coinbase-base-logo.png",
      addr: "0x4bE...71ca",
      bal: "0.23 ETH",
    },
  ];

  return (
    <div className="relative w-full max-w-[560px] mx-auto rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 overflow-hidden select-none">
      {/* Chain filter */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-1.5 text-[12px] font-semibold overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <span className="px-3 py-1.5 rounded-md bg-slate-200/70 text-slate-900 whitespace-nowrap">
            All chains
          </span>
          <span className="px-3 py-1.5 text-slate-500 whitespace-nowrap">
            Ethereum
          </span>
          <span className="px-3 py-1.5 text-slate-500 whitespace-nowrap">
            Polygon
          </span>
          <span className="px-3 py-1.5 text-slate-500 whitespace-nowrap">
            Base
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-400 shrink-0">
          <Icon name="filter_alt" className="text-[18px]" />
          <Icon name="download" className="text-[18px]" />
        </div>
      </div>

      {/* Column headers */}
      <div
        className="grid items-center gap-3 px-4 py-3 text-[9px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100"
        style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr" }}
      >
        <span>Wallet name</span>
        <span>Chain</span>
        <span>Address</span>
        <span className="text-right">Balance</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-slate-100">
        {wallets.map((w) => (
          <div
            key={w.name}
            className="grid items-center gap-3 px-4 py-5 text-[12px]"
            style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr" }}
          >
            <div className="flex items-center min-w-0">
              <span className="font-semibold text-slate-900 truncate">
                {w.name}
              </span>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={w.chainLogo}
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                loading="lazy"
                decoding="async"
                className="w-5 h-5 rounded-full shrink-0 object-cover"
              />
              <span className="text-slate-700 truncate">{w.chainLabel}</span>
            </div>
            <span className="font-mono text-[10px] text-slate-600 bg-cyan-50/70 rounded px-1.5 py-0.5 w-fit truncate">
              {w.addr}
            </span>
            <span className="font-semibold text-slate-900 text-right">
              {w.bal}
            </span>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-100 bg-slate-50/60 text-[11px]">
        <span className="text-slate-500">Showing 4 of 24 wallets</span>
        <div className="flex items-center gap-1.5 font-semibold">
          <span className="px-2.5 py-1 rounded-md text-slate-400 whitespace-nowrap">
            Previous
          </span>
          <span className="w-7 h-7 rounded-md bg-[#239aaa] text-white flex items-center justify-center">
            1
          </span>
          <span className="w-7 h-7 rounded-md border border-slate-200 text-slate-700 flex items-center justify-center">
            2
          </span>
          <span className="w-7 h-7 rounded-md border border-slate-200 text-slate-700 flex items-center justify-center">
            3
          </span>
          <span className="px-2.5 py-1 rounded-md border border-slate-200 text-slate-700 whitespace-nowrap">
            Next
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------- Transaction history mock ---------------------- */

function TransactionsMockSection() {
  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <TransactionsMock />
        </div>
        <div>
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Unified transaction history
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-5 leading-tight">
            Every API-driven tx, in one timeline
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
            Drop into any environment and see throughput, success rate, and
            average gas at a glance. Drill into a single transaction for full
            metadata — block, gas limit, program interaction, and re-runnable
            calldata.
          </p>
          <ul className="grid gap-3">
            {[
              "Filter by status (success / pending / failed) or advanced rules",
              "Attach semantically searchable memo fields to transactions for auditing and debugging",
              "Signed webhook events for real-time confirmations and failures",
              "Export history for finance and compliance workflows",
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

function TransactionsMock() {
  return (
    <div className="relative w-full max-w-[560px] mx-auto rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 overflow-hidden select-none">
      {/* Filter tabs */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-1 text-[11px] font-semibold overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[#1d7f8d] shadow-sm whitespace-nowrap">
            All transactions
          </span>
          <span className="px-2.5 py-1 text-slate-500 whitespace-nowrap">Confirmed</span>
          <span className="px-2.5 py-1 text-slate-500 whitespace-nowrap">Pending</span>
          <span className="px-2.5 py-1 text-slate-500 whitespace-nowrap">Failed</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 whitespace-nowrap shrink-0">
          <Icon name="filter_alt" className="text-[16px]" />
          Advanced filters
        </span>
      </div>

      {/* Column headers */}
      <div
        className="grid items-center gap-2 px-4 py-2.5 text-[9px] font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100"
        style={{ gridTemplateColumns: "0.8fr 1fr 1.1fr 1fr 1fr 0.8fr" }}
      >
        <span>Status</span>
        <span>Signature / ID</span>
        <span>Method</span>
        <span>Amount</span>
        <span>Wallet</span>
        <span className="text-right">Timestamp</span>
      </div>

      <div className="divide-y divide-slate-100">
        <TxRow
          status="success"
          sig="5xR9...4zWp"
          method="Mint NFT"
          amount="0.05 ETH"
          wallet="Primary Vault"
          when="2 mins ago"
        />
        <TxRow
          status="pending"
          sig="2aB7...9kLm"
          method="Token Swap"
          amount="0.01 ETH"
          wallet="Hot Wallet #2"
          when="2 secs ago"
          expanded
        />
      </div>
    </div>
  );
}

function TxRow({
  status,
  sig,
  method,
  amount,
  wallet,
  when,
  expanded,
}: {
  status: "success" | "pending" | "failed";
  sig: string;
  method: string;
  amount: string;
  wallet: string;
  when: string;
  expanded?: boolean;
}) {
  const pill =
    status === "success"
      ? "text-emerald-600"
      : status === "pending"
        ? "text-[#1d7f8d]"
        : "text-rose-600";
  const pillBg =
    status === "success"
      ? "bg-emerald-50 border-emerald-100"
      : status === "pending"
        ? "bg-cyan-50 border-cyan-100"
        : "bg-rose-50 border-rose-100";
  const dot =
    status === "success"
      ? "bg-emerald-500"
      : status === "pending"
        ? "bg-[#239aaa]"
        : "bg-rose-500";
  return (
    <div>
      <div
        className="grid items-center px-4 py-3 gap-2 text-[12px]"
        style={{ gridTemplateColumns: "0.8fr 1fr 1.1fr 1fr 1fr 0.8fr" }}
      >
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-semibold capitalize w-fit ${pillBg} ${pill}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
          {status}
        </span>
        <span className="font-mono text-[10px] text-slate-500 truncate">
          {sig}
        </span>
        <span className="font-semibold text-slate-900 truncate min-w-0">
          {method}
        </span>
        <span className="font-semibold text-slate-900 truncate">{amount}</span>
        <span className="text-slate-600 truncate">{wallet}</span>
        <span className="text-slate-400 text-right truncate">{when}</span>
      </div>
      {expanded ? (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 px-4 pb-8 pt-0 text-[10px] bg-slate-50/70">
          <div className="pt-3">
            <div className="font-bold uppercase tracking-widest text-slate-400 mb-1">
              Transaction metadata
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Block number</span>
              <span className="text-slate-600 font-mono">248,192,044</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Gas limit</span>
              <span className="text-slate-600 font-mono">141,000</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Priority fee</span>
              <span className="text-slate-600 font-mono">0.0001 ETH</span>
            </div>
          </div>
          <div className="pt-3">
            <div className="font-bold uppercase tracking-widest text-slate-400 mb-1">
              Program interaction
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-2">
              <span className="w-7 h-7 rounded-md bg-[#239aaa] text-white flex items-center justify-center shrink-0">
                <Icon name="code" className="text-[14px]" />
              </span>
              <div className="min-w-0">
                <div className="font-semibold text-slate-900 truncate">
                  Uniswap V4 Router
                </div>
                <div className="font-mono text-slate-500 truncate">
                  0x0000…7ff9
                </div>
              </div>
            </div>
          </div>
          <span className="self-end inline-flex rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-700 whitespace-nowrap">
            View on explorer
          </span>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------ Pricing ------------------------------ */

function PricingSection() {
  const tiers: {
    name: string;
    price: string;
    priceSuffix?: string;
    tagline: string;
    quota: string;
    cta: string;
    href: string;
    highlighted?: boolean;
    external?: boolean;
  }[] = [
    {
      name: "Free",
      price: "$0",
      priceSuffix: "/mo",
      tagline: "For experimenting and small projects",
      quota: "100 reads & writes / month",
      cta: "Start free",
      href: "https://app.1shotapi.com",
      external: true,
    },
    {
      name: "Basic",
      price: "$25",
      priceSuffix: "/mo",
      tagline: "For small teams shipping to production",
      quota: "10,000 reads & writes / month",
      cta: "Choose Basic",
      href: "https://app.1shotapi.com",
      external: true,
    },
    {
      name: "Pro",
      price: "$50",
      priceSuffix: "/mo",
      tagline: "For larger projects with real volume",
      quota: "50,000 reads & writes / month",
      cta: "Choose Pro",
      href: "https://app.1shotapi.com",
      highlighted: true,
      external: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      tagline: "Dedicated infra, SLAs, and white-glove support",
      quota: "Unlimited volume & custom integrations",
      cta: "Contact sales",
      href: "mailto:sales@1shotapi.com",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-5 sm:px-8 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Pricing
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Simple, predictable pricing that scales with you
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Start free and upgrade when you need more throughput. Every plan
            includes unlimited team members, every supported chain, and every
            core feature.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-2xl border p-6 transition-colors ${
                t.highlighted
                  ? "border-[#239aaa] bg-white shadow-xl shadow-cyan-100/60 ring-1 ring-[#239aaa]/20"
                  : "border-slate-200 bg-slate-50/60 hover:border-cyan-200 hover:bg-white"
              }`}
            >
              {t.highlighted ? (
                <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#239aaa] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                  Most popular
                </span>
              ) : null}

              <div className="mb-4">
                <div className="font-headline text-lg font-bold text-slate-900">
                  {t.name}
                </div>
                <p className="text-sm text-slate-600 mt-1 leading-snug">
                  {t.tagline}
                </p>
              </div>

              <div className="flex items-baseline gap-1 mb-5">
                <span className="font-headline text-4xl font-extrabold tracking-tight text-slate-900">
                  {t.price}
                </span>
                {t.priceSuffix ? (
                  <span className="text-slate-500 text-sm font-semibold">
                    {t.priceSuffix}
                  </span>
                ) : null}
              </div>

              <div className="flex items-start gap-2 text-sm text-slate-700 mb-6">
                <Icon
                  name="bolt"
                  className="text-[16px] text-[#239aaa] mt-0.5 shrink-0"
                />
                <span className="leading-snug">{t.quota}</span>
              </div>

              <a
                href={t.href}
                target={t.external ? "_blank" : undefined}
                rel={t.external ? "noopener noreferrer" : undefined}
                className={`mt-auto inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  t.highlighted
                    ? "bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {t.cta}
                <Icon
                  name={t.external ? "arrow_outward" : "mail"}
                  className="text-base"
                />
              </a>
            </div>
          ))}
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
          <Icon name="dashboard" className="text-sm" />
          Start free
        </div>
        <h2 className="font-headline text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight mb-5">
          Get started in under a minute.
        </h2>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
          Sign in, spin up a server wallet, import a contract skill, and start
          sending real transactions — no call with sales required.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://app.1shotapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#239aaa] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1d7f8d] transition-colors inline-flex items-center justify-center gap-2"
          >
            Launch the dashboard
            <Icon name="arrow_outward" className="text-base" />
          </a>
          <a
            href="https://docs.1shotapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/5 border border-white/10 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
          >
            Read the docs
            <Icon name="open_in_new" className="text-base" />
          </a>
        </div>
      </div>
    </section>
  );
}
