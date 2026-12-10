import { absoluteUrl } from "../../lib/site";

export const GAS_RELAYER_TITLE =
  "Permissionless Gas Sponsorship for Smart Accounts — No API Keys, No Paymasters | 1Shot API";
export const GAS_RELAYER_DESCRIPTION =
  "Sponsor smart-account transactions and Solana fees without native gas. Users pay in USDC. No API keys. Built on EIP-7702, EIP-7710, and EIP-7715.";

export const GAS_RELAYER_HERO_SUBCOPY =
  "No API keys, no sdk, no paymasters, and no business signup. Fully permissionless and 100% non-custodial. Agent ready out-of-the-box.";

export const GAS_RELAYER_PILLARS_HEADING =
  'The simplest path from "user has no ETH" to "transaction confirmed"';
export const GAS_RELAYER_PILLARS_SUBCOPY =
  "Permissionless gas abstraction and intent execution built around wallet standards that are already shipping — EIP-7702, EIP-7710, and EIP-7715 — with the operational rigor to run in production. The same endpoint also sponsors Solana: the user pays in USDC instead of SOL.";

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

export const GAS_RELAYER_SOLANA_HEADING =
  "Sponsor Solana fees in USDC. The user needs no SOL.";
export const GAS_RELAYER_SOLANA_BODY =
  "The same POST /relayers endpoint sponsors Solana. The relayer is the fee payer. The user signs the transaction and pays that fee with an SPL transfer inside it. There is no delegation and no permissionContext.";
export const GAS_RELAYER_SOLANA_BULLETS = [
  "solana:mainnet on relayer.1shotapi.com, and solana:devnet on relayer.1shotapi.dev. USDC only.",
  "Quote with relayer_estimateSolanaTransaction, then send with relayer_sendSolanaTransaction.",
  "Confirmed means the transaction landed. Rejected means it never landed and nothing was charged.",
] as const;
export const GAS_RELAYER_SOLANA_LINK = {
  label: "Solana sponsorship guide",
  href: "/docs/relayer/get-started/solana",
} as const;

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
  {
    name: "OKX Wallet",
    tag: "Gas Station case study",
    href: "/blog/okx-wallet-gas-station",
  },
  {
    name: "MetaMask",
    tag: "EIP-7710 smart accounts",
    href: "https://eips.ethereum.org/EIPS/eip-7710",
  },
] as const;

export const RELAYER_READING = [
  {
    label: "OKX Wallet Gas Station case study",
    href: "/blog/okx-wallet-gas-station",
  },
  {
    label: "Gas abstraction for stablecoin products",
    href: "/blog/gas-abstraction-stablecoin-products",
  },
  {
    label: "How eth_estimateGas quotes a relayer fee",
    href: "/blog/eth-estimategas-state-overrides",
  },
  {
    label: "Solana sponsorship",
    href: "/docs/relayer/get-started/solana",
  },
  {
    label: "Solana fee sponsorship announcement",
    href: "/blog/solana-fee-sponsorship",
  },
] as const;

export type RelayerFaqItem = {
  question: string;
  answer: string;
  answerLink?: {
    phrase: string;
    href: string;
  };
};

export const RELAYER_FAQ: RelayerFaqItem[] = [
  {
    question: "Is it really free of API keys?",
    answer:
      "Yes. The public relayer is a JSON-RPC endpoint at relayer.1shotapi.com/relayers. There is no API key, no SDK, and no vendor signup. The Developer Platform REST API is a separate product with its own account. Start with the gas sponsorship quickstart.",
    answerLink: {
      phrase: "gas sponsorship quickstart",
      href: "/docs/quickstarts/gas-sponsorship-eip7710",
    },
  },
  {
    question: "Which chains does the relayer support?",
    answer:
      "Production includes Arc, Ethereum, Base, Arbitrum, Optimism, Polygon, BSC, Linea, Sonic, Unichain, Monad, Celo, Robinhood, and Solana (solana:mainnet). Testnet calls go to relayer.1shotapi.dev for Base Sepolia, Sepolia, Arc Testnet, and Solana devnet (solana:devnet). Confirm the live set with relayer_getCapabilities. The supported networks page is the matrix of chains and payment tokens. Sponsored Solana is a separate flow from EIP-7710.",
    answerLink: {
      phrase: "supported networks",
      href: "/docs/relayer/get-started/overview",
    },
  },
  {
    question: "Does the relayer sponsor Solana?",
    answer:
      "Yes. The relayer is the fee payer, so the user needs no SOL. They sign the transaction and pay the fee with a USDC transfer inside it. There is no delegation. Start with the Solana sponsorship guide.",
    answerLink: {
      phrase: "Solana sponsorship guide",
      href: "/docs/relayer/get-started/solana",
    },
  },
  {
    question: "How is relayer pricing calculated?",
    answer:
      "When network gas is under $0.01, the fee is a flat $0.01 per confirmed transaction. When network gas is over $0.01, the fee is a 20% premium on that gas cost. For example, $0.004 of gas costs $0.01, and $0.10 of gas costs $0.12. There is no charge unless the transaction confirms. See the pricing page for the wallet, relayer, and developer platform.",
    answerLink: {
      phrase: "pricing page",
      href: "/pricing",
    },
  },
  {
    question: "How do agents use the relayer?",
    answer:
      "The user signs an EIP-7710 delegation that scopes what an agent may do. The agent does not hold the user's keys. It POSTs that permission context to relayer_send7710Transaction, or the multichain method, and the relayer executes it. Install the public relayer skill so a coding agent can wire the call.",
    answerLink: {
      phrase: "public relayer skill",
      href: "/.well-known/agent-skills/public-relayer/SKILL.md",
    },
  },
];

export const GAS_RELAYER_CTA_HEADING =
  "Give agents an intent, not your keys.";
export const GAS_RELAYER_CTA_SUBCOPY =
  "Point at relayer.1shotapi.com/relayers, provide a delegation, and start executing. For Solana, submit a user-signed transaction whose fee payer is the relayer.";

function markdownHref(href: string): string {
  return href.startsWith("/") ? absoluteUrl(href) : href;
}

export function buildGasRelayerMarkdown(): string {
  const quickstart = absoluteUrl("/docs/quickstarts/gas-sponsorship-eip7710");
  const solanaGuide = absoluteUrl(GAS_RELAYER_SOLANA_LINK.href);
  const overview = absoluteUrl("/docs/relayer/get-started/overview");
  const apiRef = absoluteUrl("/docs/api-reference/public-relayer");
  const openrpc = absoluteUrl("/openrpc/openrpc.json");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const home = absoluteUrl("/");

  const pillars = RELAYER_PILLARS.map(
    (p) => `- **${p.title}** — ${p.body}`,
  ).join("\n");

  const compat = GAS_RELAYER_COMPAT_WALLETS.map(
    (w) => `- **${w.name}** — [${w.tag}](${markdownHref(w.href)})`,
  ).join("\n");

  const reading = RELAYER_READING.map(
    (item) => `- [${item.label}](${markdownHref(item.href)})`,
  ).join("\n");

  const faq = RELAYER_FAQ.map((item) => {
    const answer = item.answerLink
      ? item.answer.replace(
          item.answerLink.phrase,
          `[${item.answerLink.phrase}](${markdownHref(item.answerLink.href)})`,
        )
      : item.answer;
    return `### ${item.question}\n\n${answer}`;
  }).join("\n\n");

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
- [${GAS_RELAYER_SOLANA_LINK.label}](${solanaGuide})
- [Public relayer overview](${overview})
- [API reference](${apiRef})

## ${GAS_RELAYER_PILLARS_HEADING}

${GAS_RELAYER_PILLARS_SUBCOPY}

${pillars}

## ${GAS_RELAYER_FLOW_HEADING}

${GAS_RELAYER_FLOW_BODY}

${GAS_RELAYER_FLOW_BULLETS.map((b) => `- ${b}`).join("\n")}

## ${GAS_RELAYER_SOLANA_HEADING}

${GAS_RELAYER_SOLANA_BODY}

${GAS_RELAYER_SOLANA_BULLETS.map((b) => `- ${b}`).join("\n")}

[${GAS_RELAYER_SOLANA_LINK.label}](${solanaGuide})

## ${GAS_RELAYER_STABLECOIN_HEADING}

${GAS_RELAYER_STABLECOIN_BODY}

${GAS_RELAYER_STABLECOIN_BULLETS.map((b) => `- ${b}`).join("\n")}

## ${GAS_RELAYER_PRICING_HEADING}

${GAS_RELAYER_PRICING_BODY}

- **Under $0.01 gas** — Flat $0.01 fee per transaction. Great for batching.
- **Over $0.01 gas** — 20% premium applied to the network gas cost.

[See pricing](${absoluteUrl("/pricing")}) for the wallet, relayer, and developer platform.

## ${GAS_RELAYER_COMPAT_HEADING}

${GAS_RELAYER_COMPAT_BODY}

${compat}

## Related reading

${reading}

## FAQ

${faq}

## ${GAS_RELAYER_CTA_HEADING}

${GAS_RELAYER_CTA_SUBCOPY}

- [Read the gas sponsorship quickstart](${quickstart})

## Discover

- [Home](${home})
- [Public relayer (OpenRPC spec)](${openrpc})
- [API reference](${apiRef})
- [API Catalog (Linkset)](${apiCatalog})
`;
}
