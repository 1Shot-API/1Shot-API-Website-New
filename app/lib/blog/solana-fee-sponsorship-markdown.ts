import { absoluteUrl } from "../site";

export const SOLANA_FEE_SPONSORSHIP_SLUG = "solana-fee-sponsorship";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "Sponsor Solana Transaction Fees in USDC, With No SOL and No API Keys";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG = "Solana Fee Sponsorship: Pay Solana Fees in USDC";

export const SEO_DESCRIPTION =
  "The 1Shot public relayer now pays Solana fees for your users. They pay in USDC inside the transaction they sign. No SOL, no API keys, no signup.";

export const SEO_CATEGORY = "Gas Abstraction";

export const OG_IMAGE = "/images/blog/Solana Gas Abstraction.png";
export const OG_IMAGE_WIDTH = 1280;
export const OG_IMAGE_HEIGHT = 720;
export const OG_IMAGE_ALT =
  "Solana Fee Sponsorship: run Solana transactions without SOL. The 1Shot relayer lets users pay fees in USDC.";

export const SEO_KEYWORDS = [
  "Solana fee payer",
  "Solana gas sponsorship",
  "pay Solana fees in USDC",
  "gasless Solana transactions",
  "Solana relayer",
  "SPL token fees",
  "@solana/kit",
  "1Shot relayer",
] as const;

export const SOLANA_GUIDE = "/docs/relayer/get-started/solana";
export const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
export const SOLANA_SERVER_WALLETS_POST = "/blog/solana-server-wallets";

export const SKILL_INSTALL_COMMAND =
  "npx skills add 1Shot-API/skills/public-relayer -g -a claude-code -y";

export const BLOG_FAQ = [
  {
    question: "Does my user need SOL?",
    answer:
      "No. The relayer is the fee payer, and the user pays the fee in USDC inside the transaction they sign.",
  },
  {
    question: "Do I need an API key or account?",
    answer:
      "No. The relayer is permissionless. Requests are rate-limited per IP.",
  },
  {
    question: "What happens if my transaction fails?",
    answer:
      "If it never lands (for example, because the blockhash expired), its status is Rejected and nothing is charged. If it lands and a program fails, its status is Reverted. The USDC transfer rolls back with the rest of the transaction.",
  },
  {
    question: "How long is a quote valid?",
    answer:
      "About 30 seconds. Estimate and send close together, and refresh the quote if it expires.",
  },
  {
    question: "Can the relayer modify my transaction?",
    answer:
      "No. The user's signature covers every instruction, including the fee payment. The relayer can only add its fee-payer signature.",
  },
] as const;

export function buildSolanaFeeSponsorshipMarkdown(): string {
  const page = absoluteUrl(`/blog/${SOLANA_FEE_SPONSORSHIP_SLUG}`);
  const guide = absoluteUrl(SOLANA_GUIDE);
  const relayerPage = absoluteUrl(GAS_RELAYER_PAGE);
  const serverWallets = absoluteUrl(SOLANA_SERVER_WALLETS_POST);
  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION.replace(/"/g, '\\"')}"
canonical: ${page}
---

# ${SEO_HEADLINE}

Every Solana transaction needs a fee payer, and that fee payer needs SOL. For a new user who just received USDC, that means one more token to buy before they can do anything. Every extra step costs users.

Starting today, **the 1Shot public relayer sponsors Solana transactions.** The relayer acts as the fee payer, so your users get gasless Solana transactions. They pay the fee in USDC with a token transfer inside the same transaction they sign, so they never need to hold SOL. There's no API key, no paymaster contract and no business signup.

## How it works

1. **Get a quote.** Call \`relayer_getFeeData\` with \`solana:mainnet\`. The response includes the relayer's fee payer address, the token account that receives the fee, the rate and a signed quote.
2. **Build the transaction.** Set the relayer as fee payer, add your instructions, and add one USDC transfer to the relayer's fee account.
3. **Estimate.** Estimation needs a signed transaction, so the user signs a draft with a placeholder fee. \`relayer_estimateSolanaTransaction\` simulates it and returns the exact USDC amount.
4. **Send.** Set the transfer to that amount and have the user sign the final transaction. Submit it with \`relayer_sendSolanaTransaction\`. The relayer adds its fee-payer signature and broadcasts it.
5. **Track it.** Poll \`relayer_getStatus\` or receive a signed webhook when the transaction reaches a final status.

It's the same \`POST /relayers\` JSON-RPC endpoint you already use for EVM. You only add two Solana methods.

## Why this matters

- **No SOL onboarding step.** Users who hold USDC can transact right away. You don't need to airdrop SOL to every new wallet or run your own fee-payer service.
- **The user still signs everything.** The relayer can't change the transaction. It only adds its own signature as fee payer. The payment and your instructions are exactly what the user approved.
- **You know what happened.** Confirmed means the transaction landed. Rejected means it never landed, so nothing was charged. Reverted means it landed but a program failed. The USDC payment rolls back with it, and the program error is in the status message.
- **Permissionless.** Point at \`relayer.1shotapi.com/relayers\` and start sending.

## How it differs from EVM sponsorship

On EVM chains, the relayer executes through an EIP-7710 delegation from the user's smart account. Solana doesn't need that: a transaction can name a separate fee payer, so there's no delegation, no \`permissionContext\` and no \`delegationSecret\`. The user signs a normal Solana transaction, and the relayer co-signs it as fee payer.

## What's supported

- **Mainnet:** \`solana:mainnet\` on \`relayer.1shotapi.com\`, with fees paid in USDC.
- **Devnet:** \`solana:devnet\` on \`relayer.1shotapi.dev\`, with devnet USDC, for testing.
- **Transactions:** legacy, v0 and v1 transactions that include a compute unit limit.
- **Webhooks:** one webhook when the transaction reaches a final status, signed with Ed25519. You can verify it against \`/.well-known/jwks.json\` on the relayer host for that network.

Call \`relayer_getCapabilities\` to confirm the live set of chains and tokens.

## Get started

The [Solana sponsorship guide](${guide}) walks through the full flow. It includes a runnable TypeScript example built on \`@solana/kit\` that targets devnet. If you work with a coding agent, install the skill:

\`\`\`bash
${SKILL_INSTALL_COMMAND}
\`\`\`

Learn more about the [1Shot gas relayer](${relayerPage}), or read about [Solana server wallets on 1Shot API](${serverWallets}) for backend-driven flows.

## FAQ

${faqBlock}
`;
}
