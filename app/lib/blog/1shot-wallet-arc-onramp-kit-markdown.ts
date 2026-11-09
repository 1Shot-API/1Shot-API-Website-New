import { absoluteUrl } from "../site";

export const ONE_SHOT_WALLET_ARC_ONRAMP_KIT_SLUG =
  "1shot-wallet-arc-onramp-kit";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "From Signup to Usable USDC: 1Shot Wallet Adds Arc Onramp Kit";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "Arc Onramp Kit + 1Shot Wallet: Signup to USDC";

export const SEO_DESCRIPTION =
  "1Shot Wallet integrates Arc Onramp Kit with Circle-powered USDC on-ramp on Arc and other networks—signup to funded USDC and gas-abstracted transactions without another wallet API key.";

export const SEO_CATEGORY = "Embedded wallet";

export const OG_IMAGE = "/images/preview/Arc-Launch.png";
export const OG_IMAGE_WIDTH = 1280;
export const OG_IMAGE_HEIGHT = 731;
export const OG_IMAGE_ALT =
  "From signup to usable USDC: 1Shot Wallet with Arc Onramp Kit";

export const SEO_KEYWORDS = [
  "Arc Onramp Kit",
  "embedded wallet",
  "fiat onramp",
  "USDC",
  "Arc",
  "CCTP",
  "gas abstraction",
  "self-custodial wallet",
  "enterprise wallet",
  "EIP-7710 delegations",
  "1Shot Wallet",
  "Circle AppKit",
  "stablecoin onboarding",
  "passkey wallet",
] as const;

const ONRAMPER_FAILURE_URL =
  "https://onramper.com/blog/sushi-and-onramper-empower-millions-to-buy-crypto-via-cards-bank-accounts-and-more";
const ARC_APP_KIT_URL = "https://docs.arc.io/app-kit/onramp";
const ARC_RAMP_URL = "https://docs.arc.io/integrate/on-off-ramps";
const CCTP_URL = "https://www.circle.com/cross-chain-transfer-protocol";

export function build1ShotWalletArcOnrampKitMarkdown(): string {
  const page = absoluteUrl(`/blog/${ONE_SHOT_WALLET_ARC_ONRAMP_KIT_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const walletQuickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const gasQuickstart = absoluteUrl("/docs/quickstarts/gas-sponsorship-eip7710");
  const usdcOnramp = absoluteUrl("/docs/embedded-wallet/usdc-onramp");
  const walletArchitecture = absoluteUrl("/docs/embedded-wallet/architecture");
  const usdcBridging = absoluteUrl("/docs/embedded-wallet/usdc-bridging");
  const stablecoinOnboarding = absoluteUrl("/blog/stablecoin-onboarding-conversion");
  const whoControls = absoluteUrl("/blog/who-actually-controls-an-embedded-wallet");
  const embeddedWallets = absoluteUrl("/blog/what-are-embedded-wallets");
  const sessionKeys = absoluteUrl("/blog/embedded-wallets-session-keys");
  const coinOperatedAnnouncement = absoluteUrl(
    "/blog/automated-crypto-savings",
  );
  const vsCoinbase = absoluteUrl("/blog/1shot-vs-coinbase-cdp");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION}"
canonical: ${page}
---

# ${SEO_HEADLINE}

## The onramping endgame

Creating a wallet is not the finish line. A wallet only becomes useful when it's funded and a user can complete a transaction.

[Onramper](${ONRAMPER_FAILURE_URL}) reported that up to 50% of fiat-to-crypto sessions fail even after identity verification. Each additional technical integration that requires a user decision creates friction that may cause the user to abandon the flow. See also [stablecoin onboarding conversion](${stablecoinOnboarding}) for where journeys break in practice.

[1Shot Wallet](${wallet}) integrates [Arc Onramp Kit](${ARC_APP_KIT_URL}) with a Circle-powered fiat-to-USDC on-ramp and [CCTP](${CCTP_URL}) to combine self-custody, funded USDC, and gas-abstracted execution in a single package. Enterprise teams can move users from signup to a useful onchain transaction without managing another API key or business subscription.

## Enterprise wallets require coordinated infrastructure

A production wallet journey spans several systems that are often purchased and operated separately:

- Fiat-to-USDC funding
- Wallet creation and signing
- Gas estimation and transaction execution
- Identity verification required by the payment processor or regulated product
- Permissions for applications, services, and AI agents

Every additional provider creates another integration to maintain, another commercial dependency to manage, and another handoff. The result may be a technically complete stack that still feels fragmented to the customer and is expensive to operate.

1Shot brings these components into one embedded experience so product teams can focus on the customer journey instead of stitching together wallet infrastructure.

## User control without a closed-wallet dependency

1Shot Wallet is [passkey-backed](${walletQuickstart}), and signing happens client-side inside an isolated signing layer. The host application receives standard wallet interfaces rather than the user's key material, so enterprises can embed the experience without turning a wallet vendor into the permanent gatekeeper for user access.

This non-custodial approach delivers an embedded, branded experience while users retain control of their accounts and onchain identity. For evaluation criteria, see [who actually controls an embedded wallet](${whoControls}) and [what are embedded wallets](${embeddedWallets}).

1Shot's Host → Branding → Signing architecture gives enterprises the convenience of an [embedded wallet](${embeddedWallets}) without making continued access to user assets dependent on a single infrastructure vendor.

## Fiat-to-USDC funding stays inside the product

Funding a wallet is the first (and arguably most difficult) step in successful user onboarding. Arc Onramp Kit gives 1Shot Wallet users a direct path from fiat into USDC without sending them to an exchange or asking them to manage a manual transfer. The funding flow stays inside the embedding application, where the user already understands the product and the reason for adding funds.

Onramp Kit handles the fiat purchase and required identity verification. 1Shot connects the resulting USDC to the wallet experience. Existing 1Shot Wallet users can use the same account across supported applications instead of repeating identity verification for each one.

Flow: Application → 1Shot on-ramp request → Arc Onramp Kit → payment processor and required verification → USDC transfer to user's 1Shot Wallet address → CCTP bridging (optional).

See the [1Shot docs](${usdcOnramp}) for integration details and supported networks.

### Integration at a glance

- **Arc Onramp Kit / Circle AppKit:** fiat purchase UI, payment processor, and required identity verification.
- **1Shot Wallet:** passkey-backed wallet, on-ramp session and destination address, Host \`onramp\` RPC, USDC delivery to the user's wallet; optional [CCTP bridging](${usdcBridging}) when cross-chain USDC is needed.

## Gas and chain complexity stay behind the interface

Funding a wallet is only useful if the customer can easily use it for its intended purpose. 1Shot's built-in [gas abstraction layer](${gasRelayer}) lets users pay transaction fees in supported stablecoins without having to acquire a native gas token. The application can present the transaction and its cost in terms the user already understands.

When a crosschain transfer is required, the infrastructure can manage that complexity behind the interface rather than turning it into a separate customer workflow. 1Shot lets products prompt the user to bridge funds when necessary via the CCTP bridge without the user having to understand confusing details about source and destination networks or speed settings. See [USDC bridging](${usdcBridging}).

## Built for applications and AI agents

1Shot also supports session keys through permission delegations. A user can authorize an application, service, or AI agent to act within defined boundaries. These boundaries can cover approved assets, counterparties, transaction amounts, frequency, and duration. This non-custodial approach allows the user to retain custody of the account.

For enterprises, these delegations enable automated payments and onchain operations within explicit limits. Read [session keys for embedded wallets](${sessionKeys}) and the [gas sponsorship quickstart](${gasQuickstart}).

## Economics that do not tax adoption

1Shot does not charge monthly active user or per-signature fees at the wallet layer. Teams can create and serve wallets without paying simply because more customers sign up or hold funds. Fees are tied to successful transaction execution rather than wallet creation.

This pricing model is especially important for enterprise products, where user growth may precede transaction volume. With 1Shot, teams can expand their user base without adding a new wallet-platform fee for every account.

## What enterprise teams can ship

- A branded, embedded wallet that remains under the user's control
- Fiat-to-USDC funding inside the product journey
- Transactions without a separate native-gas-token experience
- Scoped permissions for recurring workflows, applications, and AI agents
- A wallet architecture without per-user or per-signature pricing at the wallet layer

## Coin Operated shows the stack in action

[CoinOperated](https://coinoperated.finance) is a consumer app that automates recurring Bitcoin and Ethereum purchases. A user chooses how much to buy, selects Bitcoin, Ethereum, or both, and sets a schedule. The plan is funded with USDC, purchases are delivered to the user's personal wallet, and the user can change or pause the schedule at any time.

That simple experience depends on several pieces working together. Arc Onramp Kit gives the user a path from fiat to USDC on Arc. 1Shot provides the passkey-backed wallet, programmable permissions, gas abstraction, and execution that carry out the plan behind the interface.

CoinOperated shows what the 1Shot stack is designed to enable. Product teams can build around the financial action their customers want to complete, while the wallet, funding, permissions, and transaction mechanics stay out of the way. Read the [CoinOperated launch announcement](${coinOperatedAnnouncement}) or explore the app at [coinoperated.finance](https://coinoperated.finance).

## Start with the first successful transaction

The best wallet experience makes the underlying infrastructure disappear. Customers sign up, add funds, and complete an action without needing to understand the systems underneath.

Together, [1Shot Wallet](${wallet}), Arc Onramp Kit, and Circle's USDC infrastructure support a more complete embedded-wallet experience. 1Shot connects funding, permissions, and execution around the action the customer wants to complete.

- [1Shot Wallet product overview](${wallet})
- [1Shot Wallet implementation quickstart](${walletQuickstart})
- Enterprise integrations: info@1shotapi.com

## Sources and further reading

- [Onramper report on fiat-to-crypto swap failures](${ONRAMPER_FAILURE_URL})
- [Arc App Kits documentation](${ARC_APP_KIT_URL})
- [Arc ramp integration guide](${ARC_RAMP_URL})
- [1Shot Wallet product overview](${wallet})
- [1Shot Wallet implementation quickstart](${walletQuickstart})
- [Embedded Wallet: Built-in USDC Onramp](${usdcOnramp})
- [Embedded Wallet: Architecture](${walletArchitecture})
- [1Shot gas abstraction and delegated execution](${gasRelayer})
- [1Shot vs Coinbase CDP](${vsCoinbase})

Canonical: ${page}
`;
}
