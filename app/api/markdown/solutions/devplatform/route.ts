import { absoluteUrl } from "../../../../lib/site";

const TITLE = "1Shot API | Self-service Web3 Platform";
const DESCRIPTION =
  "Institutional-grade server wallets, prebuilt smart-contract skills, a unified transaction dashboard, and real-time webhooks — all in one developer platform.";

function buildMarkdown(): string {
  const docs = absoluteUrl("/docs/dev-platform/get-started/overview");
  const promptsLibrary = absoluteUrl("/1shotprompts");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const openapi = absoluteUrl("/openapi/m2mGatewaySpec.yaml");
  const x402Doc = absoluteUrl("/docs/dev-platform/get-started/x402-facilitator");
  const home = absoluteUrl("/");

  return `---
title: ${TITLE}
description: ${DESCRIPTION}
---

# ${TITLE}

${DESCRIPTION}

## One platform to ship production-grade Web3 — without the boilerplate

Server wallets, prebuilt contract skills, a unified transaction dashboard, and real-time webhooks. The full stack for teams building agents, neobanks, and money flows on EVM.

- [Launch the dashboard](https://app.1shotapi.com)
- [View documentation](${docs})

### Install the 1Shot API skill

\`\`\`bash
npx skills add 1Shot-API/skills/1shot-api
\`\`\`

### Plug the 1Shot MCP into your coding agent

\`\`\`json
{
  "mcpServers": {
    "1Shot API": {
      "url": "https://mcp.1shotapi.com/mcp",
      "transport": "streamableHttp",
      "auth": {
        "CLIENT_ID": "P5Jduw80vpVAINgW8lnNwgak9ALgfBIS",
        "scopes": ["openid", "profile", "email", "offline_access"]
      }
    }
  }
}
\`\`\`

## A complete backend for any Web3 product

Batteries-included infrastructure so your team can focus on product instead of plumbing.

- **Import verified contracts or bring your own** — Pull from the [1Shot Prompts](${promptsLibrary}) library of pre-verified smart contracts, or generate endpoints for any custom, unverified contract with or without an ABI.
- **Unlimited team members** — Invite your whole org at no extra cost. Role-based access, per-project permissions, and SSO-friendly auth out of the box.
- **Unified transaction history dashboard** — Every API-driven tx across every chain in one view: status, gas, counterparties, and calldata. Export full transaction history.
- **Webhook events for real-time status** — Subscribe to confirmations, failures, and mempool events. Signed payloads, automatic retries, and per-project delivery logs.
- **Most popular EVM chains supported** — Ethereum, Base, Arbitrum, Optimism, Polygon, BSC, Avalanche, Linea, and more — with consistent APIs across every network.
- **Private x402 Facilitator** — Facilitate [x402 payments](${x402Doc}) in any compatible token from relayer wallets you control with the fastest settlement times available.

## Server Wallets — Institutional-grade signing, managed for you

Programmatic signing wallets across every supported chain, with real-time balance tracking, role-scoped access, and keys secured in Google KMS. Provision a wallet in seconds — no HSM operator required.

- Per-project spending limits and approvers
- Balance & asset-distribution analytics out of the box
- Unlimited team members across your organization

## Unified Transaction History — Every API-driven tx, in one timeline

Drop into any environment and see throughput, success rate, and average gas at a glance. Drill into a single transaction for full metadata — block, gas limit, program interaction, and re-runnable calldata.

- Filter by status (success / pending / failed) or advanced rules
- Attach semantically searchable memo fields to transactions for auditing and debugging
- Signed webhook events for real-time confirmations and failures
- Export history for finance and compliance workflows

## Pricing

Start free and upgrade when you need more throughput. Every plan includes unlimited team members, every supported chain, and every core feature.

- **Free — $0/mo** — 100 reads & writes / month. For experimenting and small projects.
- **Basic — $25/mo** — 10,000 reads & writes / month. For small teams shipping to production.
- **Pro — $50/mo** (most popular) — 50,000 reads & writes / month. For larger projects with real volume.
- **Enterprise — Custom** — Unlimited volume & custom integrations. Dedicated infra, SLAs, and white-glove support.

[Sign up](https://app.1shotapi.com) · [Contact sales](mailto:sales@1shotapi.com)

## Get started in under a minute

Sign in, spin up a server wallet, import a contract skill, and start sending real transactions — no call with sales required.

- [Launch the dashboard](https://app.1shotapi.com)
- [Read the docs](${docs})

## Discover

- [Home](${home})
- [Dev Platform documentation](${docs})
- [Dev Platform OpenAPI spec](${openapi})
- [API Catalog (Linkset)](${apiCatalog})
- [1Shot Prompts library](${promptsLibrary})
`;
}

function createMarkdownHeaders(markdown: string): HeadersInit {
  return {
    "Content-Type": "text/markdown; charset=utf-8",
    "x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
    "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    Vary: "Accept",
  };
}

export async function GET(): Promise<Response> {
  const markdown = buildMarkdown();
  return new Response(markdown, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}

export async function HEAD(): Promise<Response> {
  const markdown = buildMarkdown();
  return new Response(null, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}
