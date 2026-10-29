import { absoluteUrl, SITE_TAGLINE } from "../site";

export const HOME_TITLE =
  "Embedded Stablecoin Wallet Infrastructure | 1Shot API";
export const HOME_DESCRIPTION =
  "Add self-custodial stablecoin accounts to your product with passkey onboarding, gas abstraction, and no MAU fees. See 1Shot Wallet or talk to our team.";

export const HOME_HERO_EYEBROW = SITE_TAGLINE;
export const HOME_HERO_HEADLINE_LINES = [
  "Embed stablecoins",
  "in your product.",
] as const;
export const HOME_HERO_HEADLINE = HOME_HERO_HEADLINE_LINES.join(" ");
export const HOME_HERO_SUBCOPY =
  "Give every user a self-custodial stablecoin account. Passkey onboarding, gas abstraction and zero-fee USDC onramping with card or bank transfer built in. No KYB, no API keys and no MAU fees.";

export const HOME_JOURNEY_EYEBROW = "How it works";
export const HOME_JOURNEY_HEADING_BEFORE = "From signup to ";
export const HOME_JOURNEY_HEADING_ACCENT = "usable stablecoins";
export const HOME_JOURNEY_HEADING = `${HOME_JOURNEY_HEADING_BEFORE}${HOME_JOURNEY_HEADING_ACCENT}`;
export const HOME_JOURNEY_INTRO =
  "One embedded experience instead of separate wallet, gas, and payment infrastructure.";

export const HOME_JOURNEY_STEPS = [
  {
    title: "Create",
    body: "Create a passkey-native wallet without a seed phrase.",
  },
  {
    title: "Fund",
    body: "Bring stablecoins into the account through your product's funding flow.",
  },
  {
    title: "Transact",
    body: "Let users send, spend, or interact onchain without managing native gas.",
  },
  {
    title: "Withdraw",
    body: "Move stablecoins to the user's next destination without leaving your product experience.",
  },
] as const;

export const HOME_ONRAMP_TITLE = "USDC on-ramping";
export const HOME_ONRAMP_BODY =
  "A funding path that brings USDC into the embedded account without sending users to a separate wallet or exchange.";
export const HOME_EVIDENCE_CIRCLE = "USDC on-ramp provided through Circle";
export const HOME_EVIDENCE_ARC = "Transactions settle on Arc";
export const HOME_EVIDENCE_KMS = "Relayer keys protected by Google Cloud KMS";

export const HOME_BENEFITS_EYEBROW = "Full-stack Features";
export const HOME_BENEFITS_HEADING = "Built for stablecoin payments";
export const HOME_BENEFITS = [
  {
    title: "Agents integrate on their own",
    body: "No KYB or API keys required, just give your agent our skill and let them do the rest.",
  },
  {
    title: "Wallet delegations",
    body: "Personal agents can transact for users without custody.",
  },
  {
    title: "Self-custodial by design",
    body: "Users own their keys instead of depending on a centralized account provider.",
  },
  {
    title: "Gas abstraction built in",
    body: "Sponsor transactions or let users pay network fees in stablecoins they already hold.",
  },
  {
    title: "No wallet tax",
    body: "No MAU tiers or signature fees as your user base grows.",
  },
  {
    title: "White-label experience",
    body: "Match the wallet to your product's name, colors, and customer experience.",
  },
] as const;

export const HOME_OKX_EYEBROW = "Proven in production";
export const HOME_OKX_SECTION_HEADING =
  "Production infrastructure, proven at wallet scale";
export const HOME_OKX_CARD_HEADLINE =
  "From EIP to 3M Users — How OKX Wallet Launched the Gas Station";
export const HOME_OKX_BODY =
  "OKX Wallet partnered with 1Shot API on their new EIP-7702 wallet standard to enable multi-chain gas abstraction, letting users pay for transactions in the most popular stablecoins.";
export const HOME_OKX_CASE_STUDY_CTA = "Read the full case study →";

export const HOME_PLATFORM_STATS = [
  { value: "3M+", label: "users in OKX Wallet's audience" },
  {
    value: "12",
    label: "networks supported for OKX Wallet's Gas Station",
  },
  {
    value: "3 stablecoins",
    label: "gas payment",
    detail: "USDC · USDT · USDG",
  },
  { value: "$0", label: "MAU fees for 1Shot Wallet" },
] as const;

export const HOME_USE_CASES_EYEBROW = "Multiple Verticals";
export const HOME_USE_CASES_HEADING_BEFORE = "One integrated solution for";
export const HOME_USE_CASES_HEADING_ACCENT = "products that move money";
export const HOME_USE_CASES_HEADING = `${HOME_USE_CASES_HEADING_BEFORE} ${HOME_USE_CASES_HEADING_ACCENT}.`;
export const HOME_USE_CASES = [
  {
    title: "Fintechs and neobanks",
    href: "/solutions/1shot-wallet",
    body: "Add a self-custodial stablecoin account to an existing financial experience.",
  },
  {
    title: "Payments and payouts",
    href: "/solutions/1shot-wallet",
    body: "Let users receive, hold, and move stablecoins with gas handled in the background.",
  },
  {
    title: "Marketplaces",
    href: "/solutions/1shot-wallet",
    body: "Give buyers and sellers an embedded balance and a simpler way to transact.",
  },
  {
    title: "Wallets and exchanges",
    href: "/solutions/gas-relayer",
    body: "Add stablecoin gas payment and scalable transaction execution to the wallet experience.",
  },
] as const;

export const HOME_TECH_EYEBROW = "Open infrastructure";
export const HOME_TECH_HEADING =
  "Open embedded wallet infrastructure, built for you";
export const HOME_TECH_INTRO =
  "Passkey-derived accounts, open wallet standards, and production transaction infrastructure give your team control without forcing users to think about keys, gas, or blockchain plumbing.";

export const HOME_ARCHITECTURE_TRUST_POINTS = [
  {
    title: "Keys stay on the user's device",
    body: "Passkey-derived signing runs in the isolated OWS Signing layer. Raw key material never reaches your Host app.",
  },
  {
    title: "1Shot cannot access user keys",
    body: "Your branding and host layers receive addresses and signatures only — never private keys or seed material.",
  },
  {
    title: "Gas abstraction at production scale",
    body: "Stablecoin gas payment and delegated execution through the permissionless relayer — proven in OKX Wallet's Gas Station.",
    href: "/solutions/gas-relayer",
  },
  {
    title: "No wallet tax or vendor lock-in",
    body: "No MAU tiers or per-signature metering on the wallet layer. Embed permissionlessly with open wallet standards.",
  },
] as const;

export const HOME_DEV_PATHS = [
  {
    title: "Evaluate 1Shot Wallet",
    href: "/solutions/1shot-wallet",
    body: "See how passkey-native, self-custodial accounts embed in your product.",
  },
  {
    title: "Explore gas abstraction",
    href: "/solutions/gas-relayer",
    body: "Learn how stablecoin gas payment and delegated execution scale in production.",
  },
  {
    title: "Start building",
    href: "/docs/quickstarts/1shot-wallet",
    body: "Follow the wallet quickstart and wire the playground into your stack.",
  },
] as const;

export const HOME_EMBEDDED_WALLET_ARTICLE_LINK =
  "Learn what an embedded wallet is";

export type HomeOwsProxyLine = {
  text: string;
  tone?: "comment" | "keyword" | "string" | "dim";
};

export const HOME_OWS_PROXY_LINES: HomeOwsProxyLine[] = [
  {
    text: 'import { OWSProxy } from "@1shotapi/ows-provider";',
    tone: "keyword",
  },
  { text: "" },
  {
    text: "// No dev accounts or API key, just use the wallet iframe",
    tone: "comment",
  },
  {
    text: 'const WALLET_URL = "https://wallet.1shotapi.com/";',
    tone: "string",
  },
  { text: "" },
  { text: "const container = document.getElementById(", tone: "dim" },
  { text: '  "wallet-container"', tone: "string" },
  { text: ")!;", tone: "dim" },
  { text: "const proxy = await OWSProxy.create(", tone: "keyword" },
  { text: "  container,", tone: "dim" },
  { text: "  WALLET_URL,", tone: "dim" },
  { text: ");", tone: "dim" },
  { text: "" },
  { text: "// Optional theming", tone: "comment" },
  { text: 'await proxy.rpc("configure", {', tone: "keyword" },
  { text: '  copy: { productName: "Acme Wallet" },', tone: "dim" },
  { text: '  theme: { primary: "#239aaa" },', tone: "dim" },
  { text: "});", tone: "dim" },
  { text: "" },
  { text: "proxy.showWallet();", tone: "keyword" },
  { text: "" },
  {
    text: "const accounts = await proxy.ethereum.request({",
    tone: "keyword",
  },
  { text: '  method: "eth_requestAccounts",', tone: "string" },
  { text: "});", tone: "dim" },
];

export const HOME_OWS_PROXY_CODE_SAMPLE = HOME_OWS_PROXY_LINES.map(
  (line) => line.text,
).join("\n");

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

export const HOME_CTA_HEADING = "Put a stablecoin wallet inside your product.";
export const HOME_CTA_SUBCOPY =
  "See the experience or talk to us about your integration.";

export const HOME_ROUTES = {
  playground: "/playground",
  quickstart: "/docs/quickstarts/1shot-wallet",
  contact: "mailto:info@1shotapi.com",
  telegram: "https://t.me/oneshotapi",
  okxCaseStudy: "/blog/okx-wallet-gas-station",
  embeddedWalletArticle: "/blog/what-are-embedded-wallets",
  wallet: "/solutions/1shot-wallet",
  gasRelayer: "/solutions/gas-relayer",
} as const;

const GAS_ABSTRACTION_TRUST_POINT_INDEX = 2;

function formatArchitectureTrustPoint(
  point: (typeof HOME_ARCHITECTURE_TRUST_POINTS)[number],
  index: number,
): string {
  const title =
    "href" in point
      ? `**[${point.title}](${absoluteUrl(point.href)})**`
      : `**${point.title}**`;
  const kmsNote =
    index === GAS_ABSTRACTION_TRUST_POINT_INDEX
      ? `\n  - ${HOME_EVIDENCE_KMS}`
      : "";
  return `- ${title} — ${point.body}${kmsNote}`;
}

export function buildHomepageMarkdown(): string {
  const docs = absoluteUrl("/docs");
  const gasRelayer = absoluteUrl(HOME_ROUTES.gasRelayer);
  const devPlatform = absoluteUrl("/solutions/devplatform");
  const passkeyWallet = absoluteUrl(HOME_ROUTES.wallet);
  const playground = absoluteUrl(HOME_ROUTES.playground);
  const quickstart = absoluteUrl(HOME_ROUTES.quickstart);
  const okxCase = absoluteUrl(HOME_ROUTES.okxCaseStudy);
  const embeddedWalletArticle = absoluteUrl(
    HOME_ROUTES.embeddedWalletArticle,
  );
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const openrpc = absoluteUrl("/openrpc/openrpc.json");
  const openapi = absoluteUrl("/openapi/m2mGatewaySpec.yaml");
  const agentSkills = absoluteUrl("/.well-known/agent-skills/index.json");
  const llmsTxt = absoluteUrl("/llms.txt");
  const llmsFullTxt = absoluteUrl("/llms-full.txt");
  const sitemap = absoluteUrl("/sitemap.xml");
  const sitemapAi = absoluteUrl("/sitemap-ai.xml");

  const journeySteps = HOME_JOURNEY_STEPS.map(
    (step) => `- **${step.title}** — ${step.body}`,
  ).join("\n");

  const benefits = HOME_BENEFITS.map(
    (b) => `- **${b.title}** — ${b.body}`,
  ).join("\n");

  const useCases = HOME_USE_CASES.map(
    (card) => `- **[${card.title}](${absoluteUrl(card.href)})** — ${card.body}`,
  ).join("\n");

  const devPathLinks = [
    ...HOME_DEV_PATHS.map(
      (path) => `- [${path.title}](${absoluteUrl(path.href)})`,
    ),
    `- [${HOME_EMBEDDED_WALLET_ARTICLE_LINK}](${embeddedWalletArticle})`,
  ].join("\n");

  const architecturePoints = HOME_ARCHITECTURE_TRUST_POINTS.map(
    formatArchitectureTrustPoint,
  ).join("\n");

  const stats = HOME_PLATFORM_STATS.map(
    (s) =>
      `- ${s.value} ${s.label}${"detail" in s ? ` — ${s.detail}` : ""}`,
  ).join("\n");

  // Agent-only appendix; not rendered on HTML homepage.
  return `---
title: ${HOME_TITLE}
description: ${HOME_DESCRIPTION}
---

# ${HOME_HERO_HEADLINE}

*${HOME_HERO_EYEBROW}*

${HOME_HERO_SUBCOPY}

[Circle Alliance Partner](https://partners.circle.com/partner/1shot-api)

- [Start Building](${playground})

*Contact*

- [Email us](${HOME_ROUTES.contact})
- [Talk on Telegram](${HOME_ROUTES.telegram})
- [Developers: Read the quickstart](${quickstart})

*${HOME_JOURNEY_EYEBROW}*

## ${HOME_JOURNEY_HEADING}

${HOME_JOURNEY_INTRO}

${journeySteps}

**${HOME_ONRAMP_TITLE}:** ${HOME_ONRAMP_BODY}

- ${HOME_EVIDENCE_CIRCLE}
- ${HOME_EVIDENCE_ARC}

## ${HOME_BENEFITS_HEADING}

*${HOME_BENEFITS_EYEBROW}*

${benefits}

## ${HOME_OKX_SECTION_HEADING}

*${HOME_OKX_EYEBROW}*

### ${HOME_OKX_CARD_HEADLINE}

${HOME_OKX_BODY}

Powered by our [permissionless gas abstraction relayer](${gasRelayer}). [${HOME_OKX_CASE_STUDY_CTA}](${okxCase})

${stats}

## ${HOME_USE_CASES_HEADING}

*${HOME_USE_CASES_EYEBROW}*

${useCases}

*${HOME_TECH_EYEBROW}*

## ${HOME_TECH_HEADING}

${HOME_TECH_INTRO}

${architecturePoints}

\`\`\`typescript
${HOME_OWS_PROXY_CODE_SAMPLE}
\`\`\`

${devPathLinks}

## ${HOME_CTA_HEADING}

${HOME_CTA_SUBCOPY}

- [Talk to Us](${HOME_ROUTES.contact})
- [See the Wallet](${playground})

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
