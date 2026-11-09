import { absoluteUrl } from "../site";

export const ONE_SHOT_VS_TURNKEY_SLUG = "1shot-vs-turnkey";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "1Shot vs Turnkey: Hosted Wallet vs Key Infrastructure";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "1Shot vs Turnkey: Free Wallet vs Per-Signature Pricing";

export const SEO_DESCRIPTION =
  "1Shot's hosted wallet is free at any scale. Turnkey Pro charges $0.05 per signature on the $99 plan. Compare policies, chains, onramps and setup time.";

export const SEO_CATEGORY = "Embedded wallet";

export const OG_IMAGE = "/images/blog/1shot-vs-turnkey.png";
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 537;
export const OG_IMAGE_ALT =
  "1Shot vs Turnkey comparison card: free, a finished branded UI, fully client-side keys, and no backend component";

export const SEO_KEYWORDS = [
  "1Shot vs Turnkey",
  "Turnkey pricing",
  "per signature",
  "embedded wallet",
  "secure enclave",
  "1Shot Wallet",
  "policy engine",
] as const;

export const ROUNDUP_PATH = "/blog/best-embedded-wallets";

export const GLANCE_ROWS = [
  {
    label: "Price",
    oneshot: "$0 at any scale",
    turnkey:
      "25 free signatures/mo, then $0.10 each; Pro $99/mo + $0.05/signature; Enterprise custom",
  },
  {
    label: "Billed on",
    oneshot:
      "Nothing for the wallet; optional relayer fee per confirmed transaction",
    turnkey: "Signatures, plus a fee per broadcast transaction",
  },
  {
    label: "Included wallets",
    oneshot: "None",
    turnkey:
      "Up to 1,000 free wallets (pay as you go), 2,000 (Pro), unlimited (Enterprise); no listed price for more",
  },
  {
    label: "Account or API key to integrate",
    oneshot: "None",
    turnkey: "Organization and API key at app.turnkey.com",
  },
  {
    label: "Key model",
    oneshot:
      "Keys derived from the user's passkey (WebAuthn PRF) in an isolated signing frame",
    turnkey: "Keys generated and used inside hardware-backed secure enclaves",
  },
  {
    label: "Policy engine",
    oneshot: "Scoped EIP-7710/7715 delegations",
    turnkey: "In-enclave policies: allow, deny or require consensus",
  },
  {
    label: "Key export",
    oneshot: "Always available to users",
    turnkey:
      'Encrypted export to the user; the wallet stays in Turnkey marked "exported"',
  },
  {
    label: "Chains",
    oneshot: "13 EVM networks, Solana and Bitcoin, with full send support",
    turnkey:
      "Any secp256k1 or Ed25519 chain for signing; full SDK support on EVM and Solana",
  },
  {
    label: "Fiat onramp",
    oneshot:
      "USDC via Circle; zero 1Shot onramp fee on Arc; no KYB for your app",
    turnkey:
      "Coinbase or MoonPay; you need your own provider account and KYB",
  },
] as const;

export const COST_ROWS = [
  {
    mau: "1,000",
    signatures: "5,000",
    oneshot: "$0",
    turnkey: "~$349 on Pro ($99 + 5,000 × $0.05)",
  },
  {
    mau: "10,000",
    signatures: "50,000",
    oneshot: "$0",
    turnkey: "Above Pro's 2,000 included wallets; ~$2,600 at Pro rates",
  },
  {
    mau: "100,000",
    signatures: "500,000",
    oneshot: "$0",
    turnkey: "Above Pro's 2,000 included wallets; ~$25,100 at Pro rates",
  },
] as const;

export const CONFIGURE_SNIPPET = `import { OWSProxy } from "@1shotapi/ows-provider";

const proxy = await OWSProxy.create(
  document.getElementById("wallet-container")!,
  "https://wallet.1shotapi.com/",
);

await proxy.rpc("configure", { copy: { productName: "Acme" } });
proxy.showWallet();`;

export const BLOG_FAQ = [
  {
    question: "How does Turnkey pricing work?",
    answer:
      'Turnkey bills per signature. Pay as you go includes 25 free signatures a month, then $0.10 each, with up to 1,000 free wallets. Pro is $99 a month plus $0.05 per signature, with up to 2,000 free wallets. Beyond that, Enterprise pricing starts at signatures "as low as $0.0015." Broadcasting transactions costs extra.',
  },
  {
    question: "Is there a free alternative to Turnkey?",
    answer:
      "For consumer embedded wallets, yes. 1Shot Wallet is free at any number of users and transactions, with no API key. It isn't a replacement for Turnkey's policy engine or company wallets.",
  },
  {
    question: "Is Turnkey custodial?",
    answer:
      "No. Keys live in hardware-backed secure enclaves and are never exposed to Turnkey or your app. 1Shot is also non-custodial: keys are derived from each user's passkey and never shared with your app or 1Shot.",
  },
  {
    question: "Do I need KYB to offer an onramp?",
    answer:
      "With Turnkey's Coinbase and MoonPay integrations, yes: you need your own provider account and must pass its KYB. With 1Shot's built-in Circle onramp, no. 1Shot charges no onramp fee on Arc.",
  },
  {
    question: "Can 1Shot do agent wallets?",
    answer:
      "Yes, through scoped EIP-7710/7715 delegations: a user grants an agent a limited permission, such as a daily USDC budget, and can revoke it. Turnkey's agent tooling is broader, with per-agent policies on destinations, functions and amounts.",
  },
] as const;

function glanceTableMarkdown(): string {
  const header = `| | 1Shot Wallet | Turnkey |
| --- | --- | --- |`;
  const rows = GLANCE_ROWS.map(
    (row) => `| ${row.label} | ${row.oneshot} | ${row.turnkey} |`,
  );
  return [header, ...rows].join("\n");
}

function costTableMarkdown(): string {
  const header = `| Monthly active users | Signatures a month (5 per user) | 1Shot Wallet | Turnkey |
| --- | --- | --- | --- |`;
  const rows = COST_ROWS.map(
    (row) =>
      `| ${row.mau} | ${row.signatures} | ${row.oneshot} | ${row.turnkey} |`,
  );
  return [header, ...rows].join("\n");
}

export function buildOneShotVsTurnkeyMarkdown(): string {
  const page = absoluteUrl(`/blog/${ONE_SHOT_VS_TURNKEY_SLUG}`);
  const roundup = absoluteUrl(ROUNDUP_PATH);
  const vsPrivy = absoluteUrl("/blog/1shot-vs-privy");
  const vsDynamic = absoluteUrl("/blog/1shot-vs-dynamic");
  const vsCoinbase = absoluteUrl("/blog/1shot-vs-coinbase-cdp");
  const whatAre = absoluteUrl("/blog/what-are-embedded-wallets");
  const whoControls = absoluteUrl("/blog/who-actually-controls-an-embedded-wallet");
  const ripEssay = absoluteUrl("/blog/rip-embedded-wallets-stop-paying-privy");
  const pricing = absoluteUrl("/pricing");
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const architecture = absoluteUrl("/docs/embedded-wallet/architecture");
  const quickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const image = absoluteUrl(OG_IMAGE);

  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION}"
canonical: ${page}
---

# ${SEO_HEADLINE}

![${OG_IMAGE_ALT}](${image})

Turnkey and 1Shot solve different layers of the same problem. Turnkey is key infrastructure: secure enclaves, a policy engine and APIs you build a wallet on top of, billed per signature. 1Shot is a finished, hosted wallet your users see and use, free at any scale with no API key.

If you want fine-grained control over every signature, or you're building treasury, payouts or agent systems with strict policies, Turnkey is a strong foundation. If you want users holding, sending and funding stablecoins this week without building a wallet or paying per transaction, 1Shot is faster and cheaper.

Turnkey's pricing below is from its public pricing page as of November 4, 2026. This comparison is part of [Best Embedded Wallets in 2026](${roundup}). See also [1Shot vs Privy](${vsPrivy}), [1Shot vs Dynamic](${vsDynamic}) and [1Shot vs Coinbase CDP](${vsCoinbase}), plus [what an embedded wallet is](${whatAre}) and [who controls the key](${whoControls}). The opinion piece is [RIP Embedded Wallets](${ripEssay}).

## At a glance

${glanceTableMarkdown()}

## What it costs

Turnkey charges for activity, not users: every signature costs money, and so does every transaction it broadcasts. For a consumer app where each user signs 5 times a month, 1,000 users costs about $349 a month on Turnkey's Pro plan. Pro includes up to 2,000 wallets, and Turnkey doesn't list a price for more, so larger apps are pointed to Enterprise. 1Shot is $0 at every size.

${costTableMarkdown()}

Notes:

- **Broadcast fees are extra.** If Turnkey also sends the transactions, Pro adds $0.10 per transaction.
- **Enterprise can be much cheaper.** Turnkey advertises signatures "as low as $0.0015" on Enterprise, which would be $750 a month at 500,000 signatures. That's a floor, not a quote.
- **The 5-signatures assumption is ours.** Trading and payments apps often sign more; savings apps often sign less.

With 1Shot, the only usage-based cost is the optional gas relayer on EVM: $0.01 per confirmed transaction, or gas plus 20% when gas is over $0.01. [1Shot pricing](${pricing}) · [Turnkey pricing](https://www.turnkey.com/pricing)

## Building blocks vs a finished wallet

**Turnkey gives you primitives.** You create an organization, typically give each user their own sub-organization, set up authentication, write policies and call signing APIs from your app. Turnkey provides SDKs to help, but the wallet experience your users see is yours to design and maintain. In return you get very fine control: policies run inside the enclave and can allow, deny or require approval from several parties for any action. [Turnkey architecture](https://docs.turnkey.com/concepts/overview)

**1Shot gives you the wallet.** Balances, sending, receiving, the onramp, bridging, signing prompts and key export are already built, in an iframe you brand with your name, colors and copy. It has no backend component at all: it's an iframe that runs entirely in the user's browser, so there's no API key to protect, no server-side SDK and nothing to deploy. Turnkey, by contrast, is driven by signed API requests, and your organization's API key belongs on your server. You add 1Shot with a few lines of front-end code:

\`\`\`typescript
${CONFIGURE_SNIPPET}
\`\`\`

The trade-off is control. With 1Shot you work within the wallet's built-in flows and configuration options; with Turnkey you can build almost anything, at the cost of building it. [1Shot quickstart](${quickstart})

## Custody, export, chains, gas and onramps

**Custody.** Turnkey generates and uses complete keys inside hardware-backed secure enclaves on its infrastructure; only addresses and signatures leave, and Turnkey says keys are never exposed to Turnkey, your app or your team. That rests on the enclave hardware and Turnkey's attestations, since every signature happens on servers you don't control. Root users in an organization can also bypass the policy engine, so how you set up roots matters. 1Shot takes the opposite approach: it's fully client-side. Each key is derived on the user's device from their passkey (WebAuthn PRF), in a sandboxed signing frame with no network access, and 1Shot's servers never receive the passkey output or any key. What you trust instead is the wallet code served from wallet.1shotapi.com, whose source is public. [Turnkey architecture](https://docs.turnkey.com/concepts/overview) · [1Shot architecture](${architecture})

**Key export.** Turnkey encrypts the exported key to a key the user holds; afterwards the wallet still exists in Turnkey, flagged as exported. 1Shot users can export each chain's key at any time. [Turnkey key export](https://docs.turnkey.com/wallets/export-wallets)

**Chains.** Turnkey signs at the curve level, so it can sign for any secp256k1 or Ed25519 chain, with full SDK support on EVM and Solana. Bitcoin is supported for addresses and policies but not full SDK transaction building. 1Shot supports holding and sending on 13 EVM networks, Solana and Bitcoin. [Turnkey networks](https://docs.turnkey.com/features/networks/overview)

**Gas.** Turnkey can sponsor gas through its own gas station contracts or EIP-7702 on about 10 EVM chains and Solana, with spend caps; its pricing page includes $10–$25 a month of sponsorship on the Pay as You Go and Pro plans, while its docs describe sponsorship as Enterprise. 1Shot's relayer sponsors gas or lets users pay in USDC, USDT, USDG or mUSD on EVM at a published fee. [Turnkey transaction management](https://docs.turnkey.com/features/transaction-management)

**Onramps.** Turnkey integrates Coinbase and MoonPay, but you need your own account with the provider and must pass its KYB, which Turnkey says takes 1–4+ business days. 1Shot's Circle-powered onramp lets users buy USDC with zero 1Shot onramp fee on Arc, and your app doesn't need KYB. [Turnkey onramp](https://docs.turnkey.com/products/embedded-wallets/features/fiat-on-ramp)

## Which one to choose

**Choose Turnkey if:**

- You're building company wallets for treasury, payouts or exchanges and need multi-party approval on transactions.
- You want to design every part of the wallet experience yourself.
- You need to sign for chains beyond EVM, Solana and Bitcoin.
- Your users sign rarely, or you can negotiate Enterprise per-signature rates.
- You want a provider with a long customer list, including Polymarket, World App and Alchemy, and backing from Bain Capital Crypto, Sequoia and Circle Ventures.

**Choose 1Shot if:**

- You want a finished, branded consumer wallet instead of building one.
- You want users to carry one wallet across apps: the same passkey opens the same wallet in every app that embeds 1Shot. With Turnkey, each app's wallets live in that app's organization.
- Your users transact often and per-signature fees would add up.
- You're past Turnkey Pro's 2,000 included wallets and don't want to negotiate an Enterprise contract.
- You want users to fund their wallets with USDC without your company going through onramp KYB.
- You want a wallet with no backend component: no account, no API keys, just a client-side iframe.

## FAQ

${faqBlock}

## Sources

Turnkey details as published on November 4, 2026:

- [Turnkey pricing](https://www.turnkey.com/pricing)
- [Turnkey architecture](https://docs.turnkey.com/concepts/overview)
- [Turnkey key export](https://docs.turnkey.com/wallets/export-wallets)
- [Turnkey supported networks](https://docs.turnkey.com/features/networks/overview)
- [Turnkey transaction management and gas](https://docs.turnkey.com/features/transaction-management)
- [Turnkey fiat onramp](https://docs.turnkey.com/products/embedded-wallets/features/fiat-on-ramp)
- [Turnkey agentic wallets](https://docs.turnkey.com/solutions/company-wallets/agentic-wallets)
- [Turnkey strategic investment (May 2026)](https://www.turnkey.com/blog/turnkey-strategic-investment-crypto-verifiable-compute)
- [Turnkey Series B (The Block)](https://www.theblock.co/post/357445/former-coinbase-employees-raise-30-million-series-b-crypto-infrastructure-startup-turnkey)
- [1Shot pricing](${pricing}) and [1Shot Wallet](${wallet})

Canonical: ${page}
`;
}
