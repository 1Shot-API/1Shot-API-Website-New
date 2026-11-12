import { absoluteUrl } from "../site";

export const BEST_EMBEDDED_WALLETS_SLUG = "best-embedded-wallets";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "Best Embedded Wallets in 2026: Pricing and Features Compared";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "Best Embedded Wallets 2026: Pricing at 1K–1M Users";

export const SEO_DESCRIPTION =
  "Compare Privy, Dynamic, Turnkey, Coinbase CDP, Para, thirdweb and 1Shot. At 100,000 users, published prices run from $0 (1Shot) to about $6,500 a month (Privy).";

export const SEO_CATEGORY = "Embedded wallet";

export const OG_IMAGE = "/images/blog/best-embedded-wallets.png";
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 537;
export const OG_IMAGE_ALT =
  "2026 guide to the best embedded wallets, pricing compared at 1,000 to 1,000,000 users: 1Shot, Privy, Dynamic, Turnkey, Para, and thirdweb";

export const SEO_KEYWORDS = [
  "embedded wallet",
  "embedded wallet pricing",
  "Privy",
  "Dynamic",
  "Turnkey",
  "Para",
  "thirdweb",
  "Coinbase CDP",
  "1Shot Wallet",
  "MAU",
  "non-custodial wallet",
] as const;

export const VS_PRIVY_PATH = "/blog/1shot-vs-privy";
export const VS_DYNAMIC_PATH = "/blog/1shot-vs-dynamic";
export const VS_TURNKEY_PATH = "/blog/1shot-vs-turnkey";
export const VS_COINBASE_CDP_PATH = "/blog/1shot-vs-coinbase-cdp";

export const PRICING_ROWS = [
  {
    provider: "1Shot",
    href: "/pricing",
    external: false,
    billedOn: "Nothing for the wallet",
    at1k: "$0",
    at10k: "$0",
    at100k: "$0",
    at1m: "$0",
  },
  {
    provider: "thirdweb",
    href: "https://thirdweb.com/pricing",
    external: true,
    billedOn: "Plan + per active wallet",
    at1k: "$99",
    at10k: "$234",
    at100k: "$1,584",
    at1m: "$10,584",
  },
  {
    provider: "Para",
    href: "https://www.getpara.com/pricing",
    external: true,
    billedOn: "Per active user",
    at1k: "$0",
    at10k: "$500",
    at100k: "$4,000, Enterprise suggested",
    at1m: "Enterprise",
  },
  {
    provider: "Dynamic",
    href: "https://www.fireblocks.com/dynamic-pricing",
    external: true,
    billedOn: "Plan + per active user",
    at1k: "$249",
    at10k: "$274–$499",
    at100k: "$724–$4,999",
    at1m: "$5,224–$49,999",
  },
  {
    provider: "Coinbase CDP",
    href: "https://www.coinbase.com/developer-platform/pricing",
    external: true,
    billedOn: "Wallet operations",
    at1k: "$25",
    at10k: "$475",
    at100k: "$4,975",
    at1m: "$49,975",
  },
  {
    provider: "Privy",
    href: "https://www.privy.io/pricing",
    external: true,
    billedOn: "Users, signatures and volume",
    at1k: "$299",
    at10k: "$499–$2,000",
    at100k: "~$6,500",
    at1m: "~$51,500",
  },
  {
    provider: "Turnkey",
    href: "https://www.turnkey.com/pricing",
    external: true,
    billedOn: "Per signature",
    at1k: "~$349",
    at10k: "Not listed (Pro includes 2,000 wallets)",
    at100k: "Not listed",
    at1m: "Not listed",
  },
] as const;

export const FEATURE_ROWS = [
  {
    provider: "1Shot",
    keyModel: "Derived from the user's passkey (WebAuthn PRF)",
    chains: "13 EVM networks, Solana, Bitcoin",
    account: "No",
    exportBlocked: "No",
    login:
      "Not an identity provider: keep your own SSO, or sign in with SIWE",
  },
  {
    provider: "Privy",
    keyModel: "Secure enclave + secret sharing",
    chains:
      "EVM, Solana, Tempo, Tron; Bitcoin signing only; more partial",
    account: "App ID",
    exportBlocked: "Yes",
    login: "Email, SMS, passkeys, social, custom, external wallets",
  },
  {
    provider: "Coinbase CDP",
    keyModel: "Secure enclaves (TEEs) run by Coinbase",
    chains: "EVM networks and Solana",
    account: "CDP Portal project",
    exportBlocked: "No",
    login: "Email, SMS, social, SIWE, or a custom JWT",
  },
  {
    provider: "Dynamic",
    keyModel: "MPC, server share in a secure enclave",
    chains: "EVM, Solana, Bitcoin, Sui, TON, Stellar, Tron and more",
    account: "Environment ID",
    exportBlocked: "Yes",
    login: "Email, SMS, passkeys, social, 800+ external wallets",
  },
  {
    provider: "Turnkey",
    keyModel: "Secure enclaves + policy engine",
    chains:
      "Any secp256k1/Ed25519 chain; full SDK on EVM and Solana",
    account: "Organization + API key",
    exportBlocked:
      "Not documented; exported wallets stay in Turnkey",
    login: "Passkeys, email, OAuth, SMS (Enterprise)",
  },
  {
    provider: "Para",
    keyModel: "MPC, one share on device, one in Para's HSMs",
    chains: "EVM, Solana, Cosmos, Stellar",
    account: "API key",
    exportBlocked:
      "Not documented; some wallet types can't be exported",
    login: "Email, SMS, social, passkeys, guest",
  },
  {
    provider: "thirdweb",
    keyModel: "Secure enclave",
    chains: "2,500+ EVM chains; Solana for server wallets",
    account: "Client ID; paid plan",
    exportBlocked: "Yes",
    login: "Email, phone, social, passkeys, external wallets",
  },
] as const;

export const GAS_ONRAMP_ROWS = [
  {
    provider: "1Shot",
    gas: "USDC on 13 EVM networks, plus USDT, USDG or mUSD on some; published fee",
    onramp:
      "Circle; zero 1Shot onramp fee on Arc; no KYB for your app",
  },
  {
    provider: "Privy",
    gas: "USDC, USDT on five EVM networks via Alchemy",
    onramp: "Stripe, MoonPay, Coinbase, Meld (Meld needs KYB)",
  },
  {
    provider: "Coinbase CDP",
    gas: "Smart-account sponsorship; no public price",
    onramp:
      "Coinbase Onramp, marketed as no-fee USDC; FAQ lists card and ACH fees",
  },
  {
    provider: "Dynamic",
    gas: "Not documented; mainnet gas sponsorship is Enterprise-only",
    onramp: "Coinbase, incl. Apple Pay guest checkout (US)",
  },
  {
    provider: "Turnkey",
    gas: "Sponsorship via gas station or EIP-7702",
    onramp:
      "Coinbase, MoonPay; you need your own provider account and KYB",
  },
  {
    provider: "Para",
    gas: "Through third-party account abstraction providers",
    onramp: "Stripe, MoonPay, Ramp (Ramp needs KYB)",
  },
  {
    provider: "thirdweb",
    gas: "ERC-20 paymaster; 2.5% mainnet gas surcharge on sponsored gas",
    onramp: "Coinbase, Transak, Stripe; no thirdweb fee",
  },
] as const;

export const DESIGN_ROWS = [
  {
    design: "Secure enclave",
    providers: "Privy (default), Turnkey, thirdweb, Coinbase CDP",
    signing:
      "The complete key is assembled or held inside an enclave on the provider's servers",
    trust:
      "The enclave hardware and the provider's word that keys and user shares aren't retained",
  },
  {
    design: "Multi-party computation (MPC)",
    providers: "Dynamic, Para",
    signing:
      "The key is never assembled; the provider's share signs together with the user's share on every transaction",
    trust:
      "The provider to protect its share and keep its signing service running",
  },
  {
    design: "Fully client-side",
    providers: "1Shot",
    signing:
      "Keys are derived on the user's device from their passkey; servers never receive the passkey output or any key",
    trust: "The open-source wallet code served from wallet.1shotapi.com",
  },
] as const;

export const BLOG_FAQ = [
  {
    question: "What is the cheapest embedded wallet?",
    answer:
      "1Shot is free at any number of users, with no API key. Among paid providers, Para and Privy have free tiers for small apps (up to 1,200 and 499 monthly active users), Coinbase CDP includes 5,000 wallet operations a month free and then charges $0.005 each, and thirdweb has the lowest published per-wallet rates at high volume.",
  },
  {
    question: "Is there a free embedded wallet with no user limit?",
    answer:
      "Yes. The 1Shot Wallet has no monthly-active-user limit or fee. Its only usage-based charge is the optional EVM gas relayer, billed per confirmed transaction.",
  },
  {
    question: "Which embedded wallets support Bitcoin?",
    answer:
      "1Shot and Dynamic support sending BTC. Turnkey supports Bitcoin addresses and signing, and Privy supports raw Bitcoin signing plus BTC through a Spark integration. Coinbase CDP covers EVM and Solana and doesn't document Bitcoin. Para and thirdweb don't document Bitcoin support either.",
  },
  {
    question: "Which embedded wallets work across apps?",
    answer:
      "1Shot wallets do by default: a user's passkey opens the same wallet in every app that embeds 1Shot, so funds and history follow them. Para's universal wallets also work across participating apps, with per-app permission approvals. Coinbase CDP gives one wallet per user per project, and that wallet works only on the origin where it was created.",
  },
  {
    question: "What is MAU billing?",
    answer:
      "Most providers bill per monthly active user: anyone who logs in or has a wallet created that month. Some, like Turnkey, bill per signature instead, so costs depend on how often users transact. Coinbase CDP bills per wallet operation: the first 5,000 a month are free, then $0.005 each.",
  },
  {
    question: "Who owns Privy and Dynamic?",
    answer:
      "Stripe acquired Privy in June 2025, and Fireblocks acquired Dynamic in October 2025.",
  },
] as const;

function pricingTableMarkdown(): string {
  const header = `| Provider | Billed on | 1,000 users | 10,000 users | 100,000 users | 1,000,000 users |
| --- | --- | --- | --- | --- | --- |`;
  const rows = PRICING_ROWS.map((row) => {
    const href = row.external ? row.href : absoluteUrl(row.href);
    return `| [${row.provider}](${href}) | ${row.billedOn} | ${row.at1k} | ${row.at10k} | ${row.at100k} | ${row.at1m} |`;
  });
  return [header, ...rows].join("\n");
}

function featureTableMarkdown(): string {
  const header = `| Provider | Key model | Chains | API key or account to integrate | Can the app block key export? | Login methods |
| --- | --- | --- | --- | --- | --- |`;
  const rows = FEATURE_ROWS.map(
    (row) =>
      `| ${row.provider} | ${row.keyModel} | ${row.chains} | ${row.account} | ${row.exportBlocked} | ${row.login} |`,
  );
  return [header, ...rows].join("\n");
}

function gasOnrampTableMarkdown(): string {
  const header = `| Provider | Gas in stablecoins | Built-in fiat onramp |
| --- | --- | --- |`;
  const rows = GAS_ONRAMP_ROWS.map(
    (row) => `| ${row.provider} | ${row.gas} | ${row.onramp} |`,
  );
  return [header, ...rows].join("\n");
}

function designTableMarkdown(): string {
  const header = `| Design | Providers | Where signing happens | What you trust |
| --- | --- | --- | --- |`;
  const rows = DESIGN_ROWS.map(
    (row) =>
      `| ${row.design} | ${row.providers} | ${row.signing} | ${row.trust} |`,
  );
  return [header, ...rows].join("\n");
}

export function buildBestEmbeddedWalletsMarkdown(): string {
  const page = absoluteUrl(`/blog/${BEST_EMBEDDED_WALLETS_SLUG}`);
  const pricing = absoluteUrl("/pricing");
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const architecture = absoluteUrl("/docs/embedded-wallet/architecture");
  const onePasskey = absoluteUrl(
    "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet",
  );
  const vsPrivy = absoluteUrl(VS_PRIVY_PATH);
  const vsDynamic = absoluteUrl(VS_DYNAMIC_PATH);
  const vsTurnkey = absoluteUrl(VS_TURNKEY_PATH);
  const vsCoinbase = absoluteUrl(VS_COINBASE_CDP_PATH);
  const paraPortability = "https://docs.getpara.com/v2/concepts/portability";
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

We compared seven embedded wallet providers on what they cost at 1,000 to 1,000,000 users, how keys are held, which chains they support and what you need to integrate. Prices are from each provider's public pricing page as of November 4, 2026, except Coinbase CDP, which was checked November 8, 2026.

The short version: 1Shot is the only one that's free at every scale with no API key. Privy, Dynamic, Turnkey, Para, thirdweb and Coinbase CDP all charge per user, per signature or per wallet operation, and each has strengths 1Shot doesn't, covered below.

We make 1Shot, so we've linked every competitor figure to its source. If something is out of date, email info@1shotapi.com and we'll fix it.

## What each one costs per month

At 100,000 monthly active users, published list prices range from $0 (1Shot) to about $6,500 (Privy). Above that, most providers move you to Enterprise pricing through sales.

${pricingTableMarkdown()}

How to read this table:

- **Wallet costs only.** Gas, RPC, server wallets, extra seats and onramp fees aren't included.
- **Dynamic** lists its overage as $0.05 per user in one place and $0.005 in another on the same page, so we show both.
- **Privy** includes 50,000 signatures a month, then $0.01 each. Above 10,000 users it switches to a $2,000 base plus $0.05 per user.
- **Coinbase CDP** includes 5,000 wallet operations a month free, then $0.005 each. We assumed 10 operations per user a month (4 sends and 2 signatures). Signing a message is 1 operation, sending a transaction is 2, and creating an account is 1. Reads are free.
- **Turnkey** charges per signature. We assumed 5 signatures per user per month on the $99 Pro plan ($0.05 each). Pro includes up to 2,000 wallets and Turnkey doesn't list a price for more, so larger sizes show as not listed.
- **thirdweb** removed its free plan in July 2026; Growth is $99 a month with the first 1,000 wallets included, then $0.015 per wallet up to 100,000 and $0.01 after. thirdweb doesn't say whether rates are graduated; we assumed each rate applies only within its range.
- **1Shot's** optional gas relayer on EVM charges $0.01 per confirmed transaction (or gas plus 20% when gas is over $0.01). [1Shot pricing](${pricing}).

## Features compared

${featureTableMarkdown()}

${gasOnrampTableMarkdown()}

## Where the key lives when users sign

All seven call themselves non-custodial, but there are three very different designs, and they differ in what you have to take on trust.

${designTableMarkdown()}

With enclave and MPC designs, key material or a key share sits on infrastructure you can't inspect, so you can't independently confirm how it's handled. With 1Shot there's no server-side share at all. [1Shot architecture](${architecture})

## Each provider in brief

**1Shot: best for stablecoin and multi-chain apps that don't want per-user costs.** Free at any scale, with no backend component: it's a client-side iframe, so there's no API key, no server SDK and no tokens to verify. One passkey gives each user EVM, Solana and Bitcoin wallets. Wallets are portable by default: the same passkey opens the same wallet in every app that embeds 1Shot, with no extra setup from you. Built-in USDC onramp with zero 1Shot fee on Arc, stablecoin gas and Circle CCTP bridging. It isn't an identity provider, so it works alongside your existing login (or SIWE) and doesn't offer email or social sign-in itself. Trade-offs: fewer chains and a younger company than the others here. [1Shot Wallet](${wallet})

**Privy: best for consumer apps that need many login options and enterprise assurance.** Now part of Stripe, with SOC 2 Type II, broad SDKs including mobile and Unity, and customers like Ramp and Klarna. Costs climb quickly past 10,000 users. [1Shot vs Privy](${vsPrivy})

**Dynamic: best for apps whose users mostly bring their own wallets.** Connects 800+ external wallets and supports the widest chain list here, including Bitcoin. Owned by Fireblocks since October 2025. There's no free production tier, and features like mainnet gas sponsorship and delegated access are Enterprise-only. [1Shot vs Dynamic](${vsDynamic})

**Coinbase CDP: best for apps that want Coinbase's brand, Base swaps and a built-in USDC onramp.** The first 5,000 wallet operations a month are free, then $0.005 each, so 100,000 users at 10 operations each is about $4,975 a month. Keys stay in Coinbase enclaves. A basic wallet needs a free CDP Portal project; the onramp, server wallets and key import need your backend and a CDP Secret API key. There is one wallet per user per project, and it works only on the origin where it was created. Chains are EVM and Solana, with no Bitcoin. Built-in swaps on Base and x402 payments. [1Shot vs Coinbase CDP](${vsCoinbase})

**Turnkey: best for teams that want low-level key infrastructure and fine-grained policies.** Hardware-backed enclaves, an expressive policy engine and strong agent tooling, used by Polymarket and World App among others. Per-signature pricing adds up for active consumer apps, and Pro includes only 2,000 wallets, with no listed price beyond that. [1Shot vs Turnkey](${vsTurnkey})

**Para: best for teams that want predictable per-user pricing with a free tier.** No per-signature fees, a free tier of 1,200 users and a polished login modal with many sign-in options. Like 1Shot, Para offers wallets that work across apps; with Para's universal wallets, users approve permissions for each app and Para keeps an allow-list of participating apps. No Bitcoin support documented. [Para portability](${paraPortability})

**thirdweb: best for EVM teams that want wallets, RPC, contracts and payments from one vendor.** Covers 2,500+ EVM chains with low per-wallet rates at scale, but requires a paid plan from $99 a month and charges a 2.5% surcharge on sponsored mainnet gas.

## How to choose

Start with the questions that rule providers out:

1. **Who should own login?** 1Shot doesn't try to be your identity provider. If you already use Auth0, Cognito or another SSO provider, 1Shot sits alongside it and leaves your login flow alone. If you don't have one, users can sign in to your app with their 1Shot wallet through Sign-In with Ethereum (SIWE) or Sign In With Solana. Privy, Dynamic and Para bundle authentication with the wallet: they can accept tokens from providers like Auth0, but the wallet provider then sits in your login path (at Dynamic, bring-your-own auth is Enterprise-only), and Privy and Para bill on authenticated users. Coinbase CDP also bundles email, SMS and social sign-in, or accepts your own identity provider via JWT, and its onramp needs a backend secret. If most of your users bring their own wallet, look at Dynamic or the open-source RainbowKit.
2. **What will it cost at your target scale?** Price your 12-month user goal, not today's count. Per-user, per-signature and per-operation fees are small at 1,000 users and significant at 100,000.
3. **Which chains do you need?** Full Bitcoin send support narrows these seven to 1Shot and Dynamic. Coinbase CDP covers EVM and Solana. Many EVM chains favors thirdweb or Privy.
4. **Should users keep one wallet across apps?** With 1Shot, the same passkey opens the same wallet in any app that embeds it. Para's universal wallets also travel between participating apps. Coinbase CDP does not: one wallet per user per project, and only on the origin where it was created.
5. **Can users leave with their keys?** Check whether the provider lets your app disable export, and what happens to wallets if you switch providers.
6. **How will users get funds in?** An onramp that needs your own KYB can add weeks before launch.
7. **What does your security review require?** SOC 2 reports and audits matter to some buyers more than features.

## FAQ

${faqBlock}

## Sources

All checked November 4, 2026. Coinbase CDP figures were checked November 8, 2026.

- **Privy:** [pricing](https://www.privy.io/pricing), [security architecture](https://docs.privy.io/guide/security/architecture), [chains](https://docs.privy.io/wallets/overview/chains), [key export](https://docs.privy.io/wallets/wallets/export), [onramps](https://docs.privy.io/wallets/funding/fiat-onramp)
- **Dynamic:** [pricing](https://www.fireblocks.com/dynamic-pricing), [Fireblocks acquisition](https://www.fireblocks.com/blog/fireblocks-acquires-dynamic), [MPC wallets](https://www.dynamic.xyz/docs/wallets/mpc/overview), [key export](https://www.dynamic.xyz/docs/react/wallets/embedded-wallets/mpc/import-export), [gas sponsorship](https://www.dynamic.xyz/docs/overview/migrations/zerodev-to-native-gas-sponsorship), [onramp](https://www.dynamic.xyz/docs/react/money-and-funding/coinbase-onramp)
- **Turnkey:** [pricing](https://www.turnkey.com/pricing), [architecture](https://docs.turnkey.com/concepts/overview), [networks](https://docs.turnkey.com/features/networks/overview), [key export](https://docs.turnkey.com/wallets/export-wallets), [onramp](https://docs.turnkey.com/products/embedded-wallets/features/fiat-on-ramp)
- **Para:** [pricing](https://www.getpara.com/pricing), [security](https://docs.getpara.com/v3/concepts/security), [chains](https://docs.getpara.com/v3/introduction/chain-support), [portability](https://docs.getpara.com/v2/concepts/portability), [key export](https://docs.getpara.com/v2/react/guides/customization/export-private-key)
- **thirdweb:** [pricing](https://thirdweb.com/pricing), [wallet security](https://portal.thirdweb.com/wallets/security), [wallet FAQ](https://portal.thirdweb.com/wallets/faq), [onramp providers](https://portal.thirdweb.com/payments/onramp-providers)
- **Coinbase CDP:** [pricing](https://www.coinbase.com/developer-platform/pricing), [wallet operations](https://docs.cdp.coinbase.com/embedded-wallets/pricing), [embedded wallets](https://www.coinbase.com/developer-platform/discover/launches/embedded-wallets-ga), [onramp FAQ](https://docs.cdp.coinbase.com/onramp/additional-resources/faq.md)
- **1Shot:** [pricing](${pricing}), [1Shot Wallet](${wallet}), [one passkey, three chains](${onePasskey})

Canonical: ${page}
`;
}
