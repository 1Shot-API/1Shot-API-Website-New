import { absoluteUrl } from "../site";

export const ONE_SHOT_VS_PRIVY_SLUG = "1shot-vs-privy";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "1Shot vs Privy: Pricing, Custody and Lock-in Compared";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "1Shot vs Privy: Pricing, Custody & Lock-in (2026)";

export const SEO_DESCRIPTION =
  "1Shot Wallet is $0 at 100,000 users. Privy's published rates are about $6,500 a month. Compare custody, key export, chains, lock-in and the Arc onramp.";

export const SEO_CATEGORY = "Embedded wallet";

export const OG_IMAGE = "/images/blog/1shot-vs-privy.png";
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 537;
export const OG_IMAGE_ALT =
  "1Shot vs Privy comparison card: $0 for 1Shot Wallet at 100,000 users, about $6,500 per month for Privy at published rates";

export const SEO_KEYWORDS = [
  "1Shot vs Privy",
  "Privy alternative",
  "Privy pricing",
  "embedded wallet",
  "key export",
  "MAU fees",
  "1Shot Wallet",
  "WebAuthn PRF",
] as const;

export const ROUNDUP_PATH = "/blog/best-embedded-wallets";

export const GLANCE_ROWS = [
  {
    label: "Price",
    oneshot: "$0 at any scale",
    privy:
      "Free under 500 MAU; $299–$499/mo to 9,999 MAU; usage-based or Enterprise above",
  },
  {
    label: "Billed on",
    oneshot:
      "Nothing for the wallet; optional relayer fee per confirmed transaction",
    privy: "Monthly active users, signatures and transaction volume",
  },
  {
    label: "Account or API key to integrate",
    oneshot: "None",
    privy: "App ID from the Privy Dashboard; app secret for server SDKs",
  },
  {
    label: "Key model",
    oneshot:
      "Keys derived from the user's passkey (WebAuthn PRF) in an isolated signing frame",
    privy: "AWS Nitro Enclaves plus Shamir secret sharing (default)",
  },
  {
    label: "Can the app turn off key export?",
    oneshot: "No, users can always export",
    privy: "Yes, with a deny policy or key quorum",
  },
  {
    label: "Login methods",
    oneshot:
      "Not an identity provider: works alongside your own SSO (Auth0, Cognito and others), or sign in with SIWE",
    privy:
      "Built-in auth: email, SMS, passkeys, social logins, external wallets; can accept tokens from Auth0, Firebase and others",
  },
  {
    label: "Chains",
    oneshot: "13 EVM networks, Solana and Bitcoin (send and receive on each)",
    privy:
      "EVM, Solana, Tempo and Tron fully; Bitcoin raw signing only; others partial",
  },
  {
    label: "Pay gas in stablecoins",
    oneshot:
      "Yes, on 13 EVM networks (USDC everywhere; USDT, USDG or mUSD on some)",
    privy: "Yes (USDC, USDT) on five EVM networks via Alchemy",
  },
  {
    label: "Fiat onramp",
    oneshot:
      "USDC via Circle; zero 1Shot onramp fee on Arc; no KYB for your app",
    privy: "Stripe, MoonPay, Coinbase, Meld; fees via sales; Meld requires KYB",
  },
  {
    label: "Agent permissions",
    oneshot: "EIP-7710/7715 scoped delegations",
    privy: "Agent signers, server wallets, policy engine",
  },
  {
    label: "Ownership",
    oneshot: "1Shot API, Inc.",
    privy: "A Stripe company (acquired June 2025)",
  },
] as const;

export const COST_ROWS = [
  { mau: "1,000", oneshot: "$0", privy: "$299 (Core)" },
  {
    mau: "10,000",
    oneshot: "$0",
    privy: "$499 (Scale) to $2,000 (pay-as-you-go starts above 10,000)",
  },
  {
    mau: "100,000",
    oneshot: "$0",
    privy: "~$6,500: $2,000 base + 90,000 × $0.05",
  },
  {
    mau: "1,000,000",
    oneshot: "$0",
    privy: "~$51,500: $2,000 base + 990,000 × $0.05",
  },
] as const;

export const CONFIGURE_SNIPPET = `import { OWSProxy } from "@1shotapi/ows-provider";

const proxy = await OWSProxy.create(
  document.getElementById("wallet-container")!,
  "https://wallet.1shotapi.com/",
);

await proxy.rpc("configure", {
  copy: { productName: "Acme Wallet" },
  features: { allowedChains: ["0x2105", "solana:mainnet"] }, // Base + Solana
});

proxy.showWallet();`;

export const BLOG_FAQ = [
  {
    question: "Is 1Shot a free alternative to Privy?",
    answer:
      "Yes. The 1Shot Wallet has no subscription, no monthly-active-user fees, no signature fees and no API key. The only usage-based cost is the optional gas relayer on EVM, charged per confirmed transaction.",
  },
  {
    question: "How much does Privy cost for 100,000 users?",
    answer:
      "At Privy's published pay-as-you-go rates, about $6,500 a month for users alone, plus $0.01 per signature above 50,000 a month. Privy suggests Enterprise pricing at that size, which is quoted through sales.",
  },
  {
    question: "Can I migrate from Privy to 1Shot?",
    answer:
      "Yes, if your app allows Privy key export. Users export their key from Privy and import it into 1Shot, which supports private-key import. Alternatively, users can create a new 1Shot wallet with a passkey and move their funds across.",
  },
  {
    question: "Is Privy owned by Stripe?",
    answer:
      "Yes. Stripe announced the acquisition of Privy on June 11, 2025.",
  },
  {
    question: "Will 1Shot work with my existing login, like Auth0?",
    answer:
      "Yes. 1Shot isn't an identity provider, by design. If you already use Auth0, Cognito or another SSO provider, keep it: 1Shot sits alongside your login and doesn't take it over. If you don't have one, users can sign in to your app with their 1Shot wallet using Sign-In with Ethereum (SIWE). Privy, by contrast, bundles authentication with the wallet: it can accept tokens from Auth0 or Firebase, but it then sits in your login path and bills on each authenticated user.",
  },
  {
    question: "Which supports Bitcoin better?",
    answer:
      "1Shot lets users hold and send BTC on-chain. Privy lists Bitcoin under raw signing only, with Lightning and BTC deposits available through a separate Spark integration.",
  },
] as const;

function glanceTableMarkdown(): string {
  const header = `| | 1Shot Wallet | Privy |
| --- | --- | --- |`;
  const rows = GLANCE_ROWS.map(
    (row) => `| ${row.label} | ${row.oneshot} | ${row.privy} |`,
  );
  return [header, ...rows].join("\n");
}

function costTableMarkdown(): string {
  const header = `| Monthly active users | 1Shot Wallet | Privy (published rates) |
| --- | --- | --- |`;
  const rows = COST_ROWS.map(
    (row) => `| ${row.mau} | ${row.oneshot} | ${row.privy} |`,
  );
  return [header, ...rows].join("\n");
}

export function buildOneShotVsPrivyMarkdown(): string {
  const page = absoluteUrl(`/blog/${ONE_SHOT_VS_PRIVY_SLUG}`);
  const roundup = absoluteUrl(ROUNDUP_PATH);
  const vsDynamic = absoluteUrl("/blog/1shot-vs-dynamic");
  const vsTurnkey = absoluteUrl("/blog/1shot-vs-turnkey");
  const vsCoinbase = absoluteUrl("/blog/1shot-vs-coinbase-cdp");
  const whatAre = absoluteUrl("/blog/what-are-embedded-wallets");
  const whoControls = absoluteUrl("/blog/who-actually-controls-an-embedded-wallet");
  const ripEssay = absoluteUrl("/blog/rip-embedded-wallets-stop-paying-privy");
  const pricing = absoluteUrl("/pricing");
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const architecture = absoluteUrl("/docs/embedded-wallet/architecture");
  const quickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const networks = absoluteUrl("/docs/relayer/get-started/overview");
  const github = "https://github.com/1Shot-API/embedded-wallet";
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

Privy and 1Shot both give your users a self-custodial wallet inside your app, but they're priced and built very differently. Privy charges by monthly active user, signature and transaction volume, and needs an app ID from its dashboard. 1Shot Wallet is free at any scale and needs no account or API key.

Privy, now part of Stripe, is the more established platform, with more login options and a deeper enterprise feature set. 1Shot is the better fit if you want stablecoin and multi-chain wallets without per-user costs, or you want users to always be able to take their keys with them.

Pricing below is from Privy's public pricing page as of November 4, 2026. This comparison is part of [Best Embedded Wallets in 2026](${roundup}). See also [1Shot vs Dynamic](${vsDynamic}), [1Shot vs Turnkey](${vsTurnkey}) and [1Shot vs Coinbase CDP](${vsCoinbase}), plus [what an embedded wallet is](${whatAre}) and [who controls the key](${whoControls}). The opinion piece is [RIP Embedded Wallets](${ripEssay}).

## At a glance

${glanceTableMarkdown()}

## What it costs as you grow

At 100,000 monthly active users, Privy's published pay-as-you-go rates come to about $6,500 a month for users alone. 1Shot Wallet stays at $0.

${costTableMarkdown()}

How we calculated Privy's figures:

- **Users only.** Every plan includes 50,000 signatures a month; above that Privy charges $0.01 per signature. At 5 signatures per user, 100,000 users adds about $4,500 a month.
- **List prices.** Privy recommends Enterprise for large apps, which is priced through sales and is likely lower than these pay-as-you-go figures.
- **Our assumption:** the $2,000 pay-as-you-go base replaces the plan fee. Privy's page doesn't say.

With 1Shot, the only usage-based cost is optional: if you sponsor gas or let users pay gas in stablecoins on EVM, the relayer charges $0.01 per confirmed transaction when gas is under $0.01, or gas plus 20% above that. [1Shot pricing](${pricing}) · [Privy pricing](https://www.privy.io/pricing)

## Custody, key export and lock-in

Both wallets are called non-custodial, but they mean different things. The real question is where the private key is used when a user signs, and what you have to take on trust.

**Privy** splits each key into shares. By default, one share lives in an AWS Nitro Enclave and an encrypted auth share is stored by Privy. When a user signs, the shares are combined and the complete private key exists, briefly, inside an enclave running on Privy's infrastructure. Privy says it never stores a complete private key and can't sign on its own. But that's a promise about servers you don't control: from your app, there's no way to verify that a user's share or the assembled key isn't retained, by accident or by design. Privy also offers an opt-in mode that keeps signing on the user's device. Users can export their key, but apps can block export with a policy. [Privy security architecture](https://docs.privy.io/guide/security/architecture) · [Privy key export](https://docs.privy.io/wallets/wallets/export)

**1Shot is fully client-side.** Each key is derived on the user's device from their passkey (WebAuthn PRF), inside a sandboxed signing frame that can't make network requests. 1Shot's servers never receive the passkey output or any private key, so there's no share or key on our side to retain or leak. What you do trust is the wallet code served from wallet.1shotapi.com, and its source is public on GitHub for anyone to audit. Users can export each chain's key at any time, and no app setting can turn that off. If the passkey was not synced and the device is lost, the wallet cannot be recovered unless the user already exported the key. [How 1Shot's architecture works](${architecture}) · [Source on GitHub](${github})

For you as the developer, lock-in also means billing. Leaving Privy means migrating users through its export tools. With 1Shot there's no account to close: you remove the iframe and your users keep their wallets.

## Getting started

1Shot has no backend component. It's an iframe that runs entirely in the user's browser: no app ID, no app secret, no tokens to verify and nothing to deploy on your servers.

Privy reaches into your backend. You need an app ID from its dashboard before your first line of code, and because Privy handles login, your backend is expected to verify Privy-issued access tokens (with your app ID and Privy's verification key) before trusting a request. Server wallets and other server-side features also need your app secret. [Privy token verification](https://docs.privy.io/guide/server/authorization/verification)

With 1Shot, you install the provider, point it at the hosted wallet, and you're live:

\`\`\`typescript
${CONFIGURE_SNIPPET}
\`\`\`

EVM apps talk to the wallet through a standard EIP-1193 provider, so viem and ethers work unchanged. Solana and Bitcoin use the same iframe. [Quickstart](${quickstart})

Privy's SDK coverage is broader: React, React Native, Swift, Android and Unity, plus server SDKs for Node, Python, Go and Ruby. [Privy React setup](https://docs.privy.io/basics/react/setup)

## Chains, gas and onramps

**Chains.** Privy supports more networks overall, in tiers: full support on EVM-compatible chains, Solana, Tempo and Tron; transaction signing on XRPL, Sui, Stellar, Aptos and Near; and raw signing only on Bitcoin and others. 1Shot supports 13 EVM networks (Ethereum, Base, Arbitrum, Optimism, Polygon, BNB Smart Chain, Linea, Celo, Monad, Sonic, Unichain, Arc and Robinhood Chain) plus Solana and Bitcoin (Native SegWit), with full sending on every one. One passkey gives each user an address on all of them. [Privy chain support](https://docs.privy.io/wallets/overview/chains) · [1Shot supported networks](${networks})

**Gas.** Both let you sponsor gas or let users pay it in stablecoins. Privy's stablecoin gas runs through Alchemy's paymaster on Ethereum, Base, Optimism, Arbitrum and Polygon, billed at network cost plus an unpublished convenience fee. 1Shot's relayer accepts USDC on all 13 of its EVM networks, plus USDT, USDG or mUSD on some, and publishes its fee: $0.01 per confirmed transaction, or gas plus 20% when gas is over $0.01. Neither offers stablecoin gas on Solana today. [Privy gas](https://docs.privy.io/wallets/gas-and-asset-management/gas/overview)

**Onramps.** Privy offers Stripe, MoonPay, Coinbase and Meld, with fees available through sales; Meld requires your company to pass KYB. 1Shot has one built-in onramp, powered by Circle: users buy USDC by card or bank transfer, with zero 1Shot onramp fee on Arc, and your app doesn't need KYB to offer it. [Privy onramps](https://docs.privy.io/wallets/funding/fiat-onramp)

## Which one to choose

**Choose Privy if:**

- You don't have a login system yet and want one bundled with the wallet: email, SMS and social sign-in.
- You need native mobile SDKs or Unity.
- You need chains beyond EVM, Solana and Bitcoin, such as Sui, Aptos or XRPL.
- Your procurement process requires SOC 2 Type II, which Privy has held since April 2026, or Stripe's backing.
- You want server wallets with an in-enclave policy engine.

**Choose 1Shot if:**

- You don't want wallet costs to grow with your user count.
- You want a wallet with no backend component: no account, no API keys, no tokens to verify, just a client-side iframe.
- You want users to always be able to export their keys, by design.
- You want users to carry one wallet across apps: the same passkey opens the same wallet in every app that embeds 1Shot.
- You're building around stablecoins: a USDC onramp with zero 1Shot fee on Arc and no KYB, plus stablecoin gas and Circle CCTP bridging, are built in.
- You need Bitcoin sending, not just signing, alongside Solana and EVM networks.

Privy also has scale to point to: it lists Ramp, Deel, Hyperliquid and Klarna as customers. [Privy](https://www.privy.io/)

## FAQ

${faqBlock}

## Sources

Privy details as published on November 4, 2026:

- [Privy pricing](https://www.privy.io/pricing)
- [Privy security architecture](https://docs.privy.io/guide/security/architecture) and [security FAQ](https://docs.privy.io/security/security-faqs)
- [Privy key export](https://docs.privy.io/wallets/wallets/export)
- [Privy supported chains](https://docs.privy.io/wallets/overview/chains)
- [Privy React setup](https://docs.privy.io/basics/react/setup)
- [Privy gas sponsorship](https://docs.privy.io/wallets/gas-and-asset-management/gas/overview)
- [Privy fiat onramps](https://docs.privy.io/wallets/funding/fiat-onramp)
- [Privy security and SOC 2](https://www.privy.io/security)
- [Stripe acquires Privy (SiliconANGLE, June 11, 2025)](https://siliconangle.com/2025/06/11/stripe-acquires-crypto-wallet-infrastructure-provider-privy/)
- [1Shot pricing](${pricing}) and [1Shot Wallet](${wallet})

Canonical: ${page}
`;
}
