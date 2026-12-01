import { ONESHOT_MCP_CONFIG_JSON } from "../../lib/markdown/home-page-content";
import { absoluteUrl } from "../../lib/site";

export const DEVPLATFORM_TITLE = "1Shot API | Self-service Web3 Platform";
export const DEVPLATFORM_DESCRIPTION =
  "Institutional-grade EVM and Solana server wallets, prebuilt smart-contract skills, a unified transaction dashboard, and real-time webhooks — all in one developer platform.";

export const DEVPLATFORM_HERO_HEADLINE =
  "One platform to ship production-grade Web3 — without the boilerplate.";
export const DEVPLATFORM_HERO_SUBCOPY =
  "Server wallets, prebuilt contract skills, a unified transaction dashboard, and real-time webhooks. The full stack for teams building agents, neobanks, and money flows on EVM and Solana.";

export const DEVPLATFORM_SOLANA_ANNOUNCEMENT = {
  label: "New: Solana server wallets",
  href: "/blog/solana-server-wallets",
} as const;

export const DEVPLATFORM_PILLARS_HEADING =
  "A complete backend for any Web3 product";
export const DEVPLATFORM_PILLARS_SUBCOPY =
  "Batteries-included infrastructure so your team can focus on product instead of plumbing.";

export const DEVPLATFORM_PILLARS = [
  {
    title: "Unlimited team members",
    body: "Invite your whole org at no extra cost. Role-based access, per-project permissions, and SSO-friendly auth out of the box.",
  },
  {
    title: "Unified transaction history dashboard",
    body: "Every API-driven tx across every chain in one view — status, gas, counterparties, and calldata. Export full transaction history.",
  },
  {
    title: "Webhook events for real-time status",
    body: "Subscribe to confirmations, failures, and mempool events. Signed payloads, automatic retries, and per-project delivery logs.",
  },
  {
    title: "EVM chains and Solana supported",
    body: "Ethereum, Base, Arbitrum, Optimism, Polygon, BSC, Avalanche, Linea, Arc and more, plus Solana mainnet and devnet — with consistent APIs across every network.",
  },
] as const;

export const DEVPLATFORM_WALLETS_HEADING =
  "Institutional-grade signing, managed for you";
export const DEVPLATFORM_WALLETS_BODY =
  "Programmatic signing wallets on EVM and Solana, with real-time balance tracking, role-scoped access, and keys secured in Google KMS. Provision a wallet in seconds — no HSM operator required.";
export const DEVPLATFORM_WALLETS_BULLETS = [
  "Per-project spending limits and approvers",
  "Balance & asset-distribution analytics out of the box",
  "Unlimited team members across your organization",
] as const;

export const DEVPLATFORM_TX_HEADING =
  "Every API-driven tx, in one timeline";
export const DEVPLATFORM_TX_BODY =
  "Drop into any environment and see throughput, success rate, and average gas at a glance. Drill into a single transaction for full metadata — block, gas limit, program interaction, and re-runnable calldata.";
export const DEVPLATFORM_TX_BULLETS = [
  "Filter by status (success / pending / failed) or advanced rules",
  "Attach semantically searchable memo fields to transactions for auditing and debugging",
  "Signed webhook events for real-time confirmations and failures",
  "Export history for finance and compliance workflows",
] as const;

export const DEVPLATFORM_PRICING_HEADING =
  "Simple, predictable pricing that scales with you";
export const DEVPLATFORM_PRICING_SUBCOPY =
  "Start free and upgrade when you need more throughput. Every plan includes unlimited team members, every supported chain, and every core feature.";

export const DEVPLATFORM_PRICING_TIERS = [
  {
    name: "Free",
    price: "$0",
    priceSuffix: "/mo",
    tagline: "For experimenting and small projects",
    quota: "100 reads & writes / month",
    cta: "Start free",
    href: "https://app.1shotapi.com",
    external: true,
  },
  {
    name: "Basic",
    price: "$25",
    priceSuffix: "/mo",
    tagline: "For small teams shipping to production",
    quota: "10,000 reads & writes / month",
    cta: "Choose Basic",
    href: "https://app.1shotapi.com",
    external: true,
  },
  {
    name: "Pro",
    price: "$50",
    priceSuffix: "/mo",
    tagline: "For larger projects with real volume",
    quota: "50,000 reads & writes / month",
    cta: "Choose Pro",
    href: "https://app.1shotapi.com",
    highlighted: true,
    external: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    tagline: "Dedicated infra, SLAs, and white-glove support",
    quota: "Unlimited volume & custom integrations",
    cta: "Contact sales",
    href: "mailto:info@1shotapi.com",
  },
] as const;

export const DEVPLATFORM_CTA_HEADING = "Get started in under a minute.";
export const DEVPLATFORM_CTA_SUBCOPY =
  "Sign in, spin up an EVM or Solana server wallet, import a contract skill or Anchor program, and start sending real transactions — no call with sales required.";

export function buildDevplatformMarkdown(): string {
  const docs = absoluteUrl("/docs/dev-platform/get-started/overview");
  const promptsLibrary = absoluteUrl("/1shotprompts");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const openapi = absoluteUrl("/openapi/m2mGatewaySpec.yaml");
  const x402Doc = absoluteUrl("/docs/dev-platform/get-started/x402-facilitator");
  const home = absoluteUrl("/");

  const pillars = DEVPLATFORM_PILLARS.map(
    (p) => `- **${p.title}** — ${p.body}`,
  ).join("\n");

  const pricing = DEVPLATFORM_PRICING_TIERS.map((t) => {
    const priceLabel = t.priceSuffix
      ? `${t.price}${t.priceSuffix}`
      : t.price;
    const popular = "highlighted" in t && t.highlighted ? " (most popular)" : "";
    return `- **${t.name} — ${priceLabel}**${popular} — ${t.quota}. ${t.tagline}.`;
  }).join("\n");

  return `---
title: ${DEVPLATFORM_TITLE}
description: ${DEVPLATFORM_DESCRIPTION}
---

# ${DEVPLATFORM_TITLE}

${DEVPLATFORM_DESCRIPTION}

## ${DEVPLATFORM_HERO_HEADLINE}

${DEVPLATFORM_HERO_SUBCOPY}

[${DEVPLATFORM_SOLANA_ANNOUNCEMENT.label}](${absoluteUrl(DEVPLATFORM_SOLANA_ANNOUNCEMENT.href)})

- [Launch the dashboard](https://app.1shotapi.com)
- [View documentation](${docs})

### Install the 1Shot API skill

\`\`\`bash
npx skills add 1Shot-API/skills/1shot-api
\`\`\`

### Plug the 1Shot MCP into your coding agent

\`\`\`json
${ONESHOT_MCP_CONFIG_JSON}
\`\`\`

## ${DEVPLATFORM_PILLARS_HEADING}

${DEVPLATFORM_PILLARS_SUBCOPY}

${pillars}

## Server Wallets — ${DEVPLATFORM_WALLETS_HEADING}

${DEVPLATFORM_WALLETS_BODY}

${DEVPLATFORM_WALLETS_BULLETS.map((b) => `- ${b}`).join("\n")}

## Unified Transaction History — ${DEVPLATFORM_TX_HEADING}

${DEVPLATFORM_TX_BODY}

${DEVPLATFORM_TX_BULLETS.map((b) => `- ${b}`).join("\n")}

## Pricing

${DEVPLATFORM_PRICING_SUBCOPY}

[See pricing](${absoluteUrl("/pricing")}) for the wallet, relayer, and developer platform.

${pricing}

[Sign up](https://app.1shotapi.com) · [Contact sales](mailto:info@1shotapi.com)

## ${DEVPLATFORM_CTA_HEADING}

${DEVPLATFORM_CTA_SUBCOPY}

- [Launch the dashboard](https://app.1shotapi.com)
- [Read the docs](${docs})

## Discover

- [Home](${home})
- [Dev Platform documentation](${docs})
- [Dev Platform OpenAPI spec](${openapi})
- [API Catalog (Linkset)](${apiCatalog})
- [1Shot Prompts library](${promptsLibrary})
- [x402 Facilitator documentation](${x402Doc})
`;
}
