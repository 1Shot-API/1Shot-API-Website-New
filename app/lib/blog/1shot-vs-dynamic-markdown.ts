import { absoluteUrl } from "../site";

export const ONE_SHOT_VS_DYNAMIC_SLUG = "1shot-vs-dynamic";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "1Shot vs Dynamic: Embedded Wallets Without MAU Fees";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "1Shot vs Dynamic: Free Embedded Wallet, No MAU Fees";

export const SEO_DESCRIPTION =
  "1Shot is $0 at any scale, with no API key. Dynamic starts at $249 a month, and gas sponsorship is Enterprise-only. Compare key export, chains and onramps.";

export const SEO_CATEGORY = "Embedded wallet";

export const OG_IMAGE = "/images/blog/1shot-vs-dynamic.png";
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 537;
export const OG_IMAGE_ALT =
  "1Shot vs Dynamic comparison card: $0 at any scale, no API key, no backend, and gasless without an Enterprise plan";

export const SEO_KEYWORDS = [
  "1Shot vs Dynamic",
  "Dynamic pricing",
  "Fireblocks",
  "embedded wallet",
  "MAU fees",
  "1Shot Wallet",
  "wallet connector",
] as const;

export const ROUNDUP_PATH = "/blog/best-embedded-wallets";

export const GLANCE_ROWS = [
  {
    label: "Price",
    oneshot: "$0 at any scale",
    dynamic:
      "Free sandbox only; Growth $249/mo for up to 5,000 MAU; Enterprise custom",
  },
  {
    label: "Billed on",
    oneshot:
      "Nothing for the wallet; optional relayer fee per confirmed transaction",
    dynamic: "Monthly active users, including pre-generated wallets",
  },
  {
    label: "Account or API key to integrate",
    oneshot: "None",
    dynamic: "Environment ID from the Dynamic Console",
  },
  {
    label: "Key model",
    oneshot:
      "Keys derived from the user's passkey (WebAuthn PRF) in an isolated signing frame",
    dynamic:
      "Threshold MPC: user share on device, server share in a secure enclave",
  },
  {
    label: "Can the app turn off key export?",
    oneshot: "No",
    dynamic: "Yes, with a console toggle",
  },
  {
    label: "External wallet connection",
    oneshot: "No, embedded wallet only",
    dynamic: "800+ wallets, multi-wallet linking",
  },
  {
    label: "Login methods",
    oneshot:
      "Not an identity provider: works alongside your own SSO, or sign in with SIWE",
    dynamic: "Email, SMS, passkeys, TOTP, 11 social logins, external wallets",
  },
  {
    label: "Chains",
    oneshot: "13 EVM networks, Solana, Bitcoin",
    dynamic:
      "EVM, Solana, Bitcoin, Sui, TON, Stellar, Tron, Tempo, Arc; more experimental",
  },
  {
    label: "Gas sponsorship",
    oneshot:
      "On any plan via the relayer, at a published fee; users can also pay gas in stablecoins on EVM",
    dynamic: "Mainnet sponsorship requires Enterprise",
  },
  {
    label: "Agent permissions",
    oneshot: "EIP-7710/7715 scoped delegations",
    dynamic:
      "Delegated access (Enterprise in production), server and agent wallets",
  },
  {
    label: "Ownership",
    oneshot: "1Shot API, Inc.",
    dynamic: "Fireblocks (acquired October 2025)",
  },
] as const;

export const COST_ROWS = [
  { mau: "1,000", oneshot: "$0", dynamic: "$249" },
  { mau: "10,000", oneshot: "$0", dynamic: "$274–$499" },
  { mau: "100,000", oneshot: "$0", dynamic: "$724–$4,999" },
  { mau: "1,000,000", oneshot: "$0", dynamic: "$5,224–$49,999" },
] as const;

export const BLOG_FAQ = [
  {
    question: "Is there a free alternative to Dynamic?",
    answer:
      "Yes. 1Shot Wallet is free in production at any number of users, with no API key or dashboard account. Dynamic's only free option is its sandbox for testing.",
  },
  {
    question: "How much does Dynamic cost?",
    answer:
      "Growth is $249 a month for up to 5,000 monthly active users, then a per-user overage (listed as both $0.05 and $0.005 on its pricing page). Enterprise is priced through sales.",
  },
  {
    question: "Who owns Dynamic?",
    answer:
      "Fireblocks announced its acquisition of Dynamic on October 23, 2025. Dynamic's pricing and product pages now live on fireblocks.com.",
  },
  {
    question: "Can 1Shot connect MetaMask or Phantom?",
    answer:
      "No. 1Shot is an embedded wallet created from a passkey. To let users connect wallets they already have, add a wallet connector next to it. Dynamic connects 800+ wallets across EVM networks, Solana and Bitcoin. RainbowKit is a free, open-source (MIT) React library for connecting Ethereum wallets, built on wagmi and viem; it needs a free WalletConnect project ID. New users get a 1Shot wallet, and crypto-native users connect their own.",
  },
  {
    question: "Does Dynamic support Bitcoin?",
    answer:
      "Yes, both for embedded wallets and for connecting external Bitcoin wallets. 1Shot also supports holding and sending BTC, with Native SegWit addresses.",
  },
] as const;

function glanceTableMarkdown(): string {
  const header = `| | 1Shot Wallet | Dynamic |
| --- | --- | --- |`;
  const rows = GLANCE_ROWS.map(
    (row) => `| ${row.label} | ${row.oneshot} | ${row.dynamic} |`,
  );
  return [header, ...rows].join("\n");
}

function costTableMarkdown(): string {
  const header = `| Monthly active users | 1Shot Wallet | Dynamic Growth |
| --- | --- | --- |`;
  const rows = COST_ROWS.map(
    (row) => `| ${row.mau} | ${row.oneshot} | ${row.dynamic} |`,
  );
  return [header, ...rows].join("\n");
}

export function buildOneShotVsDynamicMarkdown(): string {
  const page = absoluteUrl(`/blog/${ONE_SHOT_VS_DYNAMIC_SLUG}`);
  const roundup = absoluteUrl(ROUNDUP_PATH);
  const vsPrivy = absoluteUrl("/blog/1shot-vs-privy");
  const vsTurnkey = absoluteUrl("/blog/1shot-vs-turnkey");
  const vsCoinbase = absoluteUrl("/blog/1shot-vs-coinbase-cdp");
  const whatAre = absoluteUrl("/blog/what-are-embedded-wallets");
  const whoControls = absoluteUrl("/blog/who-actually-controls-an-embedded-wallet");
  const pricing = absoluteUrl("/pricing");
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const architecture = absoluteUrl("/docs/embedded-wallet/architecture");
  const onePasskey = absoluteUrl(
    "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet",
  );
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

Dynamic is built around connecting the wallets users already have, with an embedded wallet for everyone else. 1Shot is built around the embedded wallet itself: a passkey wallet on EVM, Solana and Bitcoin that's free at any scale and needs no API key.

If most of your users arrive with MetaMask or Phantom, Dynamic's 800+ wallet connectors are hard to beat. If you want every user to get a wallet inside your product without per-user fees, 1Shot is the simpler, cheaper option.

Dynamic's pricing below is from its public pricing page, now hosted by Fireblocks, as of November 4, 2026. This comparison is part of [Best Embedded Wallets in 2026](${roundup}). See also [1Shot vs Privy](${vsPrivy}), [1Shot vs Turnkey](${vsTurnkey}) and [1Shot vs Coinbase CDP](${vsCoinbase}), plus [what an embedded wallet is](${whatAre}) and [who controls the key](${whoControls}).

## At a glance

${glanceTableMarkdown()}

## What it costs

Dynamic has no free production tier: going live starts at $249 a month. At 100,000 monthly active users, its published rates come to between $724 and $4,999 a month. 1Shot is $0 at every size.

${costTableMarkdown()}

Why the ranges: Dynamic's pricing page lists overage above 5,000 users as $0.05 per user in its plan details and $0.005 per user in its FAQ. We've shown both. Large apps will likely be quoted Enterprise pricing instead.

**Several features are Enterprise-only at Dynamic,** so an app that needs them is in "contact sales" territory at any size:

- Gas sponsorship on mainnet (EVM and Solana)
- Delegated access for agents and backends in production
- Webhooks, bring-your-own auth and SSO
- The hosted wallet-connect page

With 1Shot, everything is available to every app. The only usage-based cost is the optional gas relayer on EVM: $0.01 per confirmed transaction, or gas plus 20% when gas is over $0.01. [1Shot pricing](${pricing}) · [Dynamic pricing](https://www.fireblocks.com/dynamic-pricing)

## Connecting wallets vs embedding one

This is the biggest difference in what the two products are for.

**Dynamic** is strongest when your users are already crypto-native. It connects 800+ external wallets across EVM, Solana and Bitcoin, lets one user link several wallets and switch between them, and offers an embedded wallet for people who don't have one. Fireblocks says Dynamic has onboarded more than 50 million users. [Dynamic multi-wallet](https://www.dynamic.xyz/docs/react/wallets/external-wallets/multi-wallet)

**1Shot** is for products where most users have never owned a wallet: fintech and neobank apps, payouts, marketplaces, savings apps. Every user gets a wallet the moment they create a passkey, with no seed phrase, no extension and no extra app. It doesn't connect external wallets, so it's not the right fit if your users expect to sign in with MetaMask. [How 1Shot Wallet works](${wallet})

Many apps need both: an embedded wallet for new users and a connector for existing crypto users. If you only need to connect EVM wallets, [RainbowKit](https://github.com/rainbow-me/rainbowkit) is a free, open-source alternative to a paid connector, and it can sit alongside 1Shot in the same app.

## Custody, export, chains and onramps

**Custody.** Dynamic uses threshold MPC: one key share stays on the user's device and a second share, held by Dynamic, signs inside a secure enclave on its servers. No complete key exists in one place, which is a real strength. But Dynamic's share and signing service take part in every transaction, so you're trusting servers you can't inspect to handle that share correctly and stay online. 1Shot is fully client-side: each key is derived on the user's device from their passkey (WebAuthn PRF), in a sandboxed signing frame with no network access, and 1Shot's servers never receive the passkey output or any key. What you trust instead is the wallet code served from wallet.1shotapi.com, whose source is public. [Dynamic MPC](https://www.dynamic.xyz/docs/wallets/mpc/overview) · [1Shot architecture](${architecture})

**Key export.** Dynamic users can export by default, but developers can switch export off in the console. 1Shot users can always export the key for each chain, and no app setting removes that. [Dynamic key export](https://www.dynamic.xyz/docs/react/wallets/embedded-wallets/mpc/import-export)

**Chains.** Dynamic supports more: EVM, Solana, Bitcoin, Sui, TON, Stellar and Tron fully, plus several experimental chains. 1Shot covers 13 EVM networks, Solana and Bitcoin from a single passkey. [One passkey, three chains](${onePasskey})

**Onramps.** Dynamic offers Coinbase Onramp, including Apple Pay guest checkout for US users up to $500 a week; fees are quoted per order. 1Shot's built-in onramp, powered by Circle, lets users buy USDC by card or bank transfer, with zero 1Shot onramp fee on Arc, and your app doesn't need KYB. [Dynamic onramp](https://www.dynamic.xyz/docs/react/money-and-funding/coinbase-onramp)

## Which one to choose

**Choose Dynamic if:**

- Many of your users already have wallets and expect to connect them.
- You need chains beyond EVM, Solana and Bitcoin.
- You don't have a login system yet and want email, SMS and social sign-in bundled with the wallet.
- You want Fireblocks' backing, SOC 2 Type II and CCSS Level 3, and you're comfortable with Enterprise pricing for gas sponsorship and delegated access.

**Choose 1Shot if:**

- Most of your users are new to crypto and should get a wallet without installing anything.
- You want users to carry one wallet across apps: the same passkey opens the same wallet in every app that embeds 1Shot.
- You want to launch in production for free with no backend component: no dashboard account, no environment ID, just a client-side iframe.
- You need gas sponsorship, stablecoin gas or agent permissions without an Enterprise contract.
- You're building on stablecoins and want a USDC onramp with zero 1Shot fee on Arc that doesn't require your own KYB.
- You want users to always be able to export their keys.

## FAQ

${faqBlock}

## Sources

Dynamic details as published on November 4, 2026:

- [Dynamic pricing (Fireblocks)](https://www.fireblocks.com/dynamic-pricing)
- [Fireblocks acquires Dynamic](https://www.fireblocks.com/blog/fireblocks-acquires-dynamic) and [Dynamic product page](https://www.fireblocks.com/dynamic)
- [Dynamic MPC wallets](https://www.dynamic.xyz/docs/wallets/mpc/overview) and [key import/export](https://www.dynamic.xyz/docs/react/wallets/embedded-wallets/mpc/import-export)
- [Dynamic multi-wallet](https://www.dynamic.xyz/docs/react/wallets/external-wallets/multi-wallet) and [connections](https://www.dynamic.xyz/docs/connections/overview)
- [Dynamic gas sponsorship](https://www.dynamic.xyz/docs/overview/migrations/zerodev-to-native-gas-sponsorship) and [Solana gas sponsorship](https://www.dynamic.xyz/docs/react/smart-wallets/svm-gas-sponsorship)
- [Dynamic delegated access](https://www.dynamic.xyz/docs/overview/wallets/embedded-wallets/mpc/delegated-access/overview)
- [Dynamic Coinbase onramp](https://www.dynamic.xyz/docs/react/money-and-funding/coinbase-onramp)
- [Dynamic quickstart](https://www.dynamic.xyz/docs/react/reference/quickstart)
- [1Shot pricing](${pricing}) and [1Shot Wallet](${wallet})

Canonical: ${page}
`;
}
