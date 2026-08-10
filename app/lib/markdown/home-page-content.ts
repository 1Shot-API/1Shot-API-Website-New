import { absoluteUrl } from "../site";

export const HOME_TITLE = "1Shot API — Web3 Infrastructure for Wallets and Agents";
export const HOME_DESCRIPTION =
  "Ship embedded wallet experiences and gas abstraction with no API keys, no MAU fees and no per-user op metering.";

export const HOME_HERO_HEADLINE = "Embed Money, Not Middlemen";
export const HOME_HERO_SUBCOPY =
  "The enterprise stack for programmable assets - let your users hold and transact in crypto, stablecoins and RWAs without custodians, paymasters or platform rent.";

export const HOME_PLATFORM_STATS_HEADING = "Infinite Scale Without the Wallet Tax";
export const HOME_PLATFORM_STATS = [
  { value: "3M+", label: "wallet users" },
  { value: "180+", label: "countries supported" },
  { value: "12", label: "supported chains" },
  { value: "$0", label: "MAU fees charged" },
] as const;

export const HOME_OKX_SECTION_HEADING =
  "Enterprise-Grade Performance for Everyone";
export const HOME_OKX_TITLE =
  "From EIP to 3M Users — How OKX Wallet Launched the Gas Station";
export const HOME_OKX_BODY =
  "OKX Wallet partnered with 1Shot API on their new EIP-7702 wallet standard to enable multi-chain gas abstraction, letting users pay for transactions in the most popular stablecoins.";

export const HOME_PROBLEM_HEADING =
  "Web3 Infrastructure Doesn't Need to Be Complicated";
export const HOME_PROBLEM_SUBCOPY =
  "1Shot API consolidated everything you need into a single, high-performance execution layer.";

export const HOME_SOLUTION_CARDS = [
  {
    title: "Embedded Wallets",
    href: "/solutions/1shot-wallet",
    body: "Let your users seamlessly hold and use stablecoins in your product.",
  },
  {
    title: "Gas Abstraction",
    href: "/solutions/gas-relayer",
    body: "Remove the need for holding native gas tokens in your wallet, exchange, or agent.",
  },
  {
    title: "Dev Platform",
    href: "/solutions/devplatform",
    body: "Build custom, event-driven blockchain solutions with API-driven server keys.",
  },
] as const;

export const HOME_FEATURES_HEADING = "Engineered for Performance";
export const HOME_FEATURES_SUBCOPY =
  "The full-stack platform for building sovereign agents, smart wallets, neobanks, and unstoppable money flows.";

export const HOME_FEATURES = [
  {
    title: "Account Abstraction",
    body: "Native EIP-7702 and EIP-7710 support for gasless transactions and delegated transaction execution. Built-in permission context storage.",
  },
  {
    title: "Smart Contract Skills",
    body: "Curated prompts allow agentic coding tools to build with smart contracts across a variety of blockchains while minimizing token usage and guessing solutions.",
  },
  {
    title: "Built-in MEV Protection",
    body: "Transactions are automatically routed through the optimal MEV-protected RPC providers.",
  },
  {
    title: "Relayer Key Management",
    body: "1Shot API relayer keys are hosted in Google KMS and provide low-latency transaction relaying for your user and agent-facing applications.",
  },
  {
    title: "Real-time Analytics",
    body: "Full historical visibility into your function calls, gas usage, and transaction status.",
  },
] as const;

export const HOME_SDK_HEADING = "Developer Experience Redefined.";
export const HOME_SDK_SUBCOPY =
  "We spent 10,000 hours optimizing our Web3 tools so you can build your core product in 10 minutes. No boilerplate, no nonsense.";

export const HOME_SDK_CHECK_ITEMS = [
  "First-class support for ERC-7702 and EIP-7710",
  "Unified transaction history and error visibility",
  "Multi-chain reads and writes",
] as const;

export const ONESHOT_MCP_CONFIG_JSON = `{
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
}`;

export const HOME_CTA_HEADING = "Ready to 1Shot Web3?";
export const HOME_CTA_SUBCOPY =
  "Join thousands of developers building the future of autonomous finance.";

export function buildHomepageMarkdown(): string {
  const docs = absoluteUrl("/docs");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const devPlatform = absoluteUrl("/solutions/devplatform");
  const passkeyWallet = absoluteUrl("/solutions/1shot-wallet");
  const okxCase = absoluteUrl("/blog/okx-wallet-gas-station");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const openrpc = absoluteUrl("/openrpc/openrpc.json");
  const openapi = absoluteUrl("/openapi/m2mGatewaySpec.yaml");
  const agentSkills = absoluteUrl("/.well-known/agent-skills/index.json");
  const llmsTxt = absoluteUrl("/llms.txt");
  const llmsFullTxt = absoluteUrl("/llms-full.txt");
  const sitemap = absoluteUrl("/sitemap.xml");
  const sitemapAi = absoluteUrl("/sitemap-ai.xml");

  const solutionCards = HOME_SOLUTION_CARDS.map(
    (card) =>
      `- **[${card.title}](${absoluteUrl(card.href)})** — ${card.body}`,
  ).join("\n");

  const features = HOME_FEATURES.map(
    (f) => `- **${f.title}** — ${f.body}`,
  ).join("\n");

  const stats = HOME_PLATFORM_STATS.map(
    (s) => `- ${s.value} ${s.label}`,
  ).join("\n");

  return `---
title: ${HOME_TITLE}
description: ${HOME_DESCRIPTION}
---

# ${HOME_TITLE}

${HOME_DESCRIPTION}

## ${HOME_HERO_HEADLINE}

${HOME_HERO_SUBCOPY}

- [Get Started](https://app.1shotapi.com)
- [View Docs](${docs})

## ${HOME_PLATFORM_STATS_HEADING}

${stats}

## ${HOME_OKX_SECTION_HEADING}

### ${HOME_OKX_TITLE}

${HOME_OKX_BODY}

Powered by our [permissionless gas abstraction relayer](${gasRelayer}).

- 3M+ wallet users
- 12 supported chains
- 0 ETH needed for gas

[Read the full case study](${okxCase})

## ${HOME_PROBLEM_HEADING}

${HOME_PROBLEM_SUBCOPY}

${solutionCards}

## ${HOME_FEATURES_HEADING}

${HOME_FEATURES_SUBCOPY}

${features}

## ${HOME_SDK_HEADING}

${HOME_SDK_SUBCOPY}

${HOME_SDK_CHECK_ITEMS.map((item) => `- ${item}`).join("\n")}

### Plug the 1Shot MCP into your coding agent

\`\`\`json
${ONESHOT_MCP_CONFIG_JSON}
\`\`\`

## ${HOME_CTA_HEADING}

${HOME_CTA_SUBCOPY}

- [Get Started for Free](https://app.1shotapi.com)
- [Talk to Sales](mailto:info@1shotapi.com)

## Discover

- [Documentation](${docs})
- [API Catalog (Linkset)](${apiCatalog})
- [Public Relayer (OpenRPC spec)](${openrpc})
- [Dev Platform (OpenAPI spec)](${openapi})
- [1Shot Wallet](${passkeyWallet})
- [Gas Abstraction Relayer](${gasRelayer})
- [Developer Platform](${devPlatform})
- [Agent Skills Index](${agentSkills})
- [llms.txt](${llmsTxt})
- [llms-full.txt](${llmsFullTxt})
- [Sitemap](${sitemap})
- [AI Sitemap](${sitemapAi})
`;
}
