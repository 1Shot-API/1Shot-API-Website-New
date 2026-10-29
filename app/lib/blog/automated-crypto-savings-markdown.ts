import { absoluteUrl } from "../site";

export const AUTOMATED_CRYPTO_SAVINGS_SLUG = "automated-crypto-savings";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "CoinOperated: Automated Crypto Savings, Powered by 1Shot Wallet";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "Automated Crypto Savings with CoinOperated + 1Shot Wallet";

export const SEO_DESCRIPTION =
  "CoinOperated is live: self-custodial recurring Bitcoin and Ethereum buys funded by USDC on Arc, powered by 1Shot Wallet and LI.FI.";

/** Agent index summaries (llms.txt / llms-full.txt). */
export const LLMS_SUMMARY = SEO_DESCRIPTION;

/** On-page intro under H1 — distinct from meta description. */
export const POST_LEDE =
  "Set how much to buy and how often—Bitcoin and Ethereum land in your own wallet while the plan runs in the background. Fund with USDC on Arc and start from coinoperated.finance.";

export const SEO_CATEGORY = "Automated crypto savings";

export const BLOG_FAQ = [
  {
    question: "Is CoinOperated a crypto exchange?",
    answer:
      "No. CoinOperated is a crypto savings platform for recurring purchases. Completed buys deliver native Bitcoin and Ethereum to wallet addresses you control rather than leaving balances on a custodial exchange.",
  },
  {
    question: "Do I need KYC to use CoinOperated?",
    answer:
      "If you use Circle Onramp to buy USDC with a card or bank transfer, availability and identity verification are subject to Circle eligibility. If you already have USDC, you can self-deposit on Arc and set up a plan without using the fiat onramp.",
  },
  {
    question: "Where do my Bitcoin and Ethereum go after each purchase?",
    answer:
      "Purchases deliver native BTC on the Bitcoin network and native ETH on the Ethereum network—typically to wallets in your CoinOperated account, or to a custom receive address you specify when creating the plan.",
  },
  {
    question: "How can purchases run without me approving every swap?",
    answer:
      "You sign onchain permissions once when you create a plan. CoinOperated can then relay purchases within those signed limits while you are offline. For a consumer walkthrough see https://coinoperated.finance/how-it-works. For delegation and session-key patterns see https://1shotapi.com/blog/embedded-wallets-session-keys.",
  },
] as const;

export const BLOG_FAQ_DELEGATION_QUESTION = BLOG_FAQ[3].question;

/** Center-cropped from CoinOperated-Preview.png for Open Graph (1.91:1). */
export const OG_IMAGE = "/images/blog/CoinOperated-Preview-og.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT =
  "CoinOperated automated crypto savings powered by 1Shot Wallet";

/** YouTube Short — recurring ACH deposits into USDC on Arc (CoinOperated). */
export const YOUTUBE_ACH_RECURRING_SHORT_ID = "3jm7CuLa8Mg";
export const YOUTUBE_ACH_RECURRING_SHORT_URL = `https://www.youtube.com/shorts/${YOUTUBE_ACH_RECURRING_SHORT_ID}`;
export const YOUTUBE_ACH_RECURRING_SHORT_EMBED = `https://www.youtube.com/embed/${YOUTUBE_ACH_RECURRING_SHORT_ID}`;

export const SEO_KEYWORDS = [
  "CoinOperated",
  "automated crypto savings",
  "automated crypto investing",
  "recurring crypto purchases",
  "crypto DCA",
  "dollar-cost averaging",
  "Bitcoin savings plan",
  "Ethereum savings plan",
  "self-custody crypto",
  "self-custodial Bitcoin",
  "self-custodial Ethereum",
  "non-custodial crypto wallet",
  "buy crypto with USDC",
  "buy Bitcoin with USDC",
  "buy Ethereum with USDC",
  "USDC on Arc",
  "Arc USDC",
  "1Shot Wallet",
  "embedded wallet",
  "passkey wallet",
  "automated crypto transactions",
  "crypto automation",
  "onchain permissions",
  "MetaMask Delegation Framework",
  "delegated crypto transactions",
  "LI.FI",
  "EIP-7710",
  "PAXG",
  "tokenized gold",
  "digital gold",
] as const;

const COINOPERATED_URL = "https://coinoperated.finance";
const COINOPERATED_HOW_IT_WORKS = `${COINOPERATED_URL}/how-it-works`;
const COINOPERATED_FAQ = `${COINOPERATED_URL}/faq`;
const COINOPERATED_FAQ_RECURRING_ACH = `${COINOPERATED_FAQ}#recurring-ach-deposits`;

const METAMASK_DELEGATION_URL =
  "https://docs.metamask.io/smart-accounts-kit/concepts/delegation/overview/";
const LIFI_URL = "https://li.fi";
const PAXG_URL = "https://www.paxg.com/";

export function buildAutomatedCryptoSavingsMarkdown(): string {
  const page = absoluteUrl(`/blog/${AUTOMATED_CRYPTO_SAVINGS_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const walletQuickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const usdcOnramp = absoluteUrl("/docs/embedded-wallet/usdc-onramp");
  const arcOnrampPost = absoluteUrl("/blog/1shot-wallet-arc-onramp-kit");
  const selfCustodialPost = absoluteUrl("/blog/what-is-a-self-custodial-wallet");
  const sessionKeysPost = absoluteUrl("/blog/embedded-wallets-session-keys");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION}"
canonical: ${page}
---

# ${SEO_HEADLINE}

${POST_LEDE}

## CoinOperated is live

[1Shot Wallet](${wallet}) now powers self-custody in [CoinOperated](${COINOPERATED_URL}). CoinOperated is a fully self-custodial crypto savings platform that is **live today** — not a closed beta. Users can set up recurring automated buys of Bitcoin and Ethereum on schedules from hourly to monthly. Purchased assets are delivered to the user's own wallet addresses. Plans are funded with **USDC on Arc Mainnet**.

If you want to build a long-term position without logging into an exchange for every trade, [start a plan on CoinOperated](${COINOPERATED_URL}).

## What is CoinOperated?

CoinOperated is a **crypto savings app** for **automated crypto investing**. The core idea is simple, similar to an automated savings or investing plan: choose an amount, choose an asset, choose a schedule, and let the plan run. You can **pause or resume** anytime. CoinOperated can notify you by email or Telegram when purchases complete or need attention.

This is **recurring crypto purchases** and **crypto DCA** (dollar-cost averaging) without keeping balances on a custodial exchange. With a traditional exchange workflow, you deposit, trade, and assets often stay on the platform until you withdraw. CoinOperated is built for **accumulation**: fund your wallet, set a **Bitcoin savings plan** or **Ethereum savings plan**, and receive **native Bitcoin on the Bitcoin network** and **native ETH on the Ethereum network** in wallets you control.

## Fund your crypto savings plan with USDC

Users onboard funds in two main ways:

- **Debit or credit card** and **ACH bank transfer** through **Circle Onramp**, built into the 1Shot Wallet experience inside CoinOperated
- **Self-deposit**: send USDC you already hold to your CoinOperated address on Arc

Fiat onramp deposits arrive **1-to-1 as USDC on Arc Mainnet**. There is no CoinOperated charge on top of the Circle onramp for USDC delivery to your wallet. Onramp availability is subject to Circle eligibility (region, product rules, and identity verification when you use fiat rails).

Using **USDC as the funding currency** keeps the plan simple: one stable balance on Arc powers scheduled swaps. You do not need to hold separate gas tokens for every network — execution fees for automated purchases are paid from your USDC budget via the 1Shot relayer (see below). If you already have USDC, you can fund a plan **without going through fiat onramp KYC**.

### Video: recurring 0-fee bank deposits

[Watch on YouTube: recurring ACH deposits into USDC on Arc](${YOUTUBE_ACH_RECURRING_SHORT_URL})

You can automate USD bank transfers into USDC over time. Circle Onramp supports free ACH deposits: when you choose bank transfer in Circle Onramp, you receive a virtual bank account. After microdeposit verification, you can set up recurring payments from your personal bank; funds arrive in your wallet as USDC on Arc. Step-by-step instructions are in the [CoinOperated FAQ on recurring ACH deposits](${COINOPERATED_FAQ_RECURRING_ACH}). For a visual walkthrough, see the [YouTube Short](${YOUTUBE_ACH_RECURRING_SHORT_URL}) above.

## Automatically buy Bitcoin and Ethereum

![CoinOperated recurring buy plan setup: amount, asset, and schedule](${absoluteUrl("/images/blog/CoinOperated-plan-creation.png")})

When you create a purchase plan, you define:

- **Asset** — Bitcoin, Ethereum, or both (see below)
- **Amount** — USDC per period (your period budget includes relayer and routing fees taken from that amount)
- **Frequency** — hourly, twice daily, daily, weekly, every two weeks, or monthly
- **Receiver** — CoinOperated wallet addresses by default, or an external address you control (cold storage, multisig, etc.)

If you choose **both** Bitcoin and Ethereum, CoinOperated sets up **two separate plans**, each with half of your selected USDC amount per period — not a single combined on-chain basket.

When a purchase runs, CoinOperated uses your signed onchain permissions to swap **USDC → destination asset** through **[LI.FI](${LIFI_URL})**. **Ethereum** purchases route to **ETH on Ethereum**. **Bitcoin** purchases route to **BTC on Bitcoin** — actual destination-network assets, not an exchange IOU. That means **Bitcoin goes to Bitcoin**; you are not accumulating a wrapped token on a single L2 while calling it a BTC position. (Wrapped Bitcoin products exist elsewhere; CoinOperated's BTC plans target native BTC delivery.)

## Self-custody: your crypto, your wallet

**Self-custody** here means practical control: CoinOperated gives you a **non-custodial crypto wallet** via **1Shot Wallet**. You unlock with a **passkey** (Face ID, Touch ID, Windows Hello, or device PIN) — **no seed phrase to write down** for the primary CoinOperated experience. Purchased **self-custodial Bitcoin** and **self-custodial Ethereum** land at addresses in that wallet (or at a receiver you specify).

CoinOperated **does not hold your BTC or ETH** in a company omnibus account. You are not dependent on an exchange to let you withdraw when you want to move assets. Only you approve transfers out of your wallet.

For background on custody models, see [What is a self-custodial wallet?](${selfCustodialPost}).

## How automated crypto purchases work

**Consumer experience first:** you authorize a savings plan once by signing cryptographic permissions in your wallet. After that, purchases can execute on your schedule **while you are offline**. You do not approve every swap manually.

**Under the hood:**

- **MetaMask Delegation Framework** smart contracts verify scoped permissions (amount, frequency, routing, and destination constraints enforced by caveat enforcers, including LI.FI swap rules)
- **LI.FI** quotes and routes cross-chain acquisition from USDC on Arc to ETH on Ethereum and BTC on Bitcoin (Bitcoin uses a two-hop path documented on [How it works](${COINOPERATED_HOW_IT_WORKS})
- **1Shot public relayer** submits gas-abstracted transactions; fees are paid in USDC from your plan budget

That architecture keeps **user-defined permissions**, **automated execution**, **cross-chain delivery**, and **self-custody** aligned: CoinOperated can relay your plan, but only within the bounds you signed.

For a deeper technical walkthrough, read [session keys and delegations for embedded wallets](${sessionKeysPost}) and the [1Shot gas relayer overview](${gasRelayer}).

## Why CoinOperated is not an exchange

CoinOperated is a **crypto savings platform**, not a traditional exchange.

| Traditional exchange | CoinOperated |
| --- | --- |
| Deposit → trade → assets stay on exchange → withdraw later | Fund USDC → set plan → purchase executes → assets arrive in your wallet |
| Built for active trading | Built for long-term accumulation |

The goal is to make saving into crypto as routine as saving dollars — without giving up custody.

## Powered by 1Shot Wallet

1Shot Wallet provides the **embedded, passkey-backed wallet** inside CoinOperated: account creation, signing, Circle Onramp, and the permission flows that enable **delegated crypto transactions** within strict limits.

CoinOperated chose 1Shot Wallet for:

- **Self-custody** without asking consumers to manage seed phrases
- **Programmable onchain permissions** (ERC-7710-style delegations)
- **Embedded consumer UX** that stays inside the product
- **Cross-chain execution** and USDC-denominated fees via the relayer

Product and integration docs:

- [1Shot Wallet overview](${wallet})
- [1Shot Wallet quickstart](${walletQuickstart})
- [Built-in USDC onramp](${usdcOnramp})
- [Arc Onramp Kit + 1Shot Wallet announcement](${arcOnrampPost})

## Supported assets and networks

| Asset | Network / role |
| --- | --- |
| USDC | Arc Mainnet — plan funding |
| ETH | Ethereum Mainnet — purchase destination |
| BTC | Bitcoin network — purchase destination |
| PAXG | Ethereum — **coming soon** |

Additional assets and networks can be added over time as routing and permissions support them.

## Coming soon: PAXG

**[PAXG](${PAXG_URL})** is tokenized gold — a digital representation of gold allocated in vaults, traded as an ERC-20 on Ethereum. CoinOperated will add PAXG as another asset users can accumulate alongside BTC and ETH, for investors who want **tokenized gold** exposure in the same self-custodial, automated savings model. PAXG is not available for new plans yet.

## Why we built CoinOperated

Buying crypto is still unnecessarily manual. Users should not have to log into an exchange on a calendar reminder, place the same trade repeatedly, or leave long-term holdings inside custodial accounts just to execute a simple habit.

The goal: make accumulating crypto as easy and automatic as saving money — while combining **automated investing** with **real self-custody**. Programmable wallets make that combination possible; CoinOperated is one consumer experience built on that stack.

## Get started

- [CoinOperated](${COINOPERATED_URL}) — create a wallet and start a recurring plan
- [How recurring BTC and ETH buys work](${COINOPERATED_HOW_IT_WORKS})
- [CoinOperated FAQ](${COINOPERATED_FAQ}) — including [recurring ACH deposits](${COINOPERATED_FAQ_RECURRING_ACH})
- [1Shot Wallet](${wallet}) — infrastructure behind the embedded wallet

**Automatically save. Own the assets yourself. Let the software handle execution.**

## Frequently asked questions

${BLOG_FAQ.map((item) => {
  if (item.question === BLOG_FAQ_DELEGATION_QUESTION) {
    return `### ${item.question}

You sign onchain permissions once when you create a plan. CoinOperated can then relay purchases within those signed limits while you are offline. For a consumer walkthrough, see [how recurring BTC and ETH buys work](${COINOPERATED_HOW_IT_WORKS}) on CoinOperated. For delegation and session-key patterns, read [session keys and delegations for embedded wallets](${sessionKeysPost}).`;
  }
  return `### ${item.question}\n\n${item.answer}`;
}).join("\n\n")}

---

**Disclosures:** Cryptocurrency can lose value. Recurring buys do not guarantee a profit. This post is not investment advice. Fiat onramp and bank transfer features are powered by Circle and are **subject to Circle eligibility** and applicable verification requirements.

Canonical: ${page}
`;
}
