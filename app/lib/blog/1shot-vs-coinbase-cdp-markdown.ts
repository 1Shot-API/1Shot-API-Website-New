import { absoluteUrl } from "../site";

export const ONE_SHOT_VS_COINBASE_CDP_SLUG = "1shot-vs-coinbase-cdp";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "1Shot vs Coinbase CDP Embedded Wallets: Stablecoin Wallets Compared";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "1Shot vs Coinbase CDP Embedded Wallets (2026)";

export const SEO_DESCRIPTION =
  "1Shot Wallet is $0 at any scale. At 100,000 users, Coinbase CDP Embedded Wallets cost about $4,975 a month. Compare key custody, login, chains and x402.";

export const SEO_CATEGORY = "Embedded wallet";

export const OG_IMAGE = "/images/blog/1shot-vs-coinbase-cdp.png";
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 537;
export const OG_IMAGE_ALT =
  "1Shot vs Coinbase CDP comparison card: $0 for 1Shot Wallet at 100,000 users, about $4,975 per month for Coinbase CDP at published rates";

export const SEO_KEYWORDS = [
  "1Shot vs Coinbase",
  "Coinbase CDP",
  "CDP Embedded Wallets",
  "stablecoin wallet",
  "embedded wallet",
  "x402",
  "1Shot Wallet",
  "WebAuthn PRF",
] as const;

export const ROUNDUP_PATH = "/blog/best-embedded-wallets";

export const GLANCE_ROWS = [
  {
    label: "Price",
    oneshot: "$0 at any scale",
    cdp: "5,000 wallet operations free a month, then $0.005 each",
  },
  {
    label: "Billed on",
    oneshot:
      "Nothing for the wallet; optional relayer fee per confirmed transaction",
    cdp: "Wallet operations: creating an account, signing, sending",
  },
  {
    label: "Account to integrate",
    oneshot: "None",
    cdp: "Free CDP Portal account, project ID and domain allowlist",
  },
  {
    label: "Backend component",
    oneshot: "None, onramp included; a client-side iframe",
    cdp: "Not for a basic wallet; onramp, server wallets and key import need your backend with a CDP Secret API key",
  },
  {
    label: "Key model",
    oneshot:
      "Derived on the user's device from their passkey (WebAuthn PRF)",
    cdp: "Held in secure enclaves (TEEs) run by Coinbase",
  },
  {
    label: "Login",
    oneshot:
      "Not an identity provider; keep your own SSO, or sign in with SIWE",
    cdp: "Email, SMS, Google, Apple, X, Telegram, Sign-In with Ethereum; or your own identity provider via JWT",
  },
  {
    label: "Key export",
    oneshot: "Users can always export",
    cdp: "Users can export; apps never see the key",
  },
  {
    label: "Key import",
    oneshot: "Yes",
    cdp: "Yes (EVM and Solana)",
  },
  {
    label: "Chains",
    oneshot: "13 EVM networks, Solana and Bitcoin",
    cdp: "EVM networks and Solana",
  },
  {
    label: "Same wallet across apps",
    oneshot:
      "Yes, the same passkey opens it in any app that embeds 1Shot",
    cdp: "No; one wallet per user per CDP project, usable only on the origin it was created on",
  },
  {
    label: "USDC onramp",
    oneshot:
      "Built in via Circle; zero 1Shot fee on Arc; no KYB for your app",
    cdp: "Built-in Coinbase Onramp, marketed as no-fee for USDC",
  },
  {
    label: "Swaps",
    oneshot: "Not built in",
    cdp: "Built in, on Base",
  },
] as const;

export const COST_ROWS = [
  { mau: "1,000", operations: "10,000", oneshot: "$0", cdp: "$25" },
  { mau: "10,000", operations: "100,000", oneshot: "$0", cdp: "$475" },
  { mau: "100,000", operations: "1,000,000", oneshot: "$0", cdp: "$4,975" },
  {
    mau: "1,000,000",
    operations: "10,000,000",
    oneshot: "$0",
    cdp: "$49,975",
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
    question: "What's the best stablecoin wallet platform for my app?",
    answer:
      "It depends on what you're optimizing for. Coinbase CDP is a strong choice if you want Coinbase's brand, built-in sign-in and swaps on Base. 1Shot is the stronger choice if you want a free wallet at any scale, keys that stay on the user's device, Bitcoin support and no backend. For a wider comparison, see Best Embedded Wallets in 2026.",
  },
  {
    question: "How much do Coinbase CDP Embedded Wallets cost?",
    answer:
      "The first 5,000 wallet operations each month are free, then $0.005 per operation. Sending a transaction counts as 2 operations, and signing a message or creating an account counts as 1. Reads are free.",
  },
  {
    question: "Is there a free alternative to Coinbase's embedded wallet?",
    answer:
      "Yes. 1Shot Wallet is free at any number of users and operations, with no API key or account. Its only usage-based cost is the optional gas relayer on EVM.",
  },
  {
    question: "Can I move users from CDP to 1Shot, or back?",
    answer:
      "Yes. Both let users export their private key, and both support importing an existing key, so a user can keep the same address.",
  },
  {
    question: "Does Coinbase CDP support Bitcoin?",
    answer:
      "CDP Embedded Wallets cover EVM networks and Solana. 1Shot also supports holding and sending BTC on the Bitcoin network.",
  },
  {
    question: "Do both support x402?",
    answer:
      "Yes. Coinbase introduced the x402 payment standard, and 1Shot Wallet can make x402 payments as well.",
  },
] as const;

function glanceTableMarkdown(): string {
  const header = `| | 1Shot Wallet | Coinbase CDP Embedded Wallets |
| --- | --- | --- |`;
  const rows = GLANCE_ROWS.map(
    (row) => `| ${row.label} | ${row.oneshot} | ${row.cdp} |`,
  );
  return [header, ...rows].join("\n");
}

function costTableMarkdown(): string {
  const header = `| Monthly active users | Wallet operations (10 per user) | 1Shot Wallet | Coinbase CDP |
| --- | --- | --- | --- |`;
  const rows = COST_ROWS.map(
    (row) =>
      `| ${row.mau} | ${row.operations} | ${row.oneshot} | ${row.cdp} |`,
  );
  return [header, ...rows].join("\n");
}

export function buildOneShotVsCoinbaseCdpMarkdown(): string {
  const page = absoluteUrl(`/blog/${ONE_SHOT_VS_COINBASE_CDP_SLUG}`);
  const roundup = absoluteUrl(ROUNDUP_PATH);
  const vsPrivy = absoluteUrl("/blog/1shot-vs-privy");
  const vsDynamic = absoluteUrl("/blog/1shot-vs-dynamic");
  const vsTurnkey = absoluteUrl("/blog/1shot-vs-turnkey");
  const whatAre = absoluteUrl("/blog/what-are-embedded-wallets");
  const whoControls = absoluteUrl(
    "/blog/who-actually-controls-an-embedded-wallet",
  );
  const onboarding = absoluteUrl("/blog/stablecoin-onboarding-conversion");
  const gasGuide = absoluteUrl("/blog/gas-abstraction-stablecoin-products");
  const arcOnramp = absoluteUrl("/blog/1shot-wallet-arc-onramp-kit");
  const pricing = absoluteUrl("/pricing");
  const architecture = absoluteUrl("/docs/embedded-wallet/architecture");
  const bridging = absoluteUrl("/docs/embedded-wallet/usdc-bridging");
  const x402 = absoluteUrl("/docs/embedded-wallet/x402-payments");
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

If you're choosing a stablecoin wallet platform for your app, Coinbase's CDP Embedded Wallets and 1Shot Wallet are two common options. Both give your users a stablecoin wallet inside your app. 1Shot charges zero onramp fee on Arc; Coinbase's onramp FAQ lists card and ACH fees. The differences are in pricing, where keys live and how much of Coinbase's platform you sign up for.

CDP charges per wallet operation after 5,000 free a month, keeps keys in Coinbase-run secure enclaves, and needs a CDP Portal project. 1Shot is free at any scale, derives keys entirely on the user's device, and has no account, API key or backend component.

CDP is the better fit if you want Coinbase's brand, its onramp reach and built-in swaps on Base. 1Shot is the better fit if you want costs that don't grow with usage, fully client-side keys, Bitcoin alongside EVM and Solana, or a wallet that follows users across apps.

Coinbase details below are from its public pricing page and docs as of November 8, 2026. This comparison is part of [Best Embedded Wallets in 2026](${roundup}). See also [1Shot vs Privy](${vsPrivy}), [1Shot vs Dynamic](${vsDynamic}) and [1Shot vs Turnkey](${vsTurnkey}), plus [what an embedded wallet is](${whatAre}) and [who controls the key](${whoControls}).

## At a glance

${glanceTableMarkdown()}

## What it costs as you grow

CDP is one of the cheaper paid options for small apps, and its cost rises with how much users transact. At 100,000 active users making 10 wallet operations each a month, CDP's published rate comes to about $4,975 a month. 1Shot stays at $0.

${costTableMarkdown()}

How we calculated CDP's figures:

- **Rate:** the first 5,000 operations a month are free, then $0.005 each, with no contracts or minimums.
- **What counts:** signing a message is 1 operation, sending a transaction is 2, and creating an account is 1. Reads are free.
- **Our assumption:** 10 operations per user a month (4 sends and 2 signatures). Wallet creation for new users would add to this.

With 1Shot, the only usage-based cost is optional: if you sponsor gas or let users pay gas in stablecoins on EVM, the relayer charges $0.01 per confirmed transaction when gas is under $0.01, or gas plus 20% above that. [1Shot pricing](${pricing}) · [CDP pricing](https://www.coinbase.com/developer-platform/pricing) · [CDP wallet operations](https://docs.cdp.coinbase.com/embedded-wallets/pricing)

## Where the key lives, and what you trust

Both are self-custodial in the sense that users can export their keys and the app never sees them. They differ in where the key is used when a user signs.

**Coinbase CDP** keeps keys in trusted execution environments inside Coinbase's own infrastructure: "CDP handles all private key security inside a Trusted Execution Environment." Every signature happens on Coinbase's servers, so you're relying on Coinbase's enclaves and its word that key material isn't retained. For many teams, Coinbase's reputation makes that an easy trade. [CDP Embedded Wallets](https://www.coinbase.com/developer-platform/discover/launches/embedded-wallets-ga)

**1Shot is fully client-side.** Each key is derived on the user's device from their passkey (WebAuthn PRF), inside a sandboxed signing frame that can't make network requests. 1Shot's servers never receive the passkey output or any private key. What you trust instead is the wallet code served from wallet.1shotapi.com, whose source is public on GitHub. [1Shot architecture](${architecture})

Both let users export their key from an isolated frame, and both support importing an existing key, so users can move between the two. [CDP import and export](https://docs.cdp.coinbase.com/wallets/using-wallets/import-and-export)

## Integration: accounts, login and your backend

**Account.** CDP needs a free CDP Portal account and a project before you start. 1Shot needs nothing: install the provider, point it at the hosted wallet, and you're live. On the user side, every step before a first transaction costs you users; we've written about [why stablecoin onboarding loses most users before their first transaction](${onboarding}).

**Login.** CDP comes with its own sign-in (email, SMS, Google, Apple, X, Telegram and Sign-In with Ethereum), or you can plug in your own identity provider such as Auth0, Firebase or Cognito by pointing CDP at your JWKS endpoint. You pick one or the other per project. 1Shot doesn't try to be an identity provider: it sits alongside whatever login you already have, or users can sign in to your app with their wallet using Sign-In with Ethereum. [CDP custom authentication](https://docs.cdp.coinbase.com/wallets/authentication/custom-authentication.md)

**Backend.** This is where the two differ most. A basic CDP wallet runs in the browser with a project ID from the CDP Portal and your domains added to its allowlist. But as soon as you add Coinbase Onramp, you need server-side code: Coinbase requires onramp requests to be authenticated with a JWT or session token generated on your backend with a CDP Secret API key, which you store as a server secret and expose through your own API routes. Server wallets, policies and key import use the same server-side credentials. [CDP Embedded Wallets quickstart](https://docs.cdp.coinbase.com/embedded-wallets/quickstart) · [CDP onramp integration](https://docs.cdp.coinbase.com/embedded-wallets/onramp-integration) · [Onramp session tokens](https://docs.cdp.coinbase.com/onramp-&-offramp/session-token-authentication)

1Shot has no backend component at all, onramp included. The wallet is an iframe that derives keys with WebAuthn PRF in the user's browser, and the Circle-powered onramp runs inside it. There's no project ID, no domain allowlist, no secret to store and no server route to build:

\`\`\`typescript
${CONFIGURE_SNIPPET}
\`\`\`

CDP also offers native SDKs, including Swift for iOS. [CDP Swift SDK](https://docs.cdp.coinbase.com/sdks/cdp-sdks-v2/mobile/swift)

## Stablecoin features

**Onramp.** Both offer a built-in USDC onramp marketed as fee-free. CDP's is Coinbase Onramp: free for developers, with no-fee USDC promoted on its pricing page, though its onramp FAQ lists card and ACH fees and a spread for purchases in general. Coinbase discontinued its hosted guest checkout on June 30, 2026, in favor of a Headless Onramp API that requires app approval. 1Shot's onramp is powered by Circle: users buy USDC by card or bank transfer on Arc with zero 1Shot fee, and your app doesn't need approval or KYB. [How the 1Shot onramp works](${arcOnramp}) · [Coinbase Onramp FAQ](https://docs.cdp.coinbase.com/onramp/additional-resources/faq.md)

**Gas.** Both can hide gas from users. CDP offers gas sponsorship through smart accounts. 1Shot's relayer can sponsor gas or let users pay it in stablecoins on 13 EVM networks, at a published fee of $0.01 per confirmed transaction, or gas plus 20% when gas is over $0.01. More in our guide to [gas abstraction for stablecoin products](${gasGuide}).

**Bridging.** 1Shot moves native USDC between Solana and EVM networks in seconds with Circle's CCTP, and sets up a new Solana wallet's USDC account automatically on the first deposit. [USDC bridging](${bridging})

**Swaps and rewards.** CDP has built-in swaps on Base, and eligible US-based holders can earn up to 3.60% USDC rewards on balances in CDP wallets. 1Shot doesn't offer either.

**x402.** Coinbase introduced x402, an open standard for paying for APIs and content over HTTP with stablecoins. 1Shot Wallet supports x402 payments too, so apps can use the standard with either wallet. [Introducing x402](https://www.coinbase.com/developer-platform/discover/launches/x402) · [1Shot x402 payments](${x402})

## Which one to choose

**Choose Coinbase CDP if:**

- You want built-in email, SMS or social sign-in bundled with the wallet.
- Your product lives on Base and you want built-in swaps.
- You want USDC rewards on balances (currently up to 3.60%, US only).
- Coinbase's brand and scale matter to your users or your security review.
- You also need server wallets with policies from the same provider.

**Choose 1Shot if:**

- You don't want wallet costs to grow with how much users transact.
- You want keys derived entirely on the user's device, with no key material on anyone's servers.
- You want a wallet with no account, no API keys and no backend component.
- You need Bitcoin alongside Solana and EVM networks.
- You want users to carry one wallet across apps: the same passkey opens the same wallet in every app that embeds 1Shot.
- You already have a login system and don't want your wallet provider to become your identity provider.

## FAQ

${faqBlock}

## Sources

Coinbase details as published on November 8, 2026:

- [CDP pricing](https://www.coinbase.com/developer-platform/pricing)
- [CDP wallet operation pricing](https://docs.cdp.coinbase.com/embedded-wallets/pricing)
- [CDP Embedded Wallets general availability (October 15, 2025)](https://www.coinbase.com/developer-platform/discover/launches/embedded-wallets-ga)
- [CDP Embedded Wallets FAQ](https://docs.cdp.coinbase.com/embedded-wallets/faq)
- [CDP custom authentication](https://docs.cdp.coinbase.com/wallets/authentication/custom-authentication.md)
- [CDP key import and export](https://docs.cdp.coinbase.com/wallets/using-wallets/import-and-export)
- [Coinbase Onramp FAQ](https://docs.cdp.coinbase.com/onramp/additional-resources/faq.md)
- [Introducing x402](https://www.coinbase.com/developer-platform/discover/launches/x402)
- [1Shot pricing](${pricing}), [1Shot architecture](${architecture}), [1Shot x402 payments](${x402})

Canonical: ${page}
`;
}
