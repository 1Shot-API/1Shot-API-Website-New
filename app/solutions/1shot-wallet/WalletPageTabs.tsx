"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "../../components/Icon";
import { NetworkFeeCard, PermissionsCard } from "../../components/HeroCards";

type TabId = "features" | "architecture" | "compare";

const TABS: { id: TabId; label: string }[] = [
  { id: "features", label: "Features" },
  { id: "architecture", label: "Architecture" },
  { id: "compare", label: "Compare" },
];

const TAB_HASH_IDS = new Set<TabId>(["features", "architecture", "compare"]);

function scrollToTabHash(hash: TabId) {
  requestAnimationFrame(() => {
    document
      .getElementById(hash)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

export function WalletPageTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("features");

  useEffect(() => {
    const applyHash = (hash: TabId, scroll: boolean) => {
      setActiveTab(hash);
      if (scroll) {
        scrollToTabHash(hash);
      }
    };

    const syncFromHash = (scroll = true) => {
      const hash = window.location.hash.slice(1);
      if (TAB_HASH_IDS.has(hash as TabId)) {
        applyHash(hash as TabId, scroll);
      }
    };

    const initialHash = window.location.hash.slice(1);
    if (TAB_HASH_IDS.has(initialHash as TabId)) {
      applyHash(initialHash as TabId, true);
    }

    const onHashChange = () => syncFromHash(true);

    const onDocumentClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href")?.slice(1);
      if (!hash || !TAB_HASH_IDS.has(hash as TabId)) return;
      applyHash(hash as TabId, true);
      window.history.replaceState(null, "", `#${hash}`);
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    document.addEventListener("click", onDocumentClick, true);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
      document.removeEventListener("click", onDocumentClick, true);
    };
  }, []);

  const selectTab = useCallback((id: TabId) => {
    setActiveTab(id);
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  return (
    <div className="bg-white">
      <div className="sticky top-[68px] z-20 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div
            role="tablist"
            aria-label="1Shot Wallet topics"
            className="flex justify-center gap-1 overflow-x-auto py-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  id={`wallet-tab-${tab.id}`}
                  aria-controls={tab.id}
                  onClick={() => selectTab(tab.id)}
                  className={`shrink-0 rounded-lg px-4 py-2 text-[11px] font-label font-bold uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "bg-[#239aaa] text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        role="tabpanel"
        id="features"
        aria-labelledby="wallet-tab-features"
        hidden={activeTab !== "features"}
        className="scroll-mt-32"
      >
        <FeaturesPanel />
      </div>
      <div
        role="tabpanel"
        id="architecture"
        aria-labelledby="wallet-tab-architecture"
        hidden={activeTab !== "architecture"}
        className="scroll-mt-32"
      >
        <ArchitecturePanel />
      </div>
      <div
        role="tabpanel"
        id="compare"
        aria-labelledby="wallet-tab-compare"
        hidden={activeTab !== "compare"}
        className="scroll-mt-32"
      >
        <ComparePanel />
      </div>
    </div>
  );
}

/* ------------------------------ Features ------------------------------ */

function FeaturesPanel() {
  const features: {
    eyebrow: string;
    icon: string;
    title: string;
    body: string;
    bullets: string[];
    reverse?: boolean;
    bg: string;
    accent?: "terminal" | "credentials" | "permissions" | "networkFee" | "card";
  }[] = [
    {
      eyebrow: "Permissionless Integration",
      icon: "lock_open",
      title: "Go onchain immediately — no purchase necessary.",
      body: "Ship a seamless native wallet experience in your product with no API keys, no MAU fees and no per-user op metering.",
      bullets: [
        "No API keys, MAU tiers or wallet signature fees",
        "Users can access the same onchain account between apps, increasing network effects",
        "Compatible with all blockchain networks",
        "Works with standard Web3 libraries like viem and ethers",
      ],
      bg: "bg-white",
      accent: "terminal",
    },
    {
      eyebrow: "Portable Verifiable Credentials",
      icon: "badge",
      title: "Issue OpenID-compliant credentials to the wallet.",
      body: "Credentials live with the user. Progressive disclosure means they only reveal what a verifier actually needs.",
      bullets: [
        "Issue verifiable credentials to a user’s wallet they can take to any verifier",
        "Progressive disclosure — users have control to only reveal what’s necessary",
      ],
      reverse: true,
      bg: "bg-slate-50",
      accent: "credentials",
    },
    {
      eyebrow: "Agent Ready",
      icon: "smart_toy",
      title: "Outcome-scoped permissions for agents.",
      body: "EIP-7710 delegations let agents execute strategies when users are offline — bounded by onchain enforcers.",
      bullets: [
        "EIP-7710 delegations enable modular, outcome-scoped permissioning",
        "Execute strategies when users are offline, protected by onchain enforcers",
      ],
      bg: "bg-white",
      accent: "permissions",
    },
    {
      eyebrow: "Built-in Gas Abstraction",
      icon: "local_gas_station",
      title: "Pay gas in the stablecoins users already hold.",
      body: "Sponsor transactions for your users, or let them pay from their own USDC, USDT, USDG, or mUSD balances.",
      bullets: [
        "Transactions can be paid in popular stablecoins (USDC, USDT, USDG, mUSD)",
        "Sponsor transactions for your users or let them pay from their own stablecoin holdings",
      ],
      reverse: true,
      bg: "bg-slate-50",
      accent: "networkFee",
    },
  ];

  return (
    <div>
      {features.map((f) => (
        <section
          key={f.eyebrow}
          className={`py-16 md:py-24 px-5 sm:px-8 ${f.bg}`}
        >
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className={f.reverse ? "lg:order-2" : undefined}>
              <div className="inline-flex items-center gap-2 text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-50 text-[#239aaa]">
                  <Icon name={f.icon} className="text-[18px]" />
                </span>
                {f.eyebrow}
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
                {f.title}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 max-w-xl">
                {f.body}
              </p>
              <ul className="space-y-3">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#239aaa] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name="check" className="text-[12px]" />
                    </span>
                    <span className="text-slate-700 text-sm md:text-base leading-relaxed">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={`relative min-w-0 ${f.reverse ? "lg:order-1" : ""}`}
            >
              {f.accent === "terminal" ? (
                <OwsProxyTerminal />
              ) : f.accent === "credentials" ? (
                <CredentialsWalletMockup />
              ) : f.accent === "permissions" ? (
                <div className="flex justify-center lg:justify-start">
                  <PermissionsCard />
                </div>
              ) : f.accent === "networkFee" ? (
                <div className="flex justify-center lg:justify-start">
                  <NetworkFeeCard />
                </div>
              ) : (
                <div
                  className="rounded-3xl border border-slate-100 bg-gradient-to-br from-cyan-50/80 to-white p-8 md:p-10 shadow-sm"
                  aria-hidden
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#239aaa]/10 text-[#239aaa] mb-6">
                    <Icon name={f.icon} className="text-[36px]" />
                  </div>
                  <div className="font-headline text-xl font-semibold text-slate-900 mb-2">
                    {f.eyebrow}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {f.body}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

function CredentialsWalletMockup() {
  const [mode, setMode] = useState<"issue" | "verify">("issue");

  return (
    <div className="relative">
      <div
        role="tablist"
        aria-label="Credential wallet views"
        className="mb-4 mx-auto flex w-fit rounded-lg border border-slate-200 bg-white p-1 shadow-sm"
      >
        {(
          [
            { id: "issue" as const, label: "Issue" },
            { id: "verify" as const, label: "Verify" },
          ] as const
        ).map((tab) => {
          const isActive = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setMode(tab.id)}
              className={`rounded-md px-4 py-2 text-[11px] font-label font-bold uppercase tracking-[0.16em] transition-colors ${
                isActive
                  ? "bg-[#239aaa] text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="relative h-[32rem] overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 shadow-xl">
        {/* Blurred wallet chrome behind the modal */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 select-none px-4 pt-4 opacity-40 blur-[2px]"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-lg bg-[#239aaa]/25" />
              <span className="font-headline text-sm font-semibold text-slate-800">
                1Shot Wallet
              </span>
            </div>
            <span className="h-8 w-8 rounded-lg border border-slate-300 bg-white" />
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
            Network
          </div>
          <div className="h-10 rounded-xl bg-white border border-slate-200 mb-4" />
          <div className="h-24 rounded-xl bg-white border border-slate-200" />
        </div>

        <div className="relative z-10 flex h-full items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-[22rem] rounded-2xl bg-white p-6 sm:p-7 shadow-2xl shadow-slate-900/15 border border-slate-100">
            {mode === "issue" ? (
              <>
                <h3 className="font-headline text-xl font-semibold text-slate-900 mb-3">
                  Accept credential offer?
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  <span className="font-semibold text-slate-800">
                    1shotapi.com
                  </span>{" "}
                  <span className="text-slate-500">
                    (https://1shotapi.com/playground/issuer)
                  </span>{" "}
                  wants to issue a credential to your wallet.
                </p>
                <div className="text-sm font-semibold text-slate-800 mb-2">
                  Offered credentials:
                </div>
                <ul className="list-disc pl-5 mb-5 text-sm text-slate-600 space-y-1">
                  <li>KycCredential (vc+sd-jwt) — kyc</li>
                </ul>
                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                  You may be asked to verify with your passkey after you
                  continue.
                </p>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    tabIndex={-1}
                    className="w-full rounded-xl bg-[#239aaa] px-4 py-3 text-sm font-semibold text-white"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
                  >
                    Reject
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-headline text-xl font-semibold text-slate-900 mb-3">
                  Share credential?
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  <span className="font-semibold text-slate-800">
                    My App&apos;s Verifier
                  </span>{" "}
                  <span className="text-slate-500">
                    (https://myapp.com/verifier)
                  </span>{" "}
                  is requesting proof.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  Credential:{" "}
                  <span className="font-medium text-slate-800">
                    KycCredential
                  </span>{" "}
                  from{" "}
                  <span className="text-slate-500">
                    https://examplekyc.com/issuer
                  </span>
                </p>
                <div className="text-sm font-semibold text-slate-800 mb-2">
                  Claims to disclose:
                </div>
                <ul className="list-disc pl-5 mb-5 text-sm text-slate-600 space-y-1">
                  <li>ageOver18</li>
                  <li>country</li>
                </ul>
                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                  You may be asked to verify with your passkey after you
                  continue.
                </p>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    tabIndex={-1}
                    className="w-full rounded-xl bg-[#239aaa] px-4 py-3 text-sm font-semibold text-white"
                  >
                    Share
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
                  >
                    Reject
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function OwsProxyTerminal() {
  const lines: {
    text: string;
    tone?: "comment" | "keyword" | "string" | "dim";
  }[] = [
    {
      text: 'import { OWSProxy } from "@1shotapi/ows-provider";',
      tone: "keyword",
    },
    { text: "" },
    {
      text: "// No dev accounts or API key, just use the wallet iframe",
      tone: "comment",
    },
    {
      text: 'const WALLET_URL = "https://wallet.1shotapi.com/";',
      tone: "string",
    },
    { text: "" },
    { text: "const container = document.getElementById(", tone: "dim" },
    { text: '  "wallet-container"', tone: "string" },
    { text: ")!;", tone: "dim" },
    { text: "const proxy = await OWSProxy.create(", tone: "keyword" },
    { text: "  container,", tone: "dim" },
    { text: "  WALLET_URL,", tone: "dim" },
    { text: ");", tone: "dim" },
    { text: "" },
    { text: "// Optional theming", tone: "comment" },
    { text: 'await proxy.rpc("setStyle", {', tone: "keyword" },
    { text: '  copy: { productName: "Acme Wallet" },', tone: "dim" },
    { text: '  theme: { primary: "#239aaa" },', tone: "dim" },
    { text: "});", tone: "dim" },
    { text: "" },
    { text: "proxy.showWallet();", tone: "keyword" },
    { text: "" },
    {
      text: "const accounts = await proxy.ethereum.request({",
      tone: "keyword",
    },
    { text: '  method: "eth_requestAccounts",', tone: "string" },
    { text: "});", tone: "dim" },
  ];

  const toneClass = (tone?: (typeof lines)[number]["tone"]) => {
    switch (tone) {
      case "comment":
        return "text-slate-500";
      case "keyword":
        return "text-cyan-100";
      case "string":
        return "text-emerald-300/90";
      case "dim":
        return "text-slate-300";
      default:
        return "text-slate-200";
    }
  };

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[2rem] bg-cyan-400/10 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl shadow-cyan-950/20">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-300/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 truncate">
            embed-wallet.ts
          </div>
        </div>
        <pre className="overflow-x-auto p-4 sm:p-5 font-mono text-[11px] sm:text-[12px] leading-relaxed">
          <code>
            {lines.map((line, i) => (
              <div key={i} className={`whitespace-pre ${toneClass(line.tone)}`}>
                {line.text || "\u00A0"}
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

/* ---------------------------- Architecture ---------------------------- */

function ArchitecturePanel() {
  const layers = [
    {
      name: "Host",
      detail: "Your dapp",
      body: "Embeds Branding with OWSProxy. EIP-1193, credentials RPC, and setStyle. Never embeds Signing.",
      icon: "web",
    },
    {
      name: "Branding",
      detail: "wallet.1shotapi.com",
      body: "Product UX, consent modals, theming, and credential UI. Talks to Signing — holds no private keys.",
      icon: "palette",
    },
    {
      name: "Signing",
      detail: "/signer/",
      body: "PRF custody kernel. Passkey → HKDF → secp256k1. Signs digests. Accepts postMessage only from its nested parent.",
      icon: "vpn_key",
    },
  ];

  const steps = [
    {
      kicker: "01",
      icon: "integration_instructions",
      title: "Embed Branding",
      body: 'OWSProxy.create(container, "https://wallet.1shotapi.com/") — Host points at the Branding root only.',
    },
    {
      kicker: "02",
      icon: "palette",
      title: "Theme with setStyle",
      body: "Optional product name, colors, and copy merge into the Branding Layer before you show the flyout.",
    },
    {
      kicker: "03",
      icon: "fingerprint",
      title: "Passkey + PRF in Signing",
      body: "Unlock and sign ceremonies run inside the Signing Layer. Challenges are generated client-side there — not by your backend.",
    },
    {
      kicker: "04",
      icon: "hub",
      title: "EIP-1193 to your app",
      body: "Host receives addresses and signatures only via ethereum.request — never private keys or PRF output.",
    },
  ];

  const trustPoints = [
    "Signing Layer: PRF → HKDF → secp256k1 (and ed25519); signDigest; WebAuthn challenges via crypto.getRandomValues.",
    "Branding Layer: consent UI, address/credential-id cache, encrypted backup ciphertext in Branding localStorage — no private keys.",
    "Host Layer: addresses and signatures only. XSS in the Host cannot reach Signing postMessage — iframe isolation via the OWS three-layer stack.",
    "Relayer may store encrypted OID4 credential blobs — not wallet private keys.",
  ];

  const nativePoints = [
    "Standard EOA — no per-user smart-contract deploy on first transaction",
    "Signatures verify natively in any EVM contract, on any chain",
    "Drop-in with public RPCs and standard wallet connectors (viem, ethers)",
    "No P-256 precompile dependency or custom validation contracts for basic sends",
  ];

  const lanes = ["Host", "Branding", "Signing"];
  const messages: {
    from: number;
    to: number;
    label: string;
    tone?: "reply";
  }[] = [
    { from: 0, to: 1, label: "OWSProxy / eth_requestAccounts" },
    { from: 1, to: 2, label: "Unlock / sign ceremony" },
    { from: 2, to: 2, label: "Passkey + PRF → secp256k1" },
    { from: 2, to: 1, label: "Signature / address", tone: "reply" },
    { from: 1, to: 0, label: "EIP-1193 result", tone: "reply" },
  ];

  return (
    <div>
      <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-14">
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              Three-layer model
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
              Host → Branding → Signing
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              The hosted 1Shot Wallet is an Open Wallet Standard stack.
              Same-origin Branding and Signing under{" "}
              <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                wallet.1shotapi.com
              </code>
              . The Host never embeds{" "}
              <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                /signer/
              </code>
              .
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {layers.map((layer, i) => (
              <div
                key={layer.name}
                className="relative rounded-2xl border border-slate-100 bg-slate-50/60 p-6"
              >
                {i < layers.length - 1 ? (
                  <div
                    className="hidden md:block absolute top-1/2 -right-3 z-10 text-[#239aaa]"
                    aria-hidden
                  >
                    <Icon name="arrow_forward" className="text-[20px]" />
                  </div>
                ) : null}
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                  <Icon name={layer.icon} className="text-[22px]" />
                </div>
                <div className="font-headline text-lg font-semibold text-slate-900">
                  {layer.name}
                </div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#239aaa] font-bold mt-1 mb-3">
                  {layer.detail}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {layer.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-14">
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              How it works
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
              Integrate the hosted wallet — don’t rebuild PRF
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Your app wires{" "}
              <code className="text-sm bg-white px-1.5 py-0.5 rounded border border-slate-200">
                @1shotapi/ows-provider
              </code>
              . Passkey custody stays inside 1Shot’s Signing Layer.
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
                <h3 className="font-headline text-lg font-semibold text-slate-900 mb-2">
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

      <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-14">
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              Trust boundary
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
              Where keys live — and where they don’t
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Only the Signing Layer derives and uses private keys. Branding is
              UX. Host gets signatures.
            </p>
          </div>
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 items-stretch">
            <OwsTrustBoundaryDiagram />
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 flex flex-col">
              <h3 className="font-headline text-xl font-semibold text-slate-900 mb-5">
                Security positioning
              </h3>
              <ul className="space-y-3">
                {trustPoints.map((s) => (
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

      <section className="py-16 md:py-24 px-5 sm:px-8 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              Native EVM, out of the box
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-5 leading-tight">
              A real EVM key —{" "}
              <span className="bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] bg-clip-text text-transparent">
                not a smart-wallet workaround.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              WebAuthn PRF inside the Signing Layer derives a{" "}
              <strong className="text-slate-900">
                native secp256k1 EVM private key
              </strong>
              — the same curve MetaMask, hardware wallets, and every EVM tool
              already speak. Not a P-256 key that forces a smart-contract wallet
              and on-chain signature validation.
            </p>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Sign as a standard EOA and broadcast via public RPCs. Gas
              abstraction via the public relayer is complementary — Architecture
              here is custody and Host integration.
            </p>
          </div>
          <ul className="space-y-3">
            {nativePoints.map((label) => (
              <li
                key={label}
                className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <span className="w-9 h-9 rounded-lg bg-cyan-50 text-[#239aaa] flex items-center justify-center shrink-0">
                  <Icon name="check_circle" className="text-[20px]" />
                </span>
                <span className="text-slate-700 text-sm md:text-base leading-relaxed pt-1.5">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24 px-5 sm:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 md:mb-14">
            <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              Sequence flow
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
              Connect &amp; sign at a glance
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Host talks to Branding. Branding nests Signing. No wallet-auth
              server on the PRF path.
            </p>
          </div>

          <div className="overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="min-w-[640px] rounded-3xl border border-slate-100 bg-slate-50/50 p-6 md:p-8">
              <div className="grid grid-cols-3 gap-4 mb-8">
                {lanes.map((lane) => (
                  <div
                    key={lane}
                    className="text-center font-headline font-semibold text-sm text-slate-900"
                  >
                    {lane}
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {messages.map((m) => {
                  const left = Math.min(m.from, m.to);
                  const right = Math.max(m.from, m.to);
                  const span = right - left + 1;
                  const isSelf = m.from === m.to;
                  return (
                    <div
                      key={m.label}
                      className="grid grid-cols-3 gap-4 items-center"
                    >
                      {isSelf ? (
                        <>
                          {Array.from({ length: m.from }).map((_, i) => (
                            <div key={i} />
                          ))}
                          <div className="rounded-xl border border-cyan-200 bg-cyan-50 px-3 py-2 text-center text-xs font-semibold text-[#1d7f8d]">
                            {m.label}
                          </div>
                          {Array.from({ length: 2 - m.from }).map((_, i) => (
                            <div key={`r-${i}`} />
                          ))}
                        </>
                      ) : (
                        <div
                          className={`flex items-center gap-2 ${
                            m.from > m.to ? "flex-row-reverse" : ""
                          }`}
                          style={{
                            gridColumn: `${left + 1} / span ${span}`,
                          }}
                        >
                          <div
                            className={`flex-1 h-px ${
                              m.tone === "reply"
                                ? "bg-emerald-300"
                                : "bg-slate-300"
                            }`}
                          />
                          <span
                            className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${
                              m.tone === "reply"
                                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                : "bg-white text-slate-700 border border-slate-200"
                            }`}
                          >
                            {m.label}
                          </span>
                          <div
                            className={`flex-1 h-px ${
                              m.tone === "reply"
                                ? "bg-emerald-300"
                                : "bg-slate-300"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function OwsTrustBoundaryDiagram() {
  const signingItems = [
    { icon: "fingerprint", label: "Passkey + PRF ceremony" },
    { icon: "key_vertical", label: "HKDF → secp256k1" },
    { icon: "draw", label: "signDigest" },
  ];
  const brandingItems = [
    { icon: "palette", label: "Consent & setStyle UI" },
    { icon: "badge", label: "Address / credential cache" },
    { icon: "encrypted", label: "Backup ciphertext (local)" },
  ];
  const hostItems = [
    { icon: "hub", label: "EIP-1193 results" },
    { icon: "link", label: "Addresses + signatures only" },
  ];

  return (
    <div className="relative rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-5 md:p-6 shadow-sm">
      <div className="grid grid-cols-1 gap-4">
        <div className="rounded-2xl border-2 border-dashed border-[#239aaa]/50 bg-cyan-50/40 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#239aaa]">
              Signing · custody
            </span>
            <Icon name="lock" className="text-[#239aaa] text-[16px]" />
          </div>
          <ul className="space-y-2">
            {signingItems.map((i) => (
              <li
                key={i.label}
                className="flex items-center gap-2 text-sm text-slate-700"
              >
                <Icon name={i.icon} className="text-[#239aaa] text-[18px]" />
                {i.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Branding · UX
            </span>
            <Icon name="visibility" className="text-slate-400 text-[16px]" />
          </div>
          <ul className="space-y-2">
            {brandingItems.map((i) => (
              <li
                key={i.label}
                className="flex items-center gap-2 text-sm text-slate-700"
              >
                <Icon name={i.icon} className="text-slate-500 text-[18px]" />
                {i.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Host · your app
            </span>
            <Icon name="web" className="text-slate-400 text-[16px]" />
          </div>
          <ul className="space-y-2">
            {hostItems.map((i) => (
              <li
                key={i.label}
                className="flex items-center gap-2 text-sm text-slate-700"
              >
                <Icon name={i.icon} className="text-slate-500 text-[18px]" />
                {i.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Compare ------------------------------ */

function CompareCell({
  value,
  highlight,
}: {
  value: string;
  highlight?: boolean;
}) {
  if (value === "yes" || value === "no") {
    return (
      <>
        <Icon
          name={value === "yes" ? "check_circle" : "cancel"}
          className={`text-[18px] ${
            value === "yes"
              ? highlight
                ? "text-[#239aaa]"
                : "text-slate-400"
              : highlight
                ? "text-[#239aaa]"
                : "text-slate-300"
          }`}
        />
        <span className="capitalize">{value}</span>
      </>
    );
  }

  if (value === "When approved") {
    return (
      <a
        href="https://docs.privy.io/wallets/global-wallets/overview"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
      >
        When approved
      </a>
    );
  }

  return <span>{value}</span>;
}

function ComparePanel() {
  const columns = [
    "Charges per MAU",
    "Charges per user op",
    "Account portability",
    "Passkey / non-custodial",
    "White-label UX",
    "No API key required",
  ] as const;

  const rows: {
    name: string;
    values: [string, string, string, string, string, string];
    highlight?: boolean;
  }[] = [
    {
      name: "Privy",
      values: ["yes", "yes", "When approved", "yes", "yes", "no"],
    },
    {
      name: "Thirdweb",
      values: ["yes", "yes", "no", "Varies", "yes", "no"],
    },
    {
      name: "Web3Auth",
      values: ["yes", "yes", "no", "MPC / social", "Limited", "no"],
    },
    {
      name: "ZeroDev",
      values: ["yes", "yes", "no", "Smart account", "Limited", "no"],
    },
    {
      name: "Turnkey",
      values: ["yes", "yes", "no", "yes", "API-driven", "no"],
    },
    {
      name: "1Shot",
      values: ["no", "no", "yes", "yes", "yes", "yes"],
      highlight: true,
    },
  ];

  const columnCount = columns.length;

  return (
    <section className="py-16 md:py-28 px-5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10 md:mb-14">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            Comparison at a glance
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            1Shotting the competition
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            No MAU fees. No user-op fees. Portable credentials by default.
          </p>
        </div>

        <div className="overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div
            className="min-w-[960px] bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden"
            style={{
              gridTemplateColumns: `1.1fr repeat(${columnCount}, minmax(0, 1fr))`,
            }}
          >
            <div
              className="grid border-b border-slate-100"
              style={{
                gridTemplateColumns: `1.1fr repeat(${columnCount}, minmax(0, 1fr))`,
              }}
            >
              <div className="p-5 bg-slate-50/60" />
              {columns.map((c) => (
                <div
                  key={c}
                  className="p-5 border-l border-slate-100 bg-slate-50/60"
                >
                  <div className="font-headline font-semibold text-sm md:text-base text-slate-900">
                    {c}
                  </div>
                </div>
              ))}
            </div>

            {rows.map((row, idx) => (
              <div
                key={row.name}
                className={`grid ${
                  idx < rows.length - 1 ? "border-b border-slate-100" : ""
                } ${row.highlight ? "bg-cyan-50/40" : ""}`}
                style={{
                  gridTemplateColumns: `1.1fr repeat(${columnCount}, minmax(0, 1fr))`,
                }}
              >
                <div
                  className={`p-4 md:p-5 flex items-center text-sm font-semibold ${
                    row.highlight
                      ? "text-[#1d7f8d] bg-cyan-50/30"
                      : "text-slate-700 bg-slate-50/60"
                  }`}
                >
                  {row.name}
                </div>
                {row.values.map((v, i) => (
                  <div
                    key={`${row.name}-${columns[i]}`}
                    className={`p-4 md:p-5 border-l border-slate-100 text-sm leading-relaxed flex items-center gap-2 ${
                      row.highlight
                        ? "text-slate-900 font-semibold"
                        : "text-slate-600"
                    }`}
                  >
                    <CompareCell value={v} highlight={row.highlight} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 text-sm md:text-base text-slate-600 leading-relaxed max-w-3xl">
          Privy account portability requires provider approval and user consent
          per their{" "}
          <a
            href="https://docs.privy.io/wallets/global-wallets/overview"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
          >
            global wallets program
          </a>
          . For a deeper vendor and economics breakdown, see our{" "}
          <a
            href="/blog/rip-embedded-wallets-stop-paying-privy"
            className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
          >
            embedded wallet alternatives analysis
          </a>
          .
        </p>
      </div>
    </section>
  );
}
