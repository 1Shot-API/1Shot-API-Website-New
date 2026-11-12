import { absoluteUrl } from "../lib/site";
import { DEVPLATFORM_PRICING_TIERS } from "../solutions/devplatform/devplatform-page-content";

export const PRICING_PATH = "/pricing";

export const PRICING_TITLE =
  "1Shot API Pricing — Free Wallet, $0.01 Relayer";

export const PRICING_DESCRIPTION =
  "Wallet is free — no MAU or signing fees. Relayer: $0.01 flat under $0.01 gas, or a 20% premium above that. Platform plans from $0.";

export const PRICING_HERO_HEADING = "1Shot Wallet is free.";

export const PRICING_HERO_SUBCOPY =
  "The most cost-effective embedded wallet on the market. No MAU fees, no signing fees, and no API key to integrate. The only embedded wallet that doesn't tax user growth.";

export const PRICING_WALLET_HEADING = "1Shot Wallet";
export const PRICING_WALLET_PRICE = "$0";
export const PRICING_WALLET_PRICE_NOTE =
  "No subscription. No per-user fees.";
export const PRICING_WALLET_BULLETS = [
  "No API keys",
  "No MAU tiers",
  "No per-signature fees",
  "No developer account required to scale",
] as const;
export const PRICING_WALLET_RELAYER_NOTE =
  "The 1Shot relayer is built into the wallet. Confirmed relayer transactions are priced in the next section — the wallet itself stays free.";

export const PRICING_RELAYER_HEADING = "Gas abstraction relayer";
export const PRICING_RELAYER_BODY =
  "Permissionless by design. No API keys or developer plans. Only pay when a transaction confirms.";
export const PRICING_RELAYER_BANDS = [
  {
    label: "Under $0.01 gas",
    price: "$0.01",
    detail: "You pay $0.01 total per confirmed transaction.",
  },
  {
    label: "Over $0.01 gas",
    price: "20%",
    detail: "You pay the network gas cost plus 20%.",
  },
] as const;
export const PRICING_RELAYER_EXAMPLE =
  "A transaction with $0.004 of gas costs $0.01. A transaction with $0.10 of gas costs $0.12.";

export const PRICING_PLATFORM_HEADING = "Developer platform";
export const PRICING_PLATFORM_SUBCOPY =
  "Start free and upgrade when you need more throughput. Every plan includes unlimited team members, every supported chain, and every core feature.";

export const PRICING_FAQ = [
  {
    question: "Is the 1Shot Wallet free?",
    answer:
      "Yes. The wallet is $0. There are no MAU fees, no per-signature fees, and no API key required to integrate. The relayer is built into the wallet; you pay relayer fees only when a transaction confirms.",
  },
  {
    question: "What does the relayer cost?",
    answer:
      "When network gas is under $0.01, the fee is a flat $0.01 per confirmed transaction. When network gas is over $0.01, the fee is a 20% premium on that gas cost. For example, $0.004 of gas costs $0.01, and $0.10 of gas costs $0.12. There is no charge unless the transaction confirms.",
  },
  {
    question: "What are the developer platform plans?",
    answer:
      "Free is $0/mo for 100 reads and writes. Basic is $25/mo for 10,000. Pro is $50/mo for 50,000. Enterprise is custom, with unlimited volume. Every plan includes unlimited team members, every supported chain, and every core feature.",
  },
] as const;

export const PRICING_CTA_BEFORE = "Start with a ";
export const PRICING_CTA_ACCENT = "free wallet.";
export const PRICING_CTA_SUBCOPY =
  "Embed the wallet with no API key, or open the developer platform and send a transaction on the free plan.";

export function buildPricingMarkdown(): string {
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const roundup = absoluteUrl("/blog/best-embedded-wallets");
  const relayer = absoluteUrl("/solutions/gas-relayer");
  const platform = absoluteUrl("/solutions/devplatform");
  const terms = absoluteUrl("/legal/public-infrastructure-terms");
  const developerTerms = absoluteUrl("/legal/developer-terms");

  const walletBullets = PRICING_WALLET_BULLETS.map((b) => `- ${b}`).join("\n");
  const bands = PRICING_RELAYER_BANDS.map(
    (b) => `- **${b.label} — ${b.price}** — ${b.detail}`,
  ).join("\n");
  const tiers = DEVPLATFORM_PRICING_TIERS.map((t) => {
    const priceLabel = t.priceSuffix ? `${t.price}${t.priceSuffix}` : t.price;
    const popular =
      "highlighted" in t && t.highlighted ? " (most popular)" : "";
    return `- **${t.name} — ${priceLabel}**${popular} — ${t.quota}. ${t.tagline}.`;
  }).join("\n");
  const faq = PRICING_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: ${PRICING_TITLE}
description: ${PRICING_DESCRIPTION}
---

# ${PRICING_TITLE}

${PRICING_DESCRIPTION}

## ${PRICING_HERO_HEADING}

${PRICING_HERO_SUBCOPY}

## ${PRICING_WALLET_HEADING} — ${PRICING_WALLET_PRICE}

${PRICING_WALLET_PRICE_NOTE}

${walletBullets}

${PRICING_WALLET_RELAYER_NOTE}

- [1Shot Wallet](${wallet})
- [Compare embedded wallet pricing](${roundup})

## ${PRICING_RELAYER_HEADING}

${PRICING_RELAYER_BODY}

${bands}

${PRICING_RELAYER_EXAMPLE}

Relayer use is subject to the [Public Infrastructure Terms](${terms}).

- [Gas abstraction relayer](${relayer})

## ${PRICING_PLATFORM_HEADING}

${PRICING_PLATFORM_SUBCOPY}

${tiers}

Plans and purchases are subject to the [Developer Terms](${developerTerms}).

- [Developer platform](${platform})
- [Start free](https://app.1shotapi.com)
- [Contact sales](mailto:info@1shotapi.com)

## FAQ

${faq}
`;
}
