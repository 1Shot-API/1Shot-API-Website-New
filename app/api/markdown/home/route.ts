import { absoluteUrl } from "../../../lib/site";

const HOME_TITLE = "1Shot API — Web3 Infrastructure for Wallets and Agents";
const HOME_DESCRIPTION =
  "Ship gas-abstracted transactions, smart-wallet infrastructure, and institutional-grade server wallets in a single shot.";

function buildHomepageMarkdown(): string {
  const docs = absoluteUrl("/docs");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const devPlatform = absoluteUrl("/solutions/devplatform");
  const passkeyWallet = absoluteUrl("/solutions/webauthn-prf-wallet");
  const okxCase = absoluteUrl("/blog/okx-wallet-gas-station");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const openrpc = absoluteUrl("/openrpc/openrpc.json");
  const openapi = absoluteUrl("/openapi/m2mGatewaySpec.yaml");
  const agentSkills = absoluteUrl("/.well-known/agent-skills/index.json");
  const llmsTxt = absoluteUrl("/llms.txt");
  const llmsFullTxt = absoluteUrl("/llms-full.txt");
  const sitemap = absoluteUrl("/sitemap.xml");
  const sitemapAi = absoluteUrl("/sitemap-ai.xml");

  return `---
title: ${HOME_TITLE}
description: ${HOME_DESCRIPTION}
---

# ${HOME_TITLE}

${HOME_DESCRIPTION}

## Smart Tools for Smart Money

Gas abstraction is table stakes. 1Shot provides the intent execution infrastructure to build onchain solutions that act, not apps that wait.

- [Get Started](https://app.1shotapi.com)
- [View Docs](${docs})

## Customer Spotlight — OKX Wallet Gas Station

OKX Wallet partnered with 1Shot API on their new EIP-7702 wallet standard to enable multi-chain gas abstraction, letting users pay for transactions in the most popular stablecoins. Powered by our [permissionless gas abstraction relayer](${gasRelayer}).

- 3M+ wallet users
- 12 supported chains
- 0 ETH needed for gas

[Read the full case study](${okxCase})

## Web3 Infrastructure is Complicated — We Provide the 1Shot Fix

Fragmentation, high latency, and poor abstraction layers prevent developers from getting their onchain products to market. 1Shot API consolidates everything you need into a single, high-performance execution layer — from our [permissionless gas abstraction relayer](${gasRelayer}) and [self-service developer platform](${devPlatform}) to [embedded passkey wallets](${passkeyWallet}).

- **Unified Development Experience** — Choose between pay-per-tx public relayers or create a team account and build your own custom relayer solution.
- **Institutional Security** — 1Shot API server wallets are powered by Google KMS.

## Engineered for Performance

The full-stack platform for building sovereign agents, smart wallets, neobanks, and unstoppable money flows.

- **Account Abstraction** — Native EIP-7702 and EIP-7710 support for gasless transactions and delegated transaction execution. Built-in permission context storage.
- **Smart Contract Skills** — Curated prompts allow agentic coding tools to build with smart contracts across a variety of blockchains while minimizing token usage and guessing solutions.
- **Built-in MEV Protection** — Transactions are automatically routed through the optimal MEV-protected RPC providers.
- **Relayer Key Management** — 1Shot API relayer keys are hosted in Google KMS and provide low-latency transaction relaying for your user and agent-facing applications.
- **Real-time Analytics** — Full historical visibility into your function calls, gas usage, and transaction status.

## Developer Experience Redefined

We spent 10,000 hours optimizing our Web3 tools so you can build your core product in 10 minutes. No boilerplate, no nonsense.

- First-class support for ERC-7702 and EIP-7710
- Unified transaction history and error visibility
- Multi-chain reads and writes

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

## Ready to 1Shot Web3?

Join thousands of developers building the future of autonomous finance.

- [Get Started for Free](https://app.1shotapi.com)
- [Talk to Sales](mailto:info@1shotapi.com)

## Discover

- [Documentation](${docs})
- [API Catalog (Linkset)](${apiCatalog})
- [Public Relayer (OpenRPC spec)](${openrpc})
- [Dev Platform (OpenAPI spec)](${openapi})
- [Agent Skills Index](${agentSkills})
- [llms.txt](${llmsTxt})
- [llms-full.txt](${llmsFullTxt})
- [Sitemap](${sitemap})
- [AI Sitemap](${sitemapAi})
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
  const markdown = buildHomepageMarkdown();
  return new Response(markdown, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}

export async function HEAD(): Promise<Response> {
  const markdown = buildHomepageMarkdown();
  return new Response(null, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}
