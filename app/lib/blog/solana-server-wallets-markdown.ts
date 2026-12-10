import { absoluteUrl } from "../site";

export const SOLANA_SERVER_WALLETS_SLUG = "solana-server-wallets";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "Solana Server Wallets Are Live on 1Shot API: Programs, Mints and Instructions Over REST";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "Solana Server Wallets: SPL Mints and Anchor Programs over REST";

export const SEO_DESCRIPTION =
  "Provision Solana mainnet and devnet server wallets, register SPL mints and Anchor programs, and send Solana transactions from 1Shot API REST endpoints.";

export const SEO_CATEGORY = "Server wallets";

export const OG_IMAGE = "/images/blog/solana-server-wallets.png";
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 576;
export const OG_IMAGE_ALT =
  "Solana Server Wallets: provision mainnet and devnet wallets, register SPL mints and Anchor programs, and send transactions from 1Shot API REST endpoints";

export const SEO_KEYWORDS = [
  "Solana server wallet",
  "Solana wallet API",
  "server wallets",
  "SPL token API",
  "Token-2022",
  "Anchor IDL",
  "Solana devnet",
  "programmable wallets",
  "1Shot API",
  "transaction webhooks",
] as const;

export const API_BASE = "https://api.1shotapi.com/v0";

export const PROVISION_SNIPPET = `# 1) Get a bearer token (expires after one hour)
TOKEN=$(curl -s -X POST ${API_BASE}/token \\
  -H "Content-Type: application/json" \\
  -d "{\\"grant_type\\":\\"client_credentials\\",\\"client_id\\":\\"$ONESHOT_CLIENT_ID\\",\\"client_secret\\":\\"$ONESHOT_CLIENT_SECRET\\"}" \\
  | jq -r .access_token)

# 2) Create a Solana devnet wallet (use -1 for mainnet)
curl -X POST ${API_BASE}/business/$BUSINESS_ID/wallets \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "chainId": -2,
    "name": "Rewards treasury",
    "description": "Pays out loyalty tokens"
  }'
# => { "id": "WALLET_ID", "accountAddress": "<base58 address>", "chainId": -2, ... }`;

export const CREATE_MINT_SNIPPET = `# Create a new Token-2022 mint. The wallet pays for it and becomes the mint authority.
curl -X POST ${API_BASE}/business/$BUSINESS_ID/solana/mints/create \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "chainId": -2,
    "walletId": "WALLET_ID",
    "name": "Acme Points",
    "decimals": 6,
    "tokenProgram": "Token2022",
    "callbackUrl": "https://example.com/1shot-webhook"
  }'
# => { "mint": { "id": "MINT_ID", "mintAddress": null, ... }, "transaction": { ... } }

# Or register a mint that already exists, such as devnet USDC
curl -X POST ${API_BASE}/business/$BUSINESS_ID/solana/mints \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "chainId": -2,
    "mintAddress": "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU",
    "walletId": "WALLET_ID",
    "name": "USDC (devnet)"
  }'`;

export const MINT_OPERATIONS_SNIPPET = `# Mint 5 tokens (6 decimals) to a user. Amounts are in base units.
curl -X POST ${API_BASE}/solana/mints/MINT_ID/mintTo \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "params": { "destinationOwner": "USER_ADDRESS", "amount": "5000000" },
    "memo": "Signup bonus"
  }'

# Transfer from the wallet. The recipient's token account is created if missing.
curl -X POST ${API_BASE}/solana/mints/MINT_ID/transfer \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{ "params": { "destinationOwner": "USER_ADDRESS", "amount": "1000000" } }'

# Read a balance
curl ${API_BASE}/solana/mints/MINT_ID/balance/USER_ADDRESS \\
  -H "Authorization: Bearer $TOKEN"`;

export const IDL_IMPORT_SNIPPET = `# Import a program from the Anchor IDL it published on chain.
# Pass "idl": { ... } instead to upload the IDL JSON yourself.
curl -X POST ${API_BASE}/business/$BUSINESS_ID/solana/programs/idl \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "chainId": -2,
    "walletId": "WALLET_ID",
    "programAddress": "PROGRAM_ADDRESS"
  }'
# => { "program": { "id": "PROGRAM_ID", ... },
#      "instructions": [ { "id": "INSTRUCTION_ID", "instructionName": "deposit", ... } ],
#      "warnings": [] }`;

export const EXECUTE_INSTRUCTION_SNIPPET = `# Dry run first: returns success, logs and compute units consumed
curl -X POST ${API_BASE}/solana/instructions/INSTRUCTION_ID/simulate \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{ "params": { "amount": "250000", "user": "USER_ADDRESS" } }'

# Then send it. The wallet signs and pays the fee.
curl -X POST ${API_BASE}/solana/instructions/INSTRUCTION_ID/execute \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "params": { "amount": "250000", "user": "USER_ADDRESS" },
    "memo": "order-1042"
  }'
# => { "id": "TRANSACTION_ID", "status": "Pending", ... }`;

export const READ_ACCOUNT_SNIPPET = `# Read a program account, decoded with the program's IDL
curl ${API_BASE}/solana/programs/PROGRAM_ID/accounts/ACCOUNT_ADDRESS \\
  -H "Authorization: Bearer $TOKEN"`;

export const SOURCES = {
  cdp: "https://www.coinbase.com/developer-platform/discover/launches/cdp-server-wallets-ga",
  circle: "https://developers.circle.com/wallets/supported-blockchains",
  thirdweb:
    "https://blog.thirdweb.com/changelog/introducing-solana-support-in-thirdweb-api/",
  keychain:
    "https://solana.com/developers/docs/tools/keychain/choosing-a-backend",
} as const;

export const COMPARISON_ROWS = [
  {
    label: "Mainnet and devnet wallets",
    oneshot: "Yes",
    cdp: "Yes",
    circle: "Yes",
    thirdweb: "Yes",
    signers: "Yes",
  },
  {
    label: "Send SOL and SPL tokens",
    oneshot: "Yes, and creates the recipient's token account if missing",
    cdp: "Yes",
    circle: "Yes, to recipients that already have a token account",
    thirdweb: "Yes",
    signers: "You build the transaction; they sign it",
  },
  {
    label: "Call any Solana program",
    oneshot: "Yes, by instruction name with JSON arguments",
    cdp: "With a transaction you build",
    circle:
      "Contract execution not supported; sign a transaction you build and broadcast it yourself",
    thirdweb: "With raw instruction data you encode",
    signers: "With a transaction you build",
  },
  {
    label: "Import a program from its Anchor IDL",
    oneshot: "Yes, from JSON or the IDL published on chain",
    cdp: "Not documented",
    circle: "Not documented",
    thirdweb: "Not documented",
    signers: "Not documented",
  },
  {
    label: "Create a mint, then mint, burn, freeze and thaw over REST",
    oneshot: "Yes, SPL Token and Token-2022",
    cdp: "Not documented",
    circle: "Not documented",
    thirdweb: "Not documented",
    signers: "Not documented",
  },
] as const;

export const BLOG_FAQ = [
  {
    question: "Which Solana networks are supported?",
    answer:
      "Solana mainnet (chainId -1) and Solana devnet (chainId -2). We don't support Solana testnet, which is mainly used by validators to test new releases. Solana has no EVM chain id, so 1Shot API uses negative ids. Every other field works the same as on EVM wallets.",
  },
  {
    question: "Does it support Token-2022?",
    answer:
      "Yes. You can register or create mints on either the original SPL Token program or Token-2022. When you register an existing mint, 1Shot reads its decimals and token program from the chain.",
  },
  {
    question: "Who pays the transaction fees?",
    answer:
      "The server wallet pays in SOL, including the rent for token accounts it creates, so fund it before sending. 1Shot sets the compute unit limit from a simulation and the priority fee from recent fees on the chain, unless you set them yourself. Low-balance emails work the same as on EVM wallets.",
  },
  {
    question: "Can I call my own program?",
    answer:
      "Yes. If it's an Anchor program (version 0.30 or later), import its IDL and 1Shot creates one instruction per IDL instruction. For other programs, register the program and define each instruction's accounts and arguments yourself, in the API or the dashboard.",
  },
  {
    question: "How do I know a transaction landed?",
    answer:
      "Each call returns a Transaction that starts as Pending. Poll GET /transactions/{transactionId}, or set a callbackUrl on the instruction or mint to get a signed webhook when it confirms or fails. Native SOL transfers don't send webhooks, so poll for those.",
  },
  {
    question: "Where are the keys kept?",
    answer:
      "Each Solana wallet's Ed25519 key is encrypted with its own Google Cloud KMS key and is decrypted only inside 1Shot's signing service. Your app never handles the private key.",
  },
] as const;

function comparisonTableMarkdown(): string {
  const header = `| | 1Shot API | Coinbase CDP | Circle | thirdweb | Turnkey / Privy |
| --- | --- | --- | --- | --- | --- |`;
  const rows = COMPARISON_ROWS.map(
    (row) =>
      `| ${row.label} | ${row.oneshot} | ${row.cdp} | ${row.circle} | ${row.thirdweb} | ${row.signers} |`,
  );
  return [header, ...rows].join("\n");
}

export function buildSolanaServerWalletsMarkdown(): string {
  const page = absoluteUrl(`/blog/${SOLANA_SERVER_WALLETS_SLUG}`);
  const serverWalletsDocs = absoluteUrl(
    "/docs/dev-platform/get-started/server-wallets",
  );
  const authDocs = absoluteUrl("/docs/dev-platform/get-started/authentication");
  const webhookDocs = absoluteUrl(
    "/docs/dev-platform/get-started/error-handling",
  );
  const apiReference = absoluteUrl("/docs/api-reference/dev-platform");
  const pricing = absoluteUrl("/pricing");
  const onePasskeyPost = absoluteUrl(
    "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet",
  );
  const usdcBridging = absoluteUrl("/docs/embedded-wallet/usdc-bridging");
  const feeSponsorshipPost = absoluteUrl("/blog/solana-fee-sponsorship");

  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION}"
canonical: ${page}
---

# ${SEO_HEADLINE}

You can now provision Solana server wallets on the 1Shot API Developer Platform, on Solana mainnet and devnet, the same way you create EVM wallets.

- Create a Solana wallet with the same wallets endpoint you use for EVM.
- Register SPL Token and Token-2022 mints, or create new ones, and mint, transfer, burn, freeze and thaw with one REST call each.
- Import any Anchor program from its IDL and call its instructions by name with JSON arguments.
- Simulate, estimate or encode before you send, and get the same signed webhooks you already use for EVM.

## Why server wallets on Solana

A server wallet is a wallet your backend controls through an API, without your code ever holding the private key. Teams use them for payouts, treasury automation, loyalty and reward tokens, in-game economies, and AI agents that need to act on chain.

Several platforms offer Solana server wallets today, including Coinbase CDP, Circle, thirdweb, Turnkey and Privy. Most of them give you a signer and a token transfer endpoint. To do anything else, you build and encode Solana transactions yourself. 1Shot API registers your mints and programs once, then gives you a REST endpoint for each operation and instruction, as it already does for EVM contract methods.

## Provision a Solana wallet

Create the wallet with \`chainId: -1\` for Solana mainnet or \`-2\` for Solana devnet. Solana has no EVM chain id, so 1Shot uses negative ids. The response has the wallet's base58 address.

We support Solana **devnet**, not Solana testnet. Devnet is the network Solana developers build and test apps on, with free SOL from the faucet. Testnet is mainly used by validators to test new Solana releases.

\`\`\`bash
${PROVISION_SNIPPET}
\`\`\`

Each wallet's Ed25519 key is encrypted with its own Google Cloud KMS key and is decrypted only inside 1Shot's signing service. The wallet pays its own fees in SOL, so fund it before sending. On devnet, use the Solana faucet. You can also create wallets from the dashboard. See [authentication](${authDocs}) for API keys and [server wallets](${serverWalletsDocs}) for funding and low-balance alerts.

To send SOL, call \`POST /wallets/{walletId}/transfer\` with a base58 \`destinationAccountAddress\` and \`transferAmount\` in lamports.

## Mints: register or create, then operate

Register any existing SPL Token or Token-2022 mint by address, and 1Shot reads its decimals and token program from the chain. Or create a new mint with your server wallet as the mint authority. The mint address fills in once the creation transaction confirms.

\`\`\`bash
${CREATE_MINT_SNIPPET}
\`\`\`

Every registered mint gets the same endpoints: \`transfer\`, \`mintTo\`, \`burn\`, \`createAta\`, \`freeze\` and \`thaw\`, plus \`info\` and \`balance/{owner}\` reads.

\`\`\`bash
${MINT_OPERATIONS_SNIPPET}
\`\`\`

Transfers create the recipient's associated token account when it doesn't exist yet, so you don't need a separate setup call.

## Programs and instructions: call any program by name

Instructions are the Solana equivalent of EVM contract methods. Import an Anchor program (version 0.30 or later) from its IDL, either uploaded as JSON or fetched from the IDL the program published on chain. 1Shot creates one instruction per IDL instruction and works out where each account comes from: PDAs, associated token accounts, fixed addresses and the fee payer. Anything the importer had to guess comes back in \`warnings\`, so review those instructions before sending.

\`\`\`bash
${IDL_IMPORT_SNIPPET}
\`\`\`

Call an instruction with its arguments and account parameters by name. Large integers are decimal strings and public keys are base58 strings.

\`\`\`bash
${EXECUTE_INSTRUCTION_SNIPPET}
\`\`\`

Before you send, \`/simulate\` runs the transaction against the chain and returns its logs, \`/estimate\` returns the cost in lamports (signature fee, priority fee and rent for any accounts it creates), and \`/encode\` shows how your \`params\` resolve into accounts and instruction data without signing anything. 1Shot sets the compute unit limit from a simulation and the priority fee from recent fees, unless you pass \`computeBudget\`.

You can also read program accounts decoded with the IDL:

\`\`\`bash
${READ_ACCOUNT_SNIPPET}
\`\`\`

Programs without an Anchor IDL work too: register the program and define each instruction's accounts and arguments yourself.

## Status tracking and webhooks

Every call returns a Transaction that starts as \`Pending\`, moves to \`Submitted\` with its signature, then ends as \`Completed\` or \`Failed\`. If a transaction's blockhash expires before it lands, 1Shot resubmits it and records the new signature. Poll \`GET /transactions/{transactionId}\`, or set a \`callbackUrl\` on the mint or instruction to receive the same signed \`TransactionExecutionSuccess\` and \`TransactionExecutionFailure\` webhooks you get on EVM. Native SOL transfers don't send webhooks, so poll for those. See [webhooks](${webhookDocs}).

## How this compares

Based on each provider's public documentation as of November 2026:

${comparisonTableMarkdown()}

Sources: [Coinbase CDP Server Wallets](${SOURCES.cdp}), [Circle supported blockchains](${SOURCES.circle}), [thirdweb Solana API](${SOURCES.thirdweb}), [Solana Keychain backends](${SOURCES.keychain}).

If you only need a signer and already build Solana transactions yourself, any of these works. If you want to register a mint or program once and then call it over REST, that's the part 1Shot handles for you.

## EVM and Solana on one platform

The same account, API keys, dashboard, transaction history and webhooks now cover EVM networks and Solana. For user-facing wallets, the 1Shot embedded wallet gives every user [EVM, Solana and Bitcoin addresses from one passkey](${onePasskeyPost}), and [moves USDC between Solana and EVM networks](${usdcBridging}) with Circle's CCTP. When users sign their own transactions, the public relayer can [pay their Solana fees in USDC](${feeSponsorshipPost}).

## Get started

1. Create a free account and an API key.
2. Create a devnet wallet with \`chainId: -2\` and fund it from the Solana faucet.
3. Register a mint or import a program, then call it.

Docs: [server wallets](${serverWalletsDocs}), [Dev Platform API reference](${apiReference}), [pricing](${pricing}).

Coding agents can do the integration for you:

\`\`\`bash
npx skills add 1Shot-API/skills/1shot-api
\`\`\`

## FAQ

${faqBlock}

Canonical: ${page}
`;
}
