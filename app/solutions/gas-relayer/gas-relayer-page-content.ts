import { absoluteUrl } from "../../lib/site";

export const GAS_RELAYER_TITLE =
  "Permissionless Gas Sponsorship for Smart Accounts — No API Keys, No Paymasters | 1Shot API";
export const GAS_RELAYER_DESCRIPTION =
  "Sponsor smart-account transactions without users holding native gas — permissionless, non-custodial, and no API keys or SDK. Pay only when a transaction confirms; users can pay fees in stablecoins they already hold. Built on EIP-7702, EIP-7710, and EIP-7715.";

export const GAS_RELAYER_HERO_SUBCOPY =
  "No API keys, no sdk, no paymasters, and no business signup. Fully permissionless and 100% non-custodial. Agent ready out-of-the-box.";

export const GAS_RELAYER_PILLARS_HEADING =
  'The simplest path from "user has no ETH" to "transaction confirmed"';
export const GAS_RELAYER_PILLARS_SUBCOPY =
  "Permissionless gas abstraction and intent execution built around wallet standards that are already shipping — EIP-7702, EIP-7710, and EIP-7715 — with the operational rigor to run in production.";

export const RELAYER_PILLARS = [
  {
    id: "no-sdk",
    title: "No API keys, no SDK",
    body: "Just point your app at relayer.1shotapi.com/relayers. No sdks, no paymasters, and no vendor sign-up - just enterprise-grade gas abstraction.",
  },
  {
    id: "upgrade-transact",
    title: "Upgrade + transact in one action",
    body: "Upgrade any EOA into an EIP-7702 smart account and execute a gas-abstracted transaction in the same atomic call.",
  },
  {
    id: "sponsor",
    title: "Sponsor exactly what matters",
    body: "Perform 7702 upgrades, token transfers, or DeFi trades — sponsor your users or let them pay in stablecoins they already hold.",
  },
  {
    id: "non-custodial",
    title: "Non-custodial by design",
    body: "EIP-7710 delegations are sophistcated user intents bound by scope, amount, expiry and outcome conditions. Users stay in full control of their keys and assets; you only ever see what they explicitly delegate.",
  },
] as const;

export const GAS_RELAYER_FLOW_HEADING = "The account abstraction endgame.";
export const GAS_RELAYER_FLOW_BODY =
  "Save your team and your users money by upgrading to a smart account with EIP-7702. Your user grants an EIP-7710 permission scoped to your app from an EIP-7715 enabled wallet. Give the signed permission context to an agent and it can execute transactions on behalf of the user.";
export const GAS_RELAYER_FLOW_BULLETS = [
  "Save up to 50% on gas costs compared to EIP-4337",
  "No prefunding - pay only when a transaction is confirmed",
  "Callable from any agentic environment with a simple POST request",
] as const;

export const GAS_RELAYER_STABLECOIN_HEADING =
  "Let users pay for transactions in stablecoins they already have";
export const GAS_RELAYER_STABLECOIN_BODY =
  "Your users pick the token they want to pay with — USDC, USDT, USDG, etc. We bridge, swap, and settle the gas fee under the hood, even when the transaction is executing on a different network than the payment token sits on.";
export const GAS_RELAYER_STABLECOIN_BULLETS = [
  "Users never need native gas on the destination chain",
  "Transparent fee quote shown in the currency they're paying with",
  "Sub 200ms response time for fee quotes and transaction sumbission",
  "SLAs available for high-volume integrations",
] as const;

export const GAS_RELAYER_PRICING_HEADING =
  "Transparent relayer pricing with no surprises";
export const GAS_RELAYER_PRICING_BODY =
  "Many providers tax growth with MAU-based pricing, charging you for users even when they do not transact. 1Shot only charges when a transaction is confirmed: flat $0.01 gas fee for any transaction payload under $0.01, and a 20% gas premium when the gas fee is over $0.01. No other charges or hidden fees.";

export const GAS_RELAYER_COMPAT_HEADING =
  "Compatible with industry tested smart account wallets";
export const GAS_RELAYER_COMPAT_BODY =
  "Built on open standards. Contact us at info@1shotapi.com about adding your wallet standard to the relayer.";

export const GAS_RELAYER_COMPAT_WALLETS = [
  { name: "OKX Wallet", tag: "Smart account standard" },
  {
    name: "MetaMask",
    tag: "EIP-7710 smart accounts",
    href: "https://eips.ethereum.org/EIPS/eip-7710",
  },
] as const;

export function buildGasRelayerMarkdown(): string {
  const quickstart = absoluteUrl("/docs/quickstarts/gas-sponsorship-eip7710");
  const overview = absoluteUrl("/docs/relayer/get-started/overview");
  const firstCall = absoluteUrl("/docs/relayer/get-started/first-json-rpc-call");
  const permissions = absoluteUrl("/docs/relayer/get-started/permission-context");
  const errors = absoluteUrl("/docs/relayer/get-started/error-handling");
  const apiRef = absoluteUrl("/docs/api-reference/public-relayer");
  const openrpc = absoluteUrl("/openrpc/openrpc.json");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const home = absoluteUrl("/");

  const pillars = RELAYER_PILLARS.map(
    (p) => `- **${p.title}** — ${p.body}`,
  ).join("\n");

  const compat = GAS_RELAYER_COMPAT_WALLETS.map((w) =>
    w.href
      ? `- **${w.name}** — [${w.tag}](${w.href})`
      : `- **${w.name}** — ${w.tag}`,
  ).join("\n");

  return `---
title: ${GAS_RELAYER_TITLE}
description: ${GAS_RELAYER_DESCRIPTION}
---

# ${GAS_RELAYER_TITLE}

${GAS_RELAYER_DESCRIPTION}

## Permissionless gas abstraction for smart accounts — no SDK, no business signup

${GAS_RELAYER_HERO_SUBCOPY}

### Install the public relayer skill

\`\`\`bash
npx skills add 1Shot-API/skills/public-relayer
\`\`\`

- [View documentation](${quickstart})
- [Public relayer overview](${overview})
- [API reference](${apiRef})

## ${GAS_RELAYER_PILLARS_HEADING}

${GAS_RELAYER_PILLARS_SUBCOPY}

${pillars}

## ${GAS_RELAYER_FLOW_HEADING}

${GAS_RELAYER_FLOW_BODY}

${GAS_RELAYER_FLOW_BULLETS.map((b) => `- ${b}`).join("\n")}

## ${GAS_RELAYER_STABLECOIN_HEADING}

${GAS_RELAYER_STABLECOIN_BODY}

${GAS_RELAYER_STABLECOIN_BULLETS.map((b) => `- ${b}`).join("\n")}

## ${GAS_RELAYER_PRICING_HEADING}

${GAS_RELAYER_PRICING_BODY}

- **Under $0.01 gas** — Flat $0.01 fee per transaction. Great for batching.
- **Over $0.01 gas** — 20% premium applied to the network gas cost.

## ${GAS_RELAYER_COMPAT_HEADING}

${GAS_RELAYER_COMPAT_BODY}

${compat}

## Your users shouldn't need ETH to use your app

Point at \`relayer.1shotapi.com\`, grant a permission, and start sponsoring. No business contract required.

- [Read the gas sponsorship quickstart](${quickstart})
- [Public relayer overview](${overview})
- [First JSON-RPC call](${firstCall})
- [Permission context](${permissions})
- [Error handling](${errors})

## Discover

- [Home](${home})
- [Public relayer (OpenRPC spec)](${openrpc})
- [API reference](${apiRef})
- [API Catalog (Linkset)](${apiCatalog})
`;
}
