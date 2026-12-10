import { relayerDocSocialPreview } from "./lib/relayer-doc-seo.ts";
import {
  cctpDocSocialPreview,
  walletDocSocialPreview,
  x402DocSocialPreview,
} from "./lib/wallet-doc-seo.ts";

export type DocSection = {
  heading: string;
  /** Heading level; `3` renders the section as a subsection of the preceding `h2`. Defaults to `2`. */
  level?: 2 | 3;
  paragraphs?: string[];
  bullets?: string[];
  /** Render `bullets` right after `paragraphs` instead of after code blocks, notes, and trail paragraphs. */
  bulletsBeforeCode?: boolean;
  /** Numbered list items (rendered as `<ol>`), after bullets when both exist. */
  orderedBullets?: string[];
  /** Images or GIFs after the heading (e.g. diagrams); shown before body text. */
  figures?: Array<{ src: string; alt: string; className?: string }>;
  /** Embedded videos shown before body text. */
  videoEmbeds?: Array<{
    src: string;
    title: string;
    className?: string;
  }>;
  /** Code samples shown after figures and before paragraphs (e.g. install command before prose). */
  leadingCodeBlocks?: Array<{
    label?: string;
    code: string;
    language?: "bash" | "typescript" | "javascript";
  }>;
  /** Code samples after paragraphs; use for longer examples below explanatory copy. */
  codeBlocks?: Array<{
    label?: string;
    code: string;
    language?: "bash" | "typescript" | "javascript";
  }>;
  /** Linked callouts (e.g. next-step docs); shown after paragraphs and bullets. */
  cards?: Array<{ title: string; description: string; href: string }>;
  /** Styled note callouts after `codeBlocks` (e.g. tips that refer to the sample above). */
  notes?: string[];
  /** Prose after `codeBlocks` (e.g. notes that refer to the sample above). */
  trailParagraphs?: string[];
};

export type DocDescriptionEmphasisLine = {
  label: string;
  text: string;
  href?: string;
};

export type DocSocialPreview = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type DocPage = {
  title: string;
  description: string;
  category: string;
  sections: DocSection[];
  /** When true, page is routable but excluded from sitemap and marked noindex. */
  draft?: boolean;
  /** Optional labeled lines under the hero description (e.g. environment endpoints). */
  descriptionEmphasisLines?: DocDescriptionEmphasisLine[];
  /** Optional logo or illustration shown above the category label on the doc page. */
  heroImage?: { src: string; alt: string; className?: string };
  /** Optional PNG Open Graph / Twitter preview (wallet docs use the 1Shot Wallet link preview). */
  socialPreview?: DocSocialPreview;
};

export type DocNavGroup = {
  title: string;
  links: Array<{ label: string; href: string }>;
};

export const DOC_NAV_GROUPS: DocNavGroup[] = [
  {
    title: "Docs",
    links: [{ label: "Home", href: "/docs" }],
  },
  {
    title: "Skills",
    links: [{ label: "Skills Overview", href: "/docs/skills" }],
  },
  {
    title: "Quickstarts",
    links: [
      { label: "1Shot Wallet", href: "/docs/quickstarts/1shot-wallet" },
      {
        label: "Gas Abstraction (EIP-7710)",
        href: "/docs/quickstarts/gas-sponsorship-eip7710",
      },
    ],
  },
  {
    title: "Embedded Wallet",
    links: [
      { label: "Architecture", href: "/docs/embedded-wallet/architecture" },
      {
        label: "USDC Onramp",
        href: "/docs/embedded-wallet/usdc-onramp",
      },
      {
        label: "USDC Bridging",
        href: "/docs/embedded-wallet/usdc-bridging",
      },
      { label: "Delegations", href: "/docs/embedded-wallet/delegations" },
      { label: "Customization", href: "/docs/embedded-wallet/customization" },
      { label: "Webhooks", href: "/docs/embedded-wallet/webhooks" },
      { label: "Analytics", href: "/docs/embedded-wallet/analytics" },
      {
        label: "Verifiable Credentials",
        href: "/docs/embedded-wallet/verifiable-credentials",
      },
      {
        label: "x402 Payments",
        href: "/docs/embedded-wallet/x402-payments",
      },
    ],
  },
  {
    title: "Public Relayer",
    links: [
      { label: "Supported Networks", href: "/docs/relayer/get-started/overview" },
      {
        label: "First Transaction",
        href: "/docs/relayer/get-started/first-json-rpc-call",
      },
      {
        label: "Solana Sponsorship",
        href: "/docs/relayer/get-started/solana",
      },
      {
        label: "Permission Context",
        href: "/docs/relayer/get-started/permission-context",
      },
      { label: "Webhooks", href: "/docs/relayer/get-started/webhooks" },
      { label: "Error Handling", href: "/docs/relayer/get-started/error-handling" },
      { label: "Clear Signing", href: "/docs/relayer/get-started/clear-signing" },
    ],
  },
  {
    title: "Dev Platform",
    links: [
      { label: "Get Started: Overview", href: "/docs/dev-platform/get-started/overview" },
      { label: "Server Wallets", href: "/docs/dev-platform/get-started/server-wallets" },
      { label: "Smart Contracts", href: "/docs/dev-platform/get-started/smart-contracts" },
      {
        label: "Authentication & Requests",
        href: "/docs/dev-platform/get-started/authentication",
      },
      { label: "Webhooks", href: "/docs/dev-platform/get-started/error-handling" },
    ],
  },
  {
    title: "API Reference",
    links: [
      { label: "Public Relayer Spec", href: "/docs/api-reference/public-relayer" },
      { label: "Dev Platform Spec", href: "/docs/api-reference/dev-platform" },
    ],
  },
  {
    title: "Tutorials",
    links: [
      { label: "Tutorials Overview", href: "/docs/tutorials" },
      {
        label: "Gas Abstraction Walkthrough",
        href: "/docs/tutorials/gas-abstraction-walkthrough",
      },
    ],
  },
];

export const DOC_PAGES: Record<string, DocPage> = {
  "/docs": {
    title: "1Shot Documentation",
    description:
      "Developer docs for 1Shot Wallet, the permissionless Public Relayer, and the Dev Platform — quickstarts, skills, API references, and tutorials.",
    category: "Documentation",
    sections: [
      {
        heading: "About these docs",
        paragraphs: [
          "This documentation is the primary reference for integrating the 1Shot embedded wallet, permissionless relayer and self-service developer platform. You can also find the installation commands for the official 1Shot skills for agent-driven development.",
          "Use the paths below to jump directly to your build goal, then follow quick links for deeper reference pages.",
        ],
      },
      {
        heading: "How these docs are organized",
        bullets: [
          "Skills: implementation-first guidance optimized for coding agents.",
          "Quickstarts: Short integration paths for 1Shot Wallet and Relayer.",
          "Public Relayer: permissionless JSON-RPC integration for gas sponsorship.",
          "Dev Platform: authenticated API onboarding and core product primitives.",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/overview": {
    title: "Dev Platform: Get Started",
    description:
      "Full-stack Web3 infrastructure for shipping reliable onchain agents, workflows, and products.",
    category: "Dev Platform",
    sections: [
      {
        heading: "What is the 1Shot API Developer Platform?",
        paragraphs: [
          "The 1Shot API Developer Platform is a full-stack Web3 infrastructure platform that helps teams bring reliable onchain agents, workflows, and products to market quickly.",
          "It includes server wallets backed by Google KMS, onchain reads, annotated transaction history, event webhooks, and MCP tooling. With the Developer Platform, you can build custom high-throughput relayer solutions, institutional account abstraction products, and more.",
          "There are no charges for adding team members, so you can invite collaborators to your project without upgrading your account.",
        ],
      },
      {
        heading: "Fastest way to get started",
        paragraphs: [
          "Start by creating a free account, then install the skills library and connect 1Shot API's MCP server to your preferred agentic development environment, such as Cursor or Replit.",
          "Your coding agent can then help set up server wallets and import the smart contract methods your project needs.",
        ],
      },
      {
        heading: "Recommended onboarding sequence",
        bullets: [
          "Server Wallets",
          "Smart Contracts",
          "Authentication & Requests",
          "Webhooks",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/server-wallets": {
    title: "Dev Platform: Server Wallets",
    description:
      "Ethereum-compatible server wallets managed by 1Shot API for REST-driven transaction execution.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "1Shot API wallets are Ethereum-compatible signing keys managed by 1Shot API to submit transactions on your behalf when you make a REST call to one of your configured contract methods.",
          "Each wallet can be linked to one or more smart contract methods, while each contract method has only one default wallet. You can override the default wallet when calling the endpoint from your API integration.",
          "To submit transactions from any 1Shot API-managed wallet, you must first deposit native gas tokens.",
          "1Shot API's server wallet infrastructure is built on [Google KMS](https://docs.cloud.google.com/kms/docs/key-management-service).",
          "When a wallet runs low on funds, 1Shot API automatically sends an email notification. Deposits also trigger a confirmation email when detected by the service. You can configure the low-balance threshold in the wallet details page.",
        ],
      },
      {
        heading: "Creating a Server Wallet",
        paragraphs: [
          "Navigate to [Wallets](https://app.1shotapi.com/wallets) in the 1Shot API dashboard.",
          "Click Create Wallet, then enter a wallet name, description, and target blockchain network.",
        ],
      },
      {
        heading: "Funding Your Server Wallet",
        paragraphs: [
          "Deposit native gas tokens into your wallet so it can pay for transactions signed by that key.",
          "Only fund the wallet with assets on the target blockchain the wallet is configured for.",
        ],
        bullets: [
          "Ethereum mainnet wallet -> fund with mainnet ETH.",
          "Polygon wallet -> fund with Polygon native gas token (POL).",
        ],
      },
      {
        heading: "Withdrawing Funds",
        paragraphs: [
          "You can withdraw funds at any time from a wallet detail page by clicking Withdraw.",
          "Enter the amount of native gas tokens to withdraw, click Send, and confirm the withdrawal details before submission.",
        ],
      },
      {
        heading: "Account Delegation",
        paragraphs: [
          "1Shot API supports EIP-7710 account delegation, which lets you delegate permissions from a self-custodied wallet to the 1Shot API service while keeping control of your private keys.",
          "Delegation is performed through MetaMask Delegation Toolkit. When signing a delegation, you can define time bounds and allowed contract methods, cryptographically constraining what 1Shot API can execute on your behalf.",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/smart-contracts": {
    title: "Dev Platform: Smart Contract Methods",
    description:
      "Deploy and interact with contracts using Dev Platform patterns and prompt-driven workflows.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Smart Contract Methods",
        paragraphs: [
          "Before you can configure endpoints to call contract methods, you need to provision and fund a [server wallet](https://app.1shotapi.com/wallets).",
          "Contract method endpoints are the core of the 1Shot API. They are REST endpoints you configure to read from and write to smart contracts onchain.",
          "Each contract method endpoint is linked to a single default wallet and can be configured to accept a specific set of input parameters.",
        ],
      },
      {
        heading: "Importing contract methods",
        paragraphs: [
          "There are three ways to import a smart contract method into your project:",
        ],
        bullets: [
          "Find and import it from the [1Shot Prompts](https://app.1shotapi.com/1shot-prompts) directory.",
          "Import a verified contract from the [My Smart Contracts](https://app.1shotapi.com/smart-contracts) page.",
          'Use the method builder from the "My Smart Contracts" page (best if you are interacting with an unverified contract).',
        ],
      },
      {
        heading: "Method builder inputs for unverified contracts",
        paragraphs: [
          "When importing an unverified contract, provide the following:",
        ],
        bullets: [
          "A target blockchain network (Ethereum mainnet, BNB Smart Chain, Avalanche, etc.).",
          "The contract address you want to interact with.",
          "The name of the method you want to call.",
          "The input parameters the method expects.",
          "Optional: a webhook URL to receive real-time status updates for transactions created by the endpoint.",
        ],
      },
      {
        heading: "Calling your contract method endpoint",
        paragraphs: [
          "After an endpoint is configured, trigger it by making a POST request to the 1Shot API with your API key and secret.",
          "Copy the endpoint's `CONTRACT_METHOD_ENDPOINT_ID` from the 1Shot API dashboard and include it in your request path.",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/authentication": {
    title: "Dev Platform: Authentication & Requests",
    description:
      "Create API credentials, generate bearer tokens with M2M auth, and execute contract methods securely.",
    category: "Dev Platform",
    sections: [
      {
        heading: "API Keys",
        paragraphs: [
          "Create API credentials from the [API Keys](https://app.1shotapi.com/api-keys) page in the 1Shot API console.",
          "Click Create New Key, name the key, and save both the API key and secret immediately. Credentials are active as soon as they are created.",
          "If a key is deleted, it is immediately and permanently deactivated.",
        ],
      },
      {
        heading: "Generating a Bearer Token",
        paragraphs: [
          "1Shot API uses [machine-to-machine (M2M)](https://auth0.com/blog/using-m2m-authorization/) authentication via the OAuth 2.0 client credentials flow.",
          "Request a bearer token from `https://api.1shotapi.com/v0/token` using your API key and secret.",
          "Tokens expire after one hour. Generate a new token when expired.",
          "You can inspect token fields in [JWT.io](https://jwt.io/).",
        ],
      },
      {
        heading: "Triggering a Transaction",
        paragraphs: [
          "Call `POST https://api.1shotapi.com/v0/methods/{CONTRACT_METHOD_ID}/execute` with `Authorization: Bearer YOUR_BEARER_TOKEN`.",
          "The JSON object under `params` must match the input schema configured on that contract method endpoint.",
        ],
      },
      {
        heading: "List Available Contract Methods",
        paragraphs: [
          "Fetch all configured transaction methods for your organization by business ID.",
        ],
      },
      {
        heading: "Client SDK",
        bullets: [
          "Use the official 1Shot API [TypeScript SDK](https://www.npmjs.com/package/@1shotapi/client-sdk) instead of raw HTTP when preferred.",
          "For agentic implementation, combine the SDK with the 1Shot API skill and MCP server.",
          "See the [OpenAPI specification](/docs/api-reference/dev-platform) for full endpoint coverage.",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/api-keys-environments": {
    title: "Dev Platform: API Keys & Environments",
    description:
      "Separate API credentials by environment, wire secrets safely, and rotate keys without downtime.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Why environment separation matters",
        paragraphs: [
          "Use distinct API keys per environment to avoid cross-environment impact and to preserve least privilege.",
          "Treat keys and bearer tokens as production secrets in every environment.",
        ],
      },
      {
        heading: "Recommended practices",
        bullets: [
          "Create unique key pairs for local, staging, and production.",
          "Use clear key names that encode service and environment.",
          "Store secrets in environment variables or managed secret stores, never in source control.",
          "Generate bearer tokens server-side and refresh on expiry.",
          "Rotate keys using overlap windows before deleting old keys.",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/first-request": {
    title: "Dev Platform: First Request",
    description: "Quick verification call to confirm credentials and connectivity.",
    draft: true,
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: ["Provide a first successful request that validates setup end-to-end."],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Minimal curl example",
          "Equivalent TypeScript example",
          "Expected success payload",
          "Troubleshooting on first failure",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/error-handling": {
    title: "Dev Platform: Webhooks",
    description:
      "Optional but recommended: receive a signed POST when transactions confirm on-chain, with replay protection and forward compatibility.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Webhooks are an optional configuration for your transaction endpoints but are highly recommended; they provide immediate feedback to your application once a transaction has been confirmed on the blockchain network.",
          "1Shot API follows webhook best practices discussed at [webhooks.fyi](https://webhooks.fyi/), including replay protection and forward compatibility.",
          "When you configure a webhook, 1Shot sends a POST request to the URL you provide with a JSON body like the example below.",
        ],
      },
      {
        heading: "Example payload",
        paragraphs: [
          "This sample shows a `TransactionExecutionSuccess` delivery, including decoded event `logs` and a full `transactionReceipt` object.",
        ],
      },
      {
        heading: "Webhook signatures",
        paragraphs: [
          "1Shot API signs the webhook payload using the Ed25519 signature scheme. A unique public-private keypair is generated for each callback URL assigned to a contract method. If two different contract methods use the same callback URL, they share the same signing keypair.",
          "As in the example above, the signature appears in the JSON body under the `signature` key. Verify it using the public key from the contract method’s details page—a base64-encoded Ed25519 public key.",
          "Our [client SDK](https://www.npmjs.com/package/@1shotapi/client-sdk) provides helper functions to verify webhook signatures.",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/x402-facilitator": {
    title: "Dev Platform: x402 Facilitator",
    description: "Integrate x402 payment facilitation via the Dev Platform.",
    draft: true,
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Explain where x402 facilitation fits in checkout/payment and agentic execution flows.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Setup and prerequisites",
          "Request/response walkthrough",
          "Security and settlement considerations",
          "Monitoring payment flow health",
        ],
      },
    ],
  },
  "/docs/relayer/get-started/overview": {
    title: "Public Relayer: Supported Networks",
    description:
      "View supported mainnet and testnet networks and accepted payment tokens for the 1Shot Public Relayer.",
    category: "Public Relayer",
    descriptionEmphasisLines: [
      {
        label: "Mainnet",
        text: "https://relayer.1shotapi.com/relayers",
        href: "https://relayer.1shotapi.com/relayers",
      },
      {
        label: "Testnet",
        text: "https://relayer.1shotapi.dev/relayers",
        href: "https://relayer.1shotapi.dev/relayers",
      },
    ],
    sections: [
      {
        heading: "How to use this table",
        paragraphs: [
          "Use this matrix to choose a chain and payment token pair before building your transaction bundle.",
          "Always confirm live support with `relayer_getCapabilities`, then choose a token and chain combination that matches your user flow.",
          "For development, use the **testnet relayer** (`relayer.1shotapi.dev`) with **Base Sepolia (84532)** (recommended — lower gas), **Ethereum Sepolia (11155111)**, or **Solana devnet** (`solana:devnet`). Production flows use `relayer.1shotapi.com` with mainnet chain ids, including **Solana** (`solana:mainnet`).",
          "The chain is selected via `relayer_getCapabilities` params — there is no network switch on the URL path. Using the wrong endpoint for your chain id causes silent failures or empty responses.",
        ],
        cards: [
          {
            title: "First JSON-RPC Call",
            description:
              "Runnable Base Sepolia example against the dev relayer with full TypeScript source.",
            href: "/docs/relayer/get-started/first-json-rpc-call",
          },
          {
            title: "Solana Sponsorship",
            description:
              "Sponsor a Solana transaction on devnet. The user pays the fee in USDC and needs no SOL.",
            href: "/docs/relayer/get-started/solana",
          },
          {
            title: "Gas Abstraction Quickstart",
            description: "End-to-end EIP-7710 flow with environment matrix and integration rules.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
          {
            title: "Clear Signing",
            description:
              "Public ERC-7730 descriptor lookups the embedded wallet uses before a user signs.",
            href: "/docs/relayer/get-started/clear-signing",
          },
        ],
      },
    ],
  },
  "/docs/relayer/get-started/first-json-rpc-call": {
    title: "Public Relayer: First JSON-RPC Call",
    description:
      "Verify connectivity and run an end-to-end gas-abstracted transaction on the testnet relayer.",
    category: "Public Relayer",
    descriptionEmphasisLines: [
      {
        label: "Testnet",
        text: "https://relayer.1shotapi.dev/relayers",
        href: "https://relayer.1shotapi.dev/relayers",
      },
    ],
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Confirm endpoint connectivity and JSON-RPC payload shape before building your own integration. The embedded TypeScript examples below default to the **dev relayer** and **Base Sepolia (84532)**.",
        ],
      },
      {
        heading: "Verify connectivity",
        paragraphs: [
          "Start with `relayer_getCapabilities` on the dev endpoint. Base Sepolia chain id is `84532`.",
        ],
        codeBlocks: [
          {
            label: "Capabilities check (Base Sepolia, dev relayer)",
            language: "bash",
            code: `curl -X POST "https://relayer.1shotapi.dev/relayers" \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"relayer_getCapabilities","params":["84532"]}' | jq`,
          },
        ],
      },
      {
        heading: "Common mistakes",
        bullets: [
          "Using `relayer.1shotapi.com` for Sepolia or Base Sepolia — testnet chains require `relayer.1shotapi.dev`.",
          "Using `relayer.1shotapi.dev` for mainnet chain ids — production chains require `relayer.1shotapi.com`.",
          "Including `delegationSecret` on estimate calls — omit it on estimate; include the same app-level secret on send only.",
          "Passing chain id in the URL path instead of in `relayer_getCapabilities` params.",
          "Mixing positional and object parameter shapes across methods — check the OpenRPC spec for each method.",
        ],
      },
      {
        heading: "Next steps",
        paragraphs: [
          "After a successful capabilities call, follow the Gas Abstraction quickstart for the full capabilities → fee → sign → send → track flow.",
        ],
        cards: [
          {
            title: "Gas Abstraction Quickstart",
            description: "Full EIP-7710 integration guide with critical rules and interactive widgets.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
          {
            title: "Solana Sponsorship",
            description:
              "Same JSON-RPC endpoint for a sponsored Solana transaction. No delegation.",
            href: "/docs/relayer/get-started/solana",
          },
        ],
      },
    ],
  },
  "/docs/relayer/get-started/solana": {
    title: "Public Relayer: Solana Sponsorship",
    description:
      "Sponsor a Solana transaction through the public relayer. The relayer pays the network fee and the user pays that fee in USDC inside the same transaction.",
    category: "Public Relayer",
    socialPreview: relayerDocSocialPreview("Public Relayer: Solana Sponsorship"),
    descriptionEmphasisLines: [
      {
        label: "Mainnet",
        text: "https://relayer.1shotapi.com/relayers",
        href: "https://relayer.1shotapi.com/relayers",
      },
      {
        label: "Devnet",
        text: "https://relayer.1shotapi.dev/relayers",
        href: "https://relayer.1shotapi.dev/relayers",
      },
    ],
    sections: [
      {
        heading: "What this is",
        paragraphs: [
          "The same `POST /relayers` endpoint sponsors Solana. The user signs a transaction whose **fee payer is the relayer** and pays the network fee with an SPL transfer in that transaction. The user needs no SOL.",
          "This is not the [EIP-7710 flow](/docs/quickstarts/gas-sponsorship-eip7710). There is no delegation, no `permissionContext`, and no `delegationSecret`.",
          "**Solana** (`solana:mainnet`, USDC) is on the production relayer. **Solana devnet** (`solana:devnet`, USDC) is on the dev relayer. `solana:testnet` is not supported.",
          "For an overview, read the [Solana fee sponsorship announcement](/blog/solana-fee-sponsorship).",
        ],
      },
      {
        heading: "Methods",
        paragraphs: [
          "Chain ids are strings: `solana:mainnet` on `https://relayer.1shotapi.com/relayers`, and `solana:devnet` on `https://relayer.1shotapi.dev/relayers`.",
        ],
        bullets: [
          "`relayer_getCapabilities([\"solana:devnet\"])` — `feePayer`, accepted tokens (`mint`, `symbol`, `decimals`, `tokenProgram`, `feeReceiverTokenAccount`), and `limits` (`maxComputeUnitLimit`, `maxComputeUnitPrice`, `maxPriorityFeeLamports`, `maxSignatures`). This is not the EVM `feeCollector` / `targetAddress` shape.",
          "`relayer_getFeeData` — a rough quote before a transaction exists. `token` in the request is the mint. The Solana result is a different object from the EVM one: `token.address` is the mint, plus `rate` (payment-token per SOL), `minFee` (a human decimal such as `\"0.01\"`, not token atoms), `expiry`, `feePayer`, `feeReceiverTokenAccount`, `lamportsPerSignature`, and `context`. There is no `gasPrice`, `feeCollector`, or `targetAddress`.",
          "`relayer_estimateSolanaTransaction` — policy check and platform simulation. Returns `success`, `feePayer`, `feeLamports`, `paymentTokenAddress`, `requiredPaymentAmount` (token atoms, safe for `BigInt`), `context`, and `error`. Nothing is stored.",
          "`relayer_sendSolanaTransaction` — the user-signed base64 wire transaction plus `context`. Optional `taskId`, `destinationUrl` (≤256), and `memo` (≤256). Returns a task id.",
          "`relayer_getStatus` — the same method as EVM. `chainId` is `solana:devnet`. On Submitted (110), `hash` is the base58 signature. On Confirmed (200), `receipt.transactionHash` is the signature and there is no top-level `hash`. `receipt.gasUsed` is the fee in lamports. `receipt.blockHash` and `receipt.blockNumber` are `null`.",
        ],
        codeBlocks: [
          {
            label: "Capabilities check (Solana devnet)",
            language: "bash",
            code: `curl -X POST "https://relayer.1shotapi.dev/relayers" \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"relayer_getCapabilities","params":["solana:devnet"]}' | jq`,
          },
        ],
      },
      {
        heading: "Order of operations",
        orderedBullets: [
          "Read `feePayer`, the payment token, `feeReceiverTokenAccount`, and `limits` from `relayer_getCapabilities`. Cache them for the session.",
          "Build a legacy, v0, or v1 message. Set the fee payer to `feePayer`. Set a compute-unit limit inside `limits` (and a compute-unit price for legacy and v0). Add your instructions and a top-level SPL `Transfer` or `TransferChecked` to `feeReceiverTokenAccount` with a placeholder amount such as `1`.",
          "Call `relayer_estimateSolanaTransaction` with the unsigned or user-signed transaction. If `success` is false, read `error` and fix the transaction. An expired blockhash means fetch a new one.",
          "Rebuild the transfer with `amount = requiredPaymentAmount`. Keep the same blockhash or fetch a fresh one.",
          "Sign as the user only. Leave the fee payer's signature slot empty. Every other required signer must sign.",
          "Call `relayer_sendSolanaTransaction` with `context` from the estimate. The quote lasts about 30 seconds. On devnet a blockhash lasts about 36 seconds, and the relayer stops trying to submit after 20 seconds.",
          "Track with `relayer_getStatus` every 2 seconds, or set `destinationUrl`. A task often goes from Pending straight to Confirmed between polls.",
        ],
      },
      {
        heading: "Transaction rules",
        paragraphs: [
          "Estimate and send both reject a transaction that breaks these rules. Shape problems return `-32602`.",
        ],
        bullets: [
          "The fee payer must be the relayer's `feePayer`, and no instruction may reference that account.",
          "A compute-unit limit is required, and the limit, price, and signature count must stay inside `limits`.",
          "The payment is a top-level `Transfer` or `TransferChecked` to that token's `feeReceiverTokenAccount`. The payment accounts must be static. Loading them from an address lookup table is rejected.",
          "The wire transaction is base64, at most 1232 bytes (4096 for a v1 message). Over that size is `4207`.",
          "A sanctioned account is `4215`.",
          "A failed platform simulation is `success: false` with `error` on the estimate result. It is not JSON-RPC error `4211`.",
          "On send, every signature except the fee payer's must be present (`4201`). The payment must be at least `requiredPaymentAmount` at the `context` rate (`4200`). The quote must be unexpired and for this chain (`4204`, `4217`).",
        ],
      },
      {
        heading: "Status",
        bullets: [
          "**100** Pending — accepted, not yet broadcast.",
          "**110** Submitted — broadcast. `hash` is the base58 signature. Polling often skips this state.",
          "**200** Confirmed — landed and succeeded. `receipt.transactionHash` is the signature and there is no top-level `hash`. `receipt.gasUsed` is the fee in lamports. `receipt.blockHash` and `receipt.blockNumber` are `null`.",
          "**400** Rejected — the relayer accepted the task and the transaction never landed (expired blockhash, refused before landing, or never submitted in time). No fee or payment was charged. Shape and policy failures are JSON-RPC errors and do not create a task. Build, sign, and send a new transaction.",
          "**500** Reverted — landed and failed on chain. The payment rolled back with the transaction. `message` holds the program error. `data` is `0x0`.",
          "With `destinationUrl`, the relayer sends one signed webhook at a terminal state. Confirmed is `type` 0. Rejected and Reverted are both `type` 1 — split them on `data.status`. There is no Submitted webhook for Solana. See [Public Relayer: Webhooks](/docs/relayer/get-started/webhooks).",
        ],
      },
      {
        heading: "TypeScript example",
        paragraphs: [
          "The example below uses `@solana/kit` against the dev relayer and `solana:devnet`. Copy it into a project that has `@solana/kit`, `@solana-program/compute-budget`, and `@solana-program/token` installed. Replace the comment with your program instructions.",
        ],
      },
      {
        heading: "Related docs",
        cards: [
          {
            title: "Supported Networks",
            description: "Mainnet and testnet matrix, including Solana and Solana devnet.",
            href: "/docs/relayer/get-started/overview",
          },
          {
            title: "Webhooks",
            description: "Ed25519 verification, and how Solana terminal events differ from EVM.",
            href: "/docs/relayer/get-started/webhooks",
          },
          {
            title: "Error Handling",
            description: "Solana JSON-RPC codes, including -32602, 4207, and 4215.",
            href: "/docs/relayer/get-started/error-handling",
          },
          {
            title: "public-relayer skill",
            description: "Agent skill with the Solana rules, units, and a runnable kit example.",
            href: "/.well-known/agent-skills/public-relayer/SKILL.md",
          },
        ],
      },
    ],
  },
  "/docs/relayer/get-started/permission-context": {
    title: "Public Relayer: Permission Context",
    description:
      "Format signed EIP-7710 delegations as JSON for the relayer permissionContext field — use toRelayerJson(), not encodeDelegations().",
    category: "Public Relayer",
    sections: [
      {
        heading: "What permissionContext is",
        paragraphs: [
          "Each entry in `transactions[].permissionContext` is a signed delegation object in the relayer's JSON format. The relayer uses this to redeem your user's permission on-chain.",
          "This is the most common first-integration mistake: the relayer expects **structured JSON delegation objects**, not ABI-encoded hex from `encodeDelegations()`.",
        ],
      },
      {
        heading: "Use toRelayerJson(), not encodeDelegations()",
        bullets: [
          "`encodeDelegations()` produces ABI hex for on-chain redemption contracts — do **not** pass this to the relayer.",
          "Use a `toRelayerJson()` helper that converts `bigint` values to `0x`-prefixed hex and `Uint8Array` values with `bytesToHex`.",
          "See `/examples/relayer-first-json-rpc-call.ts` for a working implementation.",
        ],
      },
      {
        heading: "Required delegation fields",
        bullets: [
          "`delegate` — must equal `targetAddress` from `relayer_getCapabilities` for the chain. Mismatch causes silent redemption failure.",
          "`delegator` — the smart account address (typically the user's EIP-7702 upgraded EOA).",
          "`authority` — parent delegation hash, or `0x000…000` for a root delegation.",
          "`caveats` — scope enforcers (amount limits, function selectors, expiry).",
          "`salt` — fresh random 32-byte hex per delegation (never reuse).",
          "`signature` — hex signature from `smartAccount.signDelegation()`.",
        ],
      },
      {
        heading: "Minimal permissionContext shape",
        codeBlocks: [
          {
            label: "Single delegation in send payload",
            language: "javascript",
            code: `"permissionContext": [{
  "delegate": "<targetAddress from relayer_getCapabilities>",
  "delegator": "<smart account address>",
  "authority": "0x0000000000000000000000000000000000000000000000000000000000000000",
  "caveats": [],
  "salt": "<fresh 32-byte hex>",
  "signature": "<hex>"
}]`,
          },
        ],
        trailParagraphs: [
          "When creating the delegation with `@metamask/smart-accounts-kit`, set `to: targetAddress` in `createDelegation()`. The leaf `delegate` field in the signed output must match that address.",
        ],
      },
      {
        heading: "Protect reusable delegations with delegationSecret",
        paragraphs: [
          "Delegations are designed to be reusable on-chain. After a transaction is mined, the signed delegation remains visible in chain data. Without protection, a third party could copy that delegation and submit a new relayer request that spends the same permission maliciously — especially when caveats are broad.",
          "Pass an optional top-level `delegationSecret` on `relayer_send7710Transaction` and `relayer_send7710TransactionMultichain` send params (omit on estimate). It is **not** part of the delegation signature and never appears on-chain.",
        ],
        bullets: [
          "Pick one app-level secret (10–1024 characters), unrelated to delegation fields. Reuse the same value for every submission from your integration — not one secret per delegation.",
          "On the first send with a given delegation + secret, the relayer stores both hashes. Later sends with the same delegation succeed only when the secret matches.",
          "If the delegation is already bound and the secret does not match, the relayer rejects the request (`4216` Delegation Secret Mismatch).",
          "If you omit `delegationSecret`, unbound delegations are accepted; delegations already bound to a secret are rejected until you supply the matching secret.",
          "Tightly scoped delegations (narrow caveats, short expiry) reduce replay risk, but `delegationSecret` is still recommended for open or long-lived permissions.",
        ],
        codeBlocks: [
          {
            label: "Send param (same secret on every submission)",
            language: "javascript",
            code: `"delegationSecret": "ChooseYourOwnSecretValueAndReuseItButDon'tRevealIt"`,
          },
        ],
      },
      {
        heading: "Related docs",
        cards: [
          {
            title: "Gas Abstraction Quickstart",
            description: "Full send bundle with fee-first executions and permission context.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
        ],
      },
    ],
  },
  "/docs/relayer/get-started/webhooks": {
    title: "Public Relayer: Webhooks",
    description:
      "Receive signed status webhooks from the 1Shot Public Relayer. Set destinationUrl on send, verify Ed25519 signatures, and handle lifecycle events.",
    category: "Public Relayer",
    socialPreview: relayerDocSocialPreview("Public Relayer: Webhooks"),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "When you set `destinationUrl` on a relayer send, the [1Shot Public Relayer](https://1shotapi.com/docs/relayer/get-started/overview) POSTs Ed25519-signed JSON to your backend on each task status change. Prefer webhooks over polling `relayer_getStatus` in production — they scale better and deliver near real-time updates without a client-side loop.",
          "Delivery is **at-least-once**. De-duplicate at the application level on `(data.id, type)` and treat handlers as idempotent.",
          "This is **not** [Dev Platform webhooks](/docs/dev-platform/get-started/error-handling) — the permissionless relayer uses numeric `type` values, a different payload envelope, and shared JWKS signing keys. Do not use Dev Platform webhook samples or `@1shotapi/client-sdk` verification helpers for the public relayer.",
        ],
      },
      {
        heading: "Set destinationUrl",
        paragraphs: [
          "Pass an HTTPS URL (≤256 characters) as the top-level `destinationUrl` field on `relayer_send7710Transaction` or `relayer_send7710TransactionMultichain`. The relayer stores it with the task and POSTs signed events to that URL as status changes.",
          "`destinationUrl` is ignored on estimate (`relayer_estimate7710Transaction` and multichain variant). An invalid URL (for example a trailing-slash mismatch) **rejects the entire send bundle** — validate format before submit.",
          "If you embed the [1Shot Wallet](/docs/quickstarts/1shot-wallet) instead of calling the relayer directly, set `destinationUrl` once via host RPC `configure` — see [Embedded Wallet: Webhooks](/docs/embedded-wallet/webhooks) for that path.",
        ],
        codeBlocks: [
          {
            label: "Send with webhook callback",
            language: "javascript",
            code: `await rpc("relayer_send7710Transaction", {
  chainId: "8453",
  context: estimate.context,
  destinationUrl: "https://my-app.example.com/relayer-webhook",
  memo: "order-abc123",
  delegationSecret: "ChooseYourOwnSecretValueAndReuseItButDon'tRevealIt",
  transactions: [/* permissionContext + executions */],
});`,
          },
        ],
      },
      {
        heading: "Optional memo",
        paragraphs: [
          "Pass `memo` (≤256 characters) on send to correlate webhook events with your application state. When set, **`data.memo`** is echoed on every webhook for that task. When omitted at send, the field is absent (never `null`).",
        ],
      },
      {
        heading: "Multichain sends",
        bullets: [
          "Each entry in `relayer_send7710TransactionMultichain` may have its own `destinationUrl` and `memo`.",
          "The relayer returns task IDs in the same order as the array; each task gets an independent webhook stream.",
        ],
      },
      {
        heading: "When webhooks fire",
        paragraphs: [
          "On EVM tasks, the relayer POSTs on **Submitted**, **Confirmed**, and **Reverted** status changes. Pending (100) and Rejected (400) are visible via `relayer_getStatus` but do **not** have outbound webhook `type` values — do not rely on webhooks for those states. Sponsored Solana tasks differ; see [Solana webhooks](/docs/relayer/get-started/webhooks#solana-webhooks).",
        ],
        bullets: [
          "**Submitted** — webhook `type: 4`, `data.status` `110`; `data.hash` is the on-chain transaction hash.",
          "**Confirmed** — webhook `type: 0`, `data.status` `200`; `data.receipt` is populated.",
          "**Reverted** — webhook `type: 1`, `data.status` `500`; `data.data` holds revert data.",
        ],
      },
      {
        heading: "Payload envelope",
        paragraphs: [
          "Each POST body is an Ed25519-signed envelope. The `data` field matches the [`relayer_getStatus`](/docs/relayer/get-started/error-handling) response for that task at the time of the event.",
        ],
        codeBlocks: [
          {
            label: "OutboundWebhook shape",
            language: "typescript",
            code: `type OutboundWebhook = {
  apiVersion: 0;
  type: 0 | 1 | 4;           // 4=Submitted (EVM), 0=Confirmed, 1=Reverted on EVM; on Solana, Rejected or Reverted (split on data.status)
  data: GetStatusResponse;   // same shape as relayer_getStatus
  timestamp: number;         // unix seconds
  keyId: string;             // matches kid in /.well-known/jwks.json
  signature: string;         // base64 Ed25519; verify over body without signature
};`,
          },
        ],
      },
      {
        heading: "Example payloads",
        codeBlocks: [
          {
            label: "Submitted (type 4)",
            language: "javascript",
            code: `{
  "apiVersion": 0,
  "type": 4,
  "data": {
    "id": "0x1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f8091",
    "chainId": "8453",
    "createdAt": 1710000000,
    "status": 110,
    "hash": "0xabc123def4567890123456789012345678901234567890123456789012345678",
    "memo": "order-abc123"
  },
  "timestamp": 1710000060,
  "keyId": "relayer-key-2024-01",
  "signature": "<base64-ed25519-signature>"
}`,
          },
          {
            label: "Confirmed (type 0)",
            language: "javascript",
            code: `{
  "apiVersion": 0,
  "type": 0,
  "data": {
    "id": "0x1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f8091",
    "chainId": "8453",
    "createdAt": 1710000000,
    "status": 200,
    "receipt": {
      "transactionHash": "0xabc123def4567890123456789012345678901234567890123456789012345678",
      "gasUsed": "0x5208"
    },
    "memo": "order-abc123"
  },
  "timestamp": 1710000120,
  "keyId": "relayer-key-2024-01",
  "signature": "<base64-ed25519-signature>"
}`,
          },
          {
            label: "Reverted (type 1)",
            language: "javascript",
            code: `{
  "apiVersion": 0,
  "type": 1,
  "data": {
    "id": "0x1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f8091",
    "chainId": "8453",
    "createdAt": 1710000000,
    "status": 500,
    "data": "0x08c379a0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000000000000000000000000000000000000000000000",
    "memo": "order-abc123"
  },
  "timestamp": 1710000120,
  "keyId": "relayer-key-2024-01",
  "signature": "<base64-ed25519-signature>"
}`,
          },
        ],
      },
      {
        heading: "Delivery semantics",
        bullets: [
          "**Method:** POST with `Content-Type: application/json`.",
          "**Respond quickly:** return `2xx` within ~30 seconds and queue heavy processing asynchronously. Non-2xx responses are treated as delivery failures and retried with backoff.",
          "**Idempotency:** de-duplicate on `(data.id, type)` — the same event may arrive more than once.",
        ],
      },
      {
        heading: "Verify signatures",
        paragraphs: [
          "The permissionless relayer signs webhook events with Ed25519. Fetch JWKS from [mainnet](https://relayer.1shotapi.com/.well-known/jwks.json) or [testnet](https://relayer.1shotapi.dev/.well-known/jwks.json). Pick the endpoint by `data.chainId` — testnet chains (Sepolia `11155111`, Base Sepolia `84532`, Arc Testnet `5042002`, Solana devnet `solana:devnet`) use the dev JWKS; mainnet chains use production JWKS.",
          "Cache JWKS with a short TTL (for example 10 minutes) and refetch on a `kid` miss to handle key rotation.",
        ],
        orderedBullets: [
          "Fetch and cache `/.well-known/jwks.json`. Keys use `{ kty: \"OKP\", crv: \"Ed25519\", kid, x }` where `x` is a base64url public key.",
          "On receive, look up the public key where `kid === body.keyId`.",
          "Remove the `signature` field from the body.",
          "Serialize the remainder with **stable, sorted-key JSON** (for example `safe-stable-stringify`). Plain `JSON.stringify` will fail verification.",
          "Decode the public key (`x`, base64url → 32 bytes) and `signature` (base64 → 64 bytes).",
          "Verify Ed25519 over the UTF-8 bytes of the canonical JSON.",
          "Return `401` or `403` if verification fails.",
          "Return `200` quickly on success.",
        ],
        codeBlocks: [
          {
            label: "Node.js verification (safe-stable-stringify)",
            language: "javascript",
            code: `import * as ed from "@noble/ed25519";
import Crypto from "node:crypto";
import stringify from "safe-stable-stringify";

ed.hashes.sha512 = (m) =>
  new Uint8Array(Crypto.createHash("sha512").update(Buffer.from(m)).digest());

async function verifyRelayerWebhook(body, jwksUrl) {
  const { signature, keyId, ...rest } = body;
  if (!signature || !keyId) return false;

  const jwks = await fetch(jwksUrl).then((r) => r.json());
  const jwk = jwks.keys.find((k) => k.kid === keyId);
  if (!jwk) return false;

  const pub = base64urlToBytes(jwk.x);
  const message = new TextEncoder().encode(stringify(rest));
  const sig = Buffer.from(signature, "base64");
  return ed.verify(sig, message, pub);
}`,
          },
        ],
      },
      {
        heading: "Status codes and success boundary",
        paragraphs: [
          "These webhook mappings are for EVM tasks. Sponsored Solana uses one terminal webhook and reports Rejected on `type` 1; see [Solana webhooks](/docs/relayer/get-started/webhooks#solana-webhooks).",
        ],
        bullets: [
          "**100** Pending — task accepted, not yet on chain (poll only; no webhook).",
          "**110** Submitted — transaction broadcast (`type: 4` webhook).",
          "**200** Confirmed — on-chain success (`type: 0` webhook); use `data.receipt.transactionHash` (top-level `data.hash` is often empty on confirmed events).",
          "**400** Rejected — relayer rejected the bundle (poll only; no webhook).",
          "**500** Reverted — transaction reverted on chain (`type: 1` webhook).",
          "Treat **Confirmed (200 / webhook `type: 0`)** as the public boundary for success or paid fulfillment logic.",
        ],
      },
      {
        heading: "Solana webhooks",
        paragraphs: [
          "Sponsored Solana tasks use the same envelope and the same Ed25519 verification. The relayer sends **one** webhook when the task reaches a terminal state. There is no Submitted (`type` 4) webhook for Solana.",
          "`data.chainId` is `solana:devnet` for devnet tasks. Verify those events with the [dev JWKS](https://relayer.1shotapi.dev/.well-known/jwks.json).",
        ],
        bullets: [
          "**Confirmed** — webhook `type: 0`, `data.status` `200`. `data.receipt.transactionHash` is the base58 signature. `data.receipt.gasUsed` is the fee in lamports. `data.receipt.blockHash` and `data.receipt.blockNumber` are `null`.",
          "**Rejected** — webhook `type: 1`, `data.status` `400`. The transaction never landed and no fee was charged. `data.message` says why.",
          "**Reverted** — webhook `type: 1`, `data.status` `500`. The transaction landed and failed; the payment rolled back. `data.message` holds the program error. `data.data` is `0x0`.",
          "Rejected and Reverted both use `type` 1. Split them on `data.status`, not on `type`.",
        ],
      },
      {
        heading: "Test locally",
        paragraphs: [
          "Point `destinationUrl` at a tunnel (for example ngrok) or at `https://YOUR_ORIGIN/playground/relayer-webhook` on this site for a smoke-test receiver that verifies signatures and returns JSON.",
          "For embedded-wallet flows, open the [wallet playground](/playground), switch to **Design** mode, set **Status webhook URL**, and send a test transaction.",
        ],
      },
      {
        heading: "Related docs",
        cards: [
          {
            title: "Error Handling",
            description: "JSON-RPC error codes, retry guidance, and polling fallback.",
            href: "/docs/relayer/get-started/error-handling",
          },
          {
            title: "Gas Abstraction Quickstart",
            description: "End-to-end send flow with destinationUrl and delegation context.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
          {
            title: "Embedded Wallet: Webhooks",
            description: "Configure destinationUrl via host RPC configure for wallet-submitted transactions.",
            href: "/docs/embedded-wallet/webhooks",
          },
          {
            title: "public-relayer skill",
            description: "Agent skill with schemas, examples, and runnable webhook receiver code.",
            href: "/.well-known/agent-skills/public-relayer/SKILL.md",
          },
        ],
      },
    ],
  },
  "/docs/relayer/get-started/error-handling": {
    title: "Public Relayer: Error Handling",
    description:
      "Handle Public Relayer JSON-RPC and execution errors — error codes, retry guidance, quote expiry loops, and status polling.",
    category: "Public Relayer",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Map JSON-RPC errors and execution outcomes to retry, abort, or user-action flows. Relayer business errors return numeric codes in the JSON-RPC error object; execution status uses numeric status codes in `relayer_getStatus` results.",
        ],
      },
      {
        heading: "Relayer error codes",
        bullets: [
          "`4200` Insufficient Payment — increase `feeAmount`; never go below `minFee` from capabilities/fee data.",
          "`4201` Invalid Signature — re-sign with fresh `salt`; ensure signer matches `delegator`.",
          "`4202` Unsupported Payment Token — pick a token from `relayer_getCapabilities`.",
          "`4204` Quote Expired — re-fetch `relayer_getFeeData` or re-estimate, re-sign, and resubmit within the ~30s validity window.",
          "`4206` Unsupported Chain — confirm chain appears in capabilities for the correct endpoint (mainnet vs dev).",
          "`4209` Unsupported Capability — adjust delegation scope/caveats.",
          "`4210` Invalid Authorization List — at most one `authorizationList` entry; verify EIP-7702 `nonce` is current.",
          "`4211` Simulation Failed — relayer pre-simulates; inspect revert `data` and fix call payload or scope.",
          "`4216` Delegation Secret Mismatch — delegation was previously bound to a different `delegationSecret`; resubmit with the original secret or sign a fresh delegation.",
        ],
      },
      {
        heading: "Solana error codes",
        paragraphs: [
          "Sponsored Solana estimate and send share the codes below. A failed simulation is `success: false` with `error` on the estimate result, not JSON-RPC `4211`.",
          "`4209`, `4210`, `4211`, and `4216` do not apply. Solana has no delegation, authorization list, or `delegationSecret`. See [Solana Sponsorship](/docs/relayer/get-started/solana).",
        ],
        bullets: [
          "`-32602` Invalid params — fix the transaction shape: fee payer, compute budget, payment transfer, or size.",
          "`4200` Insufficient Payment — rebuild the transfer with `requiredPaymentAmount` from a fresh estimate.",
          "`4201` Invalid Signature — sign with every required signer except the fee payer.",
          "`4202` Unsupported Payment Token — pay a token from `relayer_getCapabilities`, to its `feeReceiverTokenAccount`.",
          "`4203` Rate Limit Exceeded — back off for `data.retryAfterSeconds`. The HTTP response also sends `Retry-After`.",
          "`4204` Quote Expired — re-estimate and send within about 30 seconds.",
          "`4206` Unsupported Chain — use a chain `relayer_getCapabilities` lists. `solana:mainnet` is on the production relayer and `solana:devnet` is on the dev relayer. `solana:testnet` is unsupported.",
          "`4207` Transaction Too Large — stay within 1232 bytes, or 4096 bytes for a v1 message.",
          "`4213` Invalid Task ID and `4214` Duplicate Task ID — omit `taskId`, or poll the task that already has this message. A Rejected task does not block a resend.",
          "`4215` Sanctioned Address — the transaction references a sanctioned account.",
          "`4217` Quote Chain Mismatch — pass the `context` from the estimate for this `chainId`.",
        ],
      },
      {
        heading: "Operational retry guidance",
        bullets: [
          "**Quote expiry loop:** if signing takes longer than ~30 seconds, fetch a fresh `context` from estimate or `relayer_getFeeData`, update the fee execution amount if needed, re-sign the delegation, and send immediately.",
          "**Intermittent HTTP 404 on send:** the relayer may occasionally return 404 with no body under load. Retry the same payload with exponential backoff before assuming a client bug.",
          "**In-flight transaction limit:** submitting multiple delegated actions in quick succession may hit an in-flight limit. Serialize submissions or add backoff between sends from the same delegator.",
          "**Rate limits:** EVM and Solana estimate and send share a per-IP limit, counted per JSON-RPC call. Over the limit every request in the body is `4203` with `data.retryAfterSeconds`, and the HTTP response includes `Retry-After`. `relayer_getCapabilities`, `relayer_getFeeData`, and `relayer_getStatus` are not counted.",
          "**destinationUrl validation:** an invalid `destinationUrl` (for example trailing-slash mismatch) rejects the entire bundle. Validate URL format before send. See [Public Relayer: Webhooks](/docs/relayer/get-started/webhooks) for webhook setup.",
        ],
      },
      {
        heading: "Status polling errors",
        paragraphs: [
          "Prefer [Public Relayer: Webhooks](/docs/relayer/get-started/webhooks) over polling when you can accept inbound HTTP. Use `relayer_getStatus` as a fallback when `destinationUrl` is unset.",
        ],
        bullets: [
          "Use `result.receipt.transactionHash` for confirmed transactions — top-level `result.hash` is often empty on Confirmed (200).",
          "On Confirmed, `receipt.blockHash` and `receipt.blockNumber` may be unset; `receipt.transactionHash` is authoritative.",
          "Status codes are numeric: 100 Pending, 110 Submitted, 200 Confirmed, 400 Rejected, 500 Reverted.",
          "On a Solana task, status 400 means the relayer accepted the task and the transaction never landed; nothing was charged. Status 500 means it landed and failed and the payment rolled back. On Submitted, `hash` is the base58 signature. On Confirmed, `receipt.transactionHash` is the signature and there is no top-level `hash`. `receipt.gasUsed` is the fee in lamports. `receipt.blockHash` and `receipt.blockNumber` are null.",
        ],
      },
    ],
  },
  "/docs/relayer/get-started/clear-signing": {
    title: "Public Relayer: Clear Signing",
    description:
      "Look up ERC-7730 clear-signing descriptors for a contract call or an EIP-712 message. The relayer mirrors the official Ethereum registry.",
    category: "Public Relayer",
    socialPreview: relayerDocSocialPreview("Public Relayer: Clear Signing"),
    descriptionEmphasisLines: [
      {
        label: "Mainnet",
        text: "https://relayer.1shotapi.com",
        href: "https://relayer.1shotapi.com",
      },
      {
        label: "Testnet",
        text: "https://relayer.1shotapi.dev",
        href: "https://relayer.1shotapi.dev",
      },
    ],
    sections: [
      {
        heading: "What this serves",
        paragraphs: [
          "[ERC-7730](https://eips.ethereum.org/EIPS/eip-7730) clear signing replaces raw calldata and typed-data trees with a human-readable intent: the token, the amount, the spender, the recipient. Descriptors live in the official [Ethereum clear-signing registry](https://github.com/ethereum/clear-signing-erc7730-registry).",
          "The Public Relayer mirrors that registry every hour, pinned to the HEAD commit of the registry git ref it tracks. That ref defaults to `master` (`CLEAR_SIGNING_REGISTRY_REF`). Each lookup returns one descriptor with `includes` merged, field references inlined, and only the format that matched the call or the message.",
          "These routes sit on the relayer origin (`https://relayer.1shotapi.com` and `https://relayer.1shotapi.dev`). They are separate from the JSON-RPC endpoint at `/relayers`.",
        ],
      },
      {
        heading: "Who calls it",
        paragraphs: [
          "The [1Shot Wallet](/docs/quickstarts/1shot-wallet) calls these routes for a contract call on `eth_sendTransaction` and for an EIP-712 message other than Sign-In with Ethereum. An app that embeds the wallet receives the rendered consent screen with no extra integration. A recognized ERC-20 transfer, Sign-In with Ethereum, and a `wallet_sendCalls` batch keep their existing screens.",
          "Any other wallet can call the same public routes. Requests are unauthorized and share the wallet credential rate limit. A wallet still verifies the descriptor locally — deployment binding, the selector or `encodeType`, and the EIP-712 domain — before showing it to the user.",
        ],
      },
      {
        heading: "Contract call lookup",
        paragraphs: [
          "`GET /clear-signing/calldata` keys off the registry's contract index (`eip155:<chainId>:<address>`) plus the 4-byte selector. The selector picks the one `display.formats` entry whose function signature has that same 4-byte selector.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "**`chainId`** (required) — chain id as hex (`0x2105`) or decimal (`8453`).",
          "**`address`** (required) — called contract, the transaction `to`. `0x` plus 40 hex characters.",
          "**`selector`** (required) — first 4 bytes of the calldata. `0x` plus 8 hex characters.",
        ],
        codeBlocks: [
          {
            label: "1inch clipperSwap on Base (8453)",
            language: "bash",
            code: `curl -sG "https://relayer.1shotapi.com/clear-signing/calldata" \\
  --data-urlencode "chainId=8453" \\
  --data-urlencode "address=0x111111125421cA6dc452d289314280a0f8842A65" \\
  --data-urlencode "selector=0xd2d374e5"`,
          },
        ],
      },
      {
        heading: "EIP-712 lookup",
        paragraphs: [
          "`GET /clear-signing/eip712` matches the registry's `index.eip712.json`: verifying contract, `primaryType`, and `keccak256(encodeType(primaryType))`. The served format's key is that `encodeType` string.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "**`chainId`** (required) — chain id as hex (`0xa`) or decimal (`10`).",
          "**`verifyingContract`** (required) — EIP-712 `domain.verifyingContract`. `0x` plus 40 hex characters.",
          "**`primaryType`** (required) — EIP-712 primary type name, such as `Permit`.",
          "**`encodeTypeHash`** (required) — `keccak256(encodeType(primaryType))`. `0x` plus 64 hex characters.",
        ],
        codeBlocks: [
          {
            label: "USDC Permit on Optimism (10)",
            language: "bash",
            code: `curl -sG "https://relayer.1shotapi.com/clear-signing/eip712" \\
  --data-urlencode "chainId=10" \\
  --data-urlencode "verifyingContract=0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85" \\
  --data-urlencode "primaryType=Permit" \\
  --data-urlencode "encodeTypeHash=0x6e71edae12b1b97f4d1f60370fef10105fa2faae0126114a169c64845d6126c9"`,
          },
        ],
      },
      {
        heading: "Response",
        paragraphs: [
          "A hit is HTTP 200 with `found: true`, the registry commit in `registrySha`, the registry file in `path`, and one `descriptor`. A miss is also HTTP 200, with `{ \"found\": false }`, so a wallet can fall back to its generic signing display.",
          "Hits and misses send `Cache-Control: public, max-age=3600` and an `ETag` set to the registry commit. Send `If-None-Match` to receive `304` when that commit is unchanged. Before the first registry sync, responses use `max-age=60` and omit the `ETag`.",
        ],
        bullets: [
          "**`descriptor.context`** — `context.contract` or `context.eip712`, including deployments and domain.",
          "**`descriptor.metadata`** — owner, contract name, token info, constants, enums, and maps.",
          "**`descriptor.format`** — the single matching format. `format.key` is the function fragment for calldata, or the `encodeType` string for EIP-712. `format.fields` are inlined (no `$ref`). `includes` from the registry file are already merged.",
          "**`400`** — a query parameter failed validation, including a chain id that is neither hex nor decimal.",
          "**`429`** — rate limit, shared with the wallet credential routes.",
          "**`502`** — the relayer could not fetch a registry file from GitHub.",
        ],
      },
      {
        heading: "Verify before you display",
        paragraphs: [
          "The relayer trims the descriptor to the one format the lookup asked for. Check the deployment binding for this chain and address, confirm the selector or `encodeType` matches the request, and confirm the EIP-712 domain before rendering the intent to a user.",
          "The descriptor format follows [ERC-7730](https://eips.ethereum.org/EIPS/eip-7730). Source files come from the [Ethereum clear-signing registry](https://github.com/ethereum/clear-signing-erc7730-registry). Apps that embed the wallet get this rendering from the [1Shot Wallet quickstart](/docs/quickstarts/1shot-wallet) with no separate registry client. The [clear signing announcement](/blog/erc-7730-clear-signing) walks through what the consent screen shows.",
        ],
        cards: [
          {
            title: "Quickstart: 1Shot Wallet",
            description:
              "Embed the wallet. Clear signing is already on for contract calls and EIP-712 prompts.",
            href: "/docs/quickstarts/1shot-wallet",
          },
          {
            title: "Clear signing announcement",
            description:
              "What users see before they sign, and which prompts stay on their existing screens.",
            href: "/blog/erc-7730-clear-signing",
          },
        ],
      },
    ],
  },
  "/docs/quickstarts/1shot-wallet": {
    title: "Quickstart: 1Shot Wallet",
    description:
      "Embed a non-custodial, permissionless passkey wallet with @1shotapi/ows-provider — no API keys, EIP-1193 support, and built-in gas abstraction.",
    category: "Quickstart",
    socialPreview: walletDocSocialPreview("Quickstart: 1Shot Wallet"),
    sections: [
      {
        heading: "Why 1Shot Wallet",
        paragraphs: [
          "1Shot Wallet is free and permissionless: embed `https://wallet.1shotapi.com/` with `@1shotapi/ows-provider` — no developer account or API keys required. Gas abstraction is built in; see [Supported Networks](/docs/relayer/get-started/overview) for available stablecoins that cover gas.",
          "Users unlock the same account across different apps with their passkey, without installing a browser extension. Built around the WebAuthn PRF extension, 1Shot Wallet will never charge for MAUs or signing operations.",
          "New to embedded wallets? Read [What Are Embedded Wallets?](/blog/what-are-embedded-wallets) for an overview of benefits and architecture.",
        ],
      },
      {
        heading: "Integrate in your app",
        paragraphs: [
          "Install `@1shotapi/ows-provider` and `@1shotapi/ows-types`, create an `OWSProxy` pointed at the hosted Branding Layer, then connect via EIP-1193 (`eth_requestAccounts`).",
          "For full Host Layer guidance — `configure` theming, credentials, local dev URLs, and Host → Branding → Signing rules — use the `1shot-wallet` skill.",
        ],
        bullets: [
          "Install: `npx skills add 1Shot-API/skills/1shot-wallet -y`",
          "Production wallet URL: `https://wallet.1shotapi.com/`",
          "Never embed the Signing Layer (`/signer/`) from the Host — always Host → Branding → Signing.",
        ],
      },
      {
        heading: "Focus mode",
        paragraphs: [
          "Hosts can lock the wallet shell to a single chain and asset with `focusWallet` (no user confirmation), then restore General mode with `unfocusWallet`. Use Focus mode to keep the experience on-task and conserve user attention during checkout or token-specific flows.",
        ],
        bullets: [
          "`await proxy.rpc(\"focusWallet\", { chainId, assetAddress })` — switches chain, focuses asset, shows Asset Details.",
          "`await proxy.rpc(\"unfocusWallet\")` — clears focus; returns to network selector + tabs.",
        ],
      },
      {
        heading: "USDC onramp",
        paragraphs: [
          "The wallet includes built-in Circle fiat on-ramp for USDC. Users can fund from Asset Details **Buy**, or your Host can open the same flow with the **`onramp`** RPC — sessions are minted by the Relayer; the Circle kit key never ships to your app.",
          "See [Embedded Wallet: Built-in USDC Onramp](/docs/embedded-wallet/usdc-onramp) for supported networks, Arc mainnet pricing, parameters, and playground testing.",
        ],
        bullets: [
          "`await proxy.rpc(\"onramp\", {})` — open on-ramp for the session chain.",
          "`await proxy.rpc(\"onramp\", { chainId?, amount? })` — decimal EIP-155 `chainId` and optional amount hint.",
          "Returns `{ ok: true }` when the user closes the on-ramp view.",
        ],
      },
      {
        heading: "USDC bridging",
        paragraphs: [
          "The wallet includes built-in [Circle CCTP V2](https://www.circle.com/cross-chain-transfer-protocol) bridging for native USDC. Users can bridge from Asset Details, or your Host can open the same flow with the **`bridge`** RPC — gasless source burns via the Public Relayer, destination mint via Circle Forwarding Service.",
          "Fund accounts first with [Embedded Wallet: Built-in USDC Onramp](/docs/embedded-wallet/usdc-onramp) when users need fiat → USDC. See [Embedded Wallet: USDC Bridging](/docs/embedded-wallet/usdc-bridging) for the full in-wallet flow, fee breakdown, customization, and webhooks.",
        ],
        bullets: [
          "`await proxy.rpc(\"bridge\", {})` — open the bridge modal; user picks amount, destination, and speed.",
          "`await proxy.rpc(\"bridge\", { amount, sourceChainId?, destinationChainId?, speed?, tokenAddress? })` — pre-fill params; full amount+dest+speed skips setup. Chain IDs are decimal EVM IDs.",
          "Returns `{ ok: true, burnTxHash, forwardTxHash? }` when the source burn is submitted.",
        ],
      },
      {
        heading: "Test in the playground",
        paragraphs: [
          "Use the [wallet playground](/playground) to exercise EIP-1193 flows (connect, sign, send), preview branding in **Design** mode, try **x402** HTTP micropayments against a live gated API, on-ramp USDC via **Onramp**, bridge USDC cross-chain via CCTP, deposit Arc USDC into Aave via **Yield**, grant EIP-7715 **Delegations**, and inspect live Branding→Host `proxy.analytics` events before shipping your integration. See [Embedded Wallet: x402 Payments](/docs/embedded-wallet/x402-payments) for the buyer integration guide, [Embedded Wallet: Built-in USDC Onramp](/docs/embedded-wallet/usdc-onramp) for the host `onramp` RPC, [Embedded Wallet: USDC Bridging](/docs/embedded-wallet/usdc-bridging) for the host `bridge` RPC, and [Embedded Wallet: Delegations](/docs/embedded-wallet/delegations) for `wallet_requestExecutionPermissions`.",
        ],
      },
      {
        heading: "Customization",
        paragraphs: [
          "Brand the embedded wallet from your Host app with `proxy.rpc(\"configure\", options)` — theme colors, product name and tagline, consent modal copy, feature flags, and dark mode. Options are partially merged, so you can call `configure` again when your app theme changes.",
          "The marketing site homepage and wallet page embeds, plus the playground **Design** mode, all use the same API. See [Embedded Wallet: Customization](/docs/embedded-wallet/customization) for the full `theme`, `copy`, and `features` reference.",
        ],
      },
      {
        heading: "Analytics & Observability",
        paragraphs: [
          "The Branding Layer publishes product telemetry to your Host app over `proxy.analytics` when users create accounts, sign messages, send transactions, issue or present credentials, or grant delegations. Forward those events to GA4, Segment, PostHog, or your own backend — including on-chain fields such as wallet addresses and transaction hashes when your analytics stack needs them.",
          "The 1Shot marketing site uses the same client-side pattern on the homepage, wallet page, and playground. See [Embedded Wallet: Analytics](/docs/embedded-wallet/analytics) for the full subscribe → forward → GA4 portal setup procedure.",
        ],
      },
      {
        heading: "Transaction webhooks",
        paragraphs: [
          "Configure a `destinationUrl` via `configure` so your backend receives signed transaction status updates from the 1Shot Public Relayer whenever the wallet submits a gas-abstracted transaction. See [Embedded Wallet: Webhooks](/docs/embedded-wallet/webhooks) for setup, verification, and status handling.",
        ],
      },
    ],
  },
  "/docs/embedded-wallet/architecture": {
    title: "Embedded Wallet: Architecture",
    description:
      "How 1Shot Wallet isolates passkey custody in OWS iframes, encrypts recoverable data client-side, and enables EIP-7702 gas abstraction without changing the EOA.",
    category: "Embedded Wallet",
    socialPreview: walletDocSocialPreview("Embedded Wallet: Architecture"),
    sections: [
      {
        heading: "Architecture at a glance",
        paragraphs: [
          "1Shot Wallet implements the **Open Wallet Standard (OWS)** as three browser security contexts with distinct responsibilities. The application integrates with the Host Layer; the Host embeds the Branding Layer; and only the Branding Layer embeds the Signing Layer. This separation keeps application code and most wallet UI outside the context that handles private key material.",
          "The production Branding and Signing Layers are served from `wallet.1shotapi.com`, with the signer under `/signer/`. The shared origin gives WebAuthn a stable relying-party ID, while separate nested documents preserve the RPC, lifecycle, and path-scoped policy boundaries. It is not an origin-isolation boundary between Branding and Signing. The Host must never embed `/signer/` directly.",
        ],
        codeBlocks: [
          {
            label: "Trust boundaries",
            language: "bash",
            code: `Host Layer (integrator application origin)
└── Branding Layer (wallet.1shotapi.com)
    ├── consent, account UI, chain logic, relayer and OID4 clients
    └── Signing Layer (wallet.1shotapi.com/signer/)
        └── WebAuthn, key derivation, curve signing and encryption`,
          },
        ],
        bullets: [
          "**Host Layer** — integrates through `@1shotapi/ows-provider`, exposes EIP-1193 to the application, and controls presentation and product styling.",
          "**Branding Layer** — presents wallet and consent UI, validates wallet RPC requests, marshals chain-specific payloads, and communicates with blockchains, credential issuers, and the 1Shot relayer.",
          "**Signing Layer** — performs WebAuthn ceremonies, derives keys, signs digests, and encrypts or decrypts wallet data. It does not implement chain APIs or make network requests.",
        ],
      },
      {
        heading: "Nested iframes and message boundaries",
        paragraphs: [
          "Host↔Branding communication uses Postmate and OWS RPC wrappers. Branding↔Signing uses a smaller versioned `postMessage` protocol. The signer starts only when it is double-nested, accepts requests only when `event.source === window.parent`, and sends responses to the requesting parent origin rather than using a wildcard target.",
          "Both iframe factories set the WebAuthn Permissions Policy before navigation (`publickey-credentials-get` and `publickey-credentials-create`). The entire ancestor chain must be a secure context, so production Hosts must use HTTPS. Safari/WebKit account creation that cannot run inside a cross-origin iframe is handed to a first-party `/create/` page; the resulting account is then unlocked through the normal nested architecture.",
        ],
        notes: [
          "The signer authenticates its immediate parent window and enforces double nesting; it does not independently authenticate the top-level Host. Branding is therefore the policy and consent boundary between application requests and signing operations, and the wallet origin is part of the trusted computing base.",
        ],
      },
      {
        heading: "Passkey-derived key custody",
        paragraphs: [
          "Normal wallet custody relies on the **WebAuthn PRF extension**. During an assertion, the authenticator evaluates a credential-bound pseudorandom function after user verification. The signer expands that output with HKDF-SHA-256 and domain-separated labels to derive a valid secp256k1 scalar, an Ed25519 seed, and an AES-256 key. The server receives neither the PRF output nor the derived private keys.",
          "The secp256k1 key controls the EVM account. Ed25519 supports credential proofs and Solana keys, while the AES key protects recoverable wallet records. Derived key material remains inside the signer document and its in-memory session; chain-specific EIP-191, EIP-712, transaction, and EIP-7702 encoding occurs outside the signer, which receives digests to sign.",
        ],
        bullets: [
          "**PRF is a requirement, not an optional enhancement.** Missing PRF output fails account derivation; the implementation does not silently downgrade to a weaker storage mechanism.",
          "Some authenticators do not return PRF bytes during registration. In that case the signer performs a follow-up assertion with `prf.eval`; this is still PRF-dependent.",
          "Passphrase recovery and explicit private-key import can establish a temporary recovery session. They are alternate custody paths, not an automatic LongBlob fallback.",
          "A WebAuthn ceremony and user verification are required whenever fresh PRF output is needed; the PRF cannot be evaluated silently by the wallet or relayer.",
        ],
        cards: [
          {
            title: "WebAuthn Level 3: PRF extension",
            description:
              "The W3C definition of credential-bound PRF evaluation and its security model.",
            href: "https://www.w3.org/TR/webauthn-3/#prf-extension",
          },
        ],
      },
      {
        heading: "A deliberately small Signing Layer",
        paragraphs: [
          "The Signing Layer is shipped as plain JavaScript ES modules with **no runtime npm dependencies and no build step**. Its cryptographic implementations are vendored in source form from Noble rather than fetched as a dependency at runtime. This keeps the custody kernel inspectable, reproducible, and independent of the React application and its dependency graph.",
          "The package is chain-agnostic by design: it signs curve digests and provides key-derived encryption primitives. Wallet SDKs outside the signer are responsible for transaction serialization and protocol-specific validation. This minimizes the code granted access to derived keys and reduces the surface that must remain stable as chain integrations evolve.",
        ],
      },
      {
        heading: "Signer Content Security Policy",
        paragraphs: [
          "Production nginx applies a path-scoped CSP to `/signer/` and `/signer/src/`. It defaults every resource class to none, permits only same-origin scripts and styles, blocks normal connection APIs and remote resource loading, and removes common injection surfaces. The Branding application intentionally has a different policy because it must reach RPC endpoints, issuers, and the relayer.",
        ],
        codeBlocks: [
          {
            label: "Signing Layer CSP (abridged)",
            language: "bash",
            code: `default-src 'none';
script-src 'self';
style-src 'self';
connect-src 'none';
img-src 'none';
object-src 'none';
child-src 'none';
frame-src 'none';
worker-src 'none';
base-uri 'none';
form-action 'none';`,
          },
        ],
        bullets: [
          "`connect-src 'none'` prevents `fetch`, XHR, WebSocket, and similar network channels from the signer.",
          "No child frames, workers, objects, forms, images, fonts, or media are permitted.",
          "`frame-ancestors` is deliberately omitted so permissionless Branding Layers can embed the signer. Runtime double-nesting and immediate-parent checks enforce the OWS relationship instead.",
          "WebAuthn and Web Crypto are browser APIs and do not require signer network access.",
        ],
      },
      {
        heading: "User data, encryption, and recovery",
        paragraphs: [
          "Wallet records such as verifiable credentials and signed execution delegations are cached in the wallet origin for responsive local use. Recovery copies are serialized and encrypted **client-side with AES-256-GCM** using a key derived inside the signer, then uploaded as opaque ciphertext to the 1Shot relayer. Recovery requires WebAuthn authentication and signer-side decryption.",
          "This design limits the relayer to ciphertext and availability metadata, but it is important to distinguish remote encryption from browser storage. The current local vault cache, account metadata, tracked assets, and activity data are stored unencrypted under the wallet origin. Derived signing keys are not stored in that Branding cache or intentionally returned through RPC, but compromise of the shared wallet origin must still be treated as compromise of the wallet's trusted computing base.",
        ],
        bullets: [
          "**Encrypted remotely** — verifiable credentials and delegation records stored for cross-session recovery.",
          "**Origin-local plaintext** — the working vault cache and non-secret wallet metadata in browser storage.",
          "**Signer-held keys** — secp256k1, Ed25519, and AES key material derived from PRF output and retained in memory only for the active signer session.",
          "**Authenticated recovery** — relayer vault operations require a WebAuthn assertion; ciphertext is decrypted only after it returns to the signer.",
        ],
      },
      {
        heading: "Gas abstraction without changing the account address",
        paragraphs: [
          "For supported networks, 1Shot uses [MetaMask's Delegation Framework](https://github.com/MetaMask/delegation-framework) and EIP-7702 to give the existing passkey-controlled EOA programmable smart-account behavior. The user keeps the same address and signs a chain- and nonce-bound authorization that points the EOA to MetaMask's `EIP7702StatelessDeleGator` implementation.",
          "The stateless delegator enables constrained ERC-7710 executions without placing signer data in contract storage. EIP-7715-compatible wallet RPC methods let applications request user-approved permissions; the current wallet implements periodic ERC-20 transfer permissions and stores the resulting signed delegation in the encrypted recovery vault.",
        ],
        orderedBullets: [
          "The wallet checks whether the EOA already points to the approved Stateless7702 implementation on the selected chain.",
          "When an upgrade is required, the signer signs an EIP-7702 authorization. The wallet verifies that the authorization recovers to the expected EOA before submission.",
          "For a relayed transaction, the wallet creates exact-calldata delegations for the requested work and the selected ERC-20 fee payment. Caveats bind what the relayer may execute.",
          "The relayer estimates the ERC-7710 transaction, returns the required fee and execution context, and submits the work together with any one-time EIP-7702 authorization.",
          "The wallet polls the relayer task to a terminal transaction hash. On-chain contracts enforce the delegation signatures and caveats during redemption.",
        ],
        notes: [
          "Approving an execution permission signs and stores a delegation but does not by itself install the EIP-7702 designator on-chain. The upgrade authorization is attached to a later relayed send or cancellation when needed.",
        ],
        cards: [
          {
            title: "MetaMask EIP-7702 StatelessDeleGator",
            description:
              "MetaMask's stateless smart-account design and authorization model.",
            href: "https://github.com/MetaMask/delegation-framework/blob/main/documents/EIP7702DeleGator.md",
          },
          {
            title: "EIP-7702 guidance",
            description:
              "Ethereum.org guidance for authorization lists and delegated EOA code.",
            href: "https://ethereum.org/roadmap/pectra/7702/",
          },
        ],
      },
      {
        heading: "Security properties and decision considerations",
        bullets: [
          "**No server-side signing key custody** — wallet keys are deterministically derived after passkey verification rather than provisioned by the relayer.",
          "**Compartmentalized web surface** — application, wallet policy/UI, and signing execute in separate documents; signer CSP denies connection APIs and remote resource loads.",
          "**Explicit user ceremonies** — signing and key access are gated by browser-mediated WebAuthn UI and signer-hosted Confirm/Cancel controls.",
          "**Protocol-level scope** — relayer authority is expressed as signed, caveated delegations rather than possession of the user's private key.",
          "**Platform dependency** — normal custody requires browser, OS, and authenticator support for WebAuthn PRF and secure nested-iframe ceremonies.",
          "**Wallet-origin integrity remains material** — Branding mediates consent, can read its origin-local cache, and shares an origin with Signing. Its supply chain, deployment controls, and XSS posture remain part of the trusted computing base.",
          "**Availability dependencies remain** — chain RPCs, the selected authenticator ecosystem, and the relayer affect service availability even though the relayer cannot derive the wallet key.",
        ],
      },
      {
        heading: "Open-source implementations",
        paragraphs: [
          "The complete product wallet and its OWS custody foundation are available for architecture review, threat modeling, and independent deployment analysis.",
        ],
        cards: [
          {
            title: "1Shot embedded wallet",
            description:
              "Production Branding Layer, CSP and static deployment, encrypted vault, delegations, and relayer orchestration.",
            href: "https://github.com/1Shot-API/embedded-wallet",
          },
          {
            title: "Open Wallet Standard reference implementation",
            description:
              "Host, Branding, and dependency-free Signing Layer packages, WebAuthn PRF derivation, RPC boundaries, and signer cryptography.",
            href: "https://github.com/1Shot-API/prf-wallet",
          },
        ],
      },
    ],
  },
  "/docs/embedded-wallet/customization": {
    title: "Embedded Wallet: Customization",
    description:
      "Brand the 1Shot embedded wallet from your Host with configure — theme tokens, product copy, feature flags, and dark mode via a single partial-merge RPC.",
    category: "Embedded Wallet",
    socialPreview: walletDocSocialPreview("Embedded Wallet: Customization"),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "The 1Shot Wallet Branding Layer (`wallet.1shotapi.com`) exposes a Host-only custom RPC — **`configure`** — for product branding without forking wallet CSS or touching the Signing Layer. Your Host calls it through `proxy.rpc(\"configure\", options)` after `OWSProxy.create()`.",
          "Each call **partially merges** into the current style state, so you can set an initial theme at embed time and update colors or copy later (for example when the user toggles light/dark mode in your app). The RPC returns `{ ok: true, productName: string }` with the resolved product name. Unknown top-level keys are rejected (Zod `.strict()`).",
        ],
      },
      {
        heading: "When and how to call configure",
        paragraphs: [
          "Call `configure` after the proxy handshake completes and before the user sees wallet UI you care about branding — typically before `proxy.showWallet()` on flyout hosts. **Inline embeds** (homepage-style previews) call `configure` immediately after `OWSProxy.create()`, as in the marketing site [`EmbeddedWalletHero`](https://github.com/1Shot-API/embedded-wallet).",
          "Re-call `configure` whenever your Host theme changes; the playground **Design** mode applies changes live and re-applies the last payload when the iframe is recreated.",
        ],
        codeBlocks: [
          {
            label: "Minimal branding",
            language: "typescript",
            code: `const proxy = await OWSProxy.create(container, "https://wallet.1shotapi.com/");

await proxy.rpc("configure", {
  copy: {
    productName: "Acme Wallet",
    tagline: "Powered by 1Shot",
  },
  theme: {
    primary: "oklch(0.45 0.18 250)",
    radius: "0.625rem",
  },
});

proxy.showWallet();`,
          },
          {
            label: "Marketing site embed (homepage / wallet page)",
            language: "typescript",
            code: `await proxy.rpc("configure", {
  copy: {
    productName: "1Shot Wallet",
    tagline: "The ultimate embedded wallet.",
  },
  theme: {
    primary: "#239aaa",
    radius: "2rem",
  },
});`,
          },
        ],
        notes: [
          "Presentation (`showWallet` / `hideWallet`, inline vs flyout) is separate from branding — set shell behavior through `OWSProxy.create` options, not the `configure` RPC.",
        ],
      },
      {
        heading: "theme tokens",
        paragraphs: [
          "Map Host-provided colors and typography to Branding Layer CSS variables. Values are any valid CSS color or length string (hex, oklch, rem, etc.).",
        ],
        bullets: [
          "`theme.primary` → `--primary`",
          "`theme.primaryForeground` → `--primary-foreground`",
          "`theme.background` / `theme.foreground` → page colors",
          "`theme.muted` / `theme.mutedForeground` → secondary surfaces and text",
          "`theme.border`, `theme.accent`, `theme.accentForeground` → chrome and highlights",
          "`theme.radius` → `--radius` (e.g. `\"0.625rem\"`, `\"2rem\"`)",
          "`theme.fontSans` → `--font-sans`",
          "`dark: true` → toggles `html.dark` on the Branding document",
        ],
      },
      {
        heading: "features flags",
        paragraphs: [
          "Optional booleans and allowlists that change wallet chrome without hiding Host-driven flows.",
        ],
        bullets: [
          "`features.hideCloseBox` — hide the flyout Close (×) control; default `false`. Use for inline hosts (browser extension side panel, fixed embeds).",
          "`features.disableCredentials` — hide the Credentials tab; default `false`. Host OID4 RPC flows still work.",
          "`features.disableDelegations` — hide the Delegations tab; default `false`. Host delegation flows still work.",
          "`features.allowedChains` — hex chain id strings (`\"0x1\"`, `\"0x2105\"`, …) restricting the Network dropdown; omit or `[]` for all enabled catalog chains.",
        ],
      },
      {
        heading: "destinationUrl (status webhooks)",
        paragraphs: [
          "Optional top-level `destinationUrl` sets the relayer status webhook callback for wallet-submitted transactions. See [Embedded Wallet: Webhooks](/docs/embedded-wallet/webhooks) for setup, payload shape, and signature verification.",
        ],
      },
      {
        heading: "copy overrides",
        paragraphs: [
          "Override user-facing strings across connect, setup, signing consent, credentials, and advanced flows. Keys are grouped by surface — you only need to set the strings your product exposes.",
          "Some credential copy supports **template placeholders** substituted at runtime: `{issuerName}`, `{issuerId}`, `{verifierName}`, `{verifierId}`, `{credentialType}`, `{credentialIssuer}`, `{count}`.",
          "Optional nested **`copy.passkeyPrompt.*`** overrides Signing Layer Confirm/Cancel copy during export/import private key ceremonies (for example `copy.passkeyPrompt.exportPrivateKey.title`).",
          "For the exhaustive key list (every modal label and error string), see [1shot-wallet SKILL.md](/.well-known/skills/1shot-wallet/SKILL.md).",
        ],
        bullets: [
          "**Product chrome** — `copy.productName`, `copy.tagline`",
          "**Connect & setup** — `copy.connect.*`, `copy.walletSetup.*`, `copy.passkeyName.*`",
          "**Signing consent** — `copy.personalSign.*`, `copy.typedData.*`",
          "**Credentials** — `copy.credentialOffer.*`, `copy.credentialPresentation.*`, `copy.credentials.*` (tab, list, detail, errors)",
          "**Advanced** — `copy.exportPrivateKey.*`, `copy.importPrivateKey.*`, `copy.advancedOptions.*`",
        ],
      },
      {
        heading: "Reference implementations",
        paragraphs: [
          "**Marketing site** — [`EmbeddedWalletHero`](https://github.com/1Shot-API/embedded-wallet) on the homepage and [1Shot Wallet solution page](/solutions/1shot-wallet) sets `productName`, `tagline`, `theme.primary`, and optional `theme.radius` after create.",
          "**Playground Design mode** — [/playground](/playground) exposes a live `WalletConfigurator` backed by `styleForm.ts`: tweak theme, copy, and features, then export/import JSON for your Host `configure` payload.",
        ],
      },
      {
        heading: "What not to do",
        bullets: [
          "Do **not** embed `https://wallet.1shotapi.com/signer/` from the Host — always Host → Branding → Signing.",
          "Do **not** inject CSS into the wallet iframe from the Host page — use `configure` tokens and copy only.",
          "Do **not** rely on undocumented keys — they fail validation on strict `configure` schemas.",
        ],
      },
      {
        heading: "Test before production",
        paragraphs: [
          "Open the [wallet playground](/playground), switch to **Design** mode, and iterate on theme and copy with live preview. Export the JSON payload and paste it into your Host integration. Pair with the [1Shot Wallet quickstart](/docs/quickstarts/1shot-wallet) for EIP-1193 connect and send flows.",
        ],
        cards: [
          {
            title: "Wallet playground (Design mode)",
            description:
              "Live configure configurator with export/import JSON and inline preview.",
            href: "/playground",
          },
          {
            title: "1Shot Wallet quickstart",
            description:
              "Embed OWSProxy, apply configure, and connect via EIP-1193.",
            href: "/docs/quickstarts/1shot-wallet",
          },
        ],
      },
    ],
  },
  "/docs/embedded-wallet/webhooks": {
    title: "Embedded Wallet: Webhooks",
    description:
      "Receive signed webhooks when users transact via the 1Shot Embedded Wallet. Configure destinationUrl, verify Ed25519 signatures, and track transaction lifecycle.",
    category: "Embedded Wallet",
    socialPreview: walletDocSocialPreview("Embedded Wallet: Webhooks"),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Set a webhook callback URL once via `configure` and the embedded wallet includes it on every transaction submitted through the [1Shot Public Relayer](https://1shotapi.com/docs/relayer/get-started/overview). Your backend receives signed POST requests as the relayer moves each task through pending, submitted, confirmed, rejected, or reverted states.",
          "Prefer webhooks over polling `relayer_getStatus` in production — they scale better and deliver sub-second status updates without a client-side loop.",
          "This is separate from [`proxy.analytics`](/docs/embedded-wallet/analytics): analytics events are client-side product telemetry in your Host app; webhooks are server-side transaction lifecycle events from the relayer.",
        ],
      },
      {
        heading: "Configure destinationUrl",
        paragraphs: [
          "Pass an HTTPS URL (≤256 characters) as the top-level `destinationUrl` field on `configure`. The Branding Layer stores it and attaches it to relayer send params for wallet-submitted transactions.",
          "Pass `null` or `\"\"` to clear a previously configured URL. Omit the field to leave the current value unchanged.",
          "The [wallet playground](/playground) **Design** mode exposes a **Status webhook URL** field backed by the same `configure` payload. The embedded-wallet [host test configurator](https://github.com/1Shot-API/embedded-wallet) uses the same shape for local development.",
        ],
        codeBlocks: [
          {
            label: "Webhook destination",
            language: "typescript",
            code: `await proxy.rpc("configure", {
  destinationUrl: "https://my-app.example.com/relayer-webhook",
});`,
          },
        ],
      },
      {
        heading: "Which transactions trigger webhooks",
        bullets: [
          "**In-wallet Send** — user-initiated transfers from the wallet UI that route through the relayer.",
          "**Host-driven sends** — gas-abstracted `eth_sendTransaction` and related EIP-1193 flows that the Branding Layer submits via the relayer.",
          "**Signing-only RPCs do not trigger webhooks** — `personal_sign`, `eth_signTypedData_v4`, and other non-relayer operations do not POST to your callback.",
          "**When unset** — if `destinationUrl` is not configured, the relayer does not send webhooks. Fall back to polling `relayer_getStatus` or client-side `TransactionSubmitted` analytics events.",
        ],
      },
      {
        heading: "Webhook delivery",
        paragraphs: [
          "On each status change, the relayer POSTs Ed25519-signed JSON to your `destinationUrl`. Delivery is **at-least-once** — de-duplicate at the application level on `(data.id, type)`.",
        ],
        bullets: [
          "Payload shape: `{ type, data: { id, chainId, receipt, hash, memo?, ... }, signature, keyId }`.",
          "`type: 0` — Confirmed; `type: 4` — Submitted; `type: 1` — Reverted (numeric types, not string event names).",
          "`data` matches the [`relayer_getStatus`](/docs/relayer/get-started/webhooks) response for that task at the time of the event.",
          "When the client sent `memo` on submit, `data.memo` is echoed on every webhook for that task.",
          "**Do not use Dev Platform webhook samples** for the permissionless relayer — payload shape and signing differ.",
        ],
      },
      {
        heading: "Verify webhook signatures",
        paragraphs: [
          "The permissionless relayer signs webhook events with Ed25519. See [Public Relayer: Webhooks](/docs/relayer/get-started/webhooks) for JWKS endpoints, payload examples, canonical verification steps, and a runnable Node.js receiver pattern.",
        ],
      },
      {
        heading: "Status codes and success boundary",
        bullets: [
          "**100** Pending — task accepted, not yet on chain.",
          "**110** Submitted — transaction broadcast.",
          "**200** Confirmed — on-chain success; use `data.receipt.transactionHash` (top-level `data.hash` is often empty on confirmed events).",
          "**400** Rejected — relayer rejected the bundle.",
          "**500** Reverted — transaction reverted on chain.",
          "Treat **Confirmed (200 / webhook `type: 0`)** as the public boundary for success or paid fulfillment logic.",
        ],
      },
      {
        heading: "Test before production",
        paragraphs: [
          "Open the [wallet playground](/playground), switch to **Design** mode, and set **Status webhook URL** to a tunnel or staging endpoint (for example ngrok). Send a test transaction from the playground and confirm your backend receives signed events before shipping to production.",
        ],
        cards: [
          {
            title: "Wallet playground (Design mode)",
            description:
              "Live configure configurator with Status webhook URL and export/import JSON.",
            href: "/playground",
          },
          {
            title: "Public Relayer: Webhooks",
            description:
              "Payload shape, Ed25519 verification, and delivery semantics for direct JSON-RPC integrators.",
            href: "/docs/relayer/get-started/webhooks",
          },
          {
            title: "Gas Abstraction Quickstart",
            description:
              "End-to-end relayer send flow with fee-first executions and delegation context.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
        ],
      },
    ],
  },
  "/docs/embedded-wallet/analytics": {
    title: "Embedded Wallet: Analytics",
    description:
      "Forward embedded wallet product telemetry from proxy.analytics to GA4 or your analytics stack — subscribe in the Host and configure GA4 forwarding.",
    category: "Embedded Wallet",
    socialPreview: walletDocSocialPreview("Embedded Wallet: Analytics"),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "The 1Shot Wallet Branding Layer (`wallet.1shotapi.com`) publishes **product analytics events** to your Host app over Postmate (`ows:analytics`). Your Host receives the full payload through `proxy.analytics.on()` after you create an `OWSProxy` — the same integration surface any customer uses.",
          "At the wire layer this is vendor-agnostic: you choose whether to forward events to Google Analytics 4, Segment, PostHog, a first-party API, or all of the above. The sections below document a complete **GA4** integration you can copy, including the reference forwarder used on [1shotapi.com](https://1shotapi.com) that maps all wallet event fields to snake_case GA parameters.",
        ],
      },
      {
        heading: "Subscribe in your Host app",
        paragraphs: [
          "Subscribe once after `OWSProxy.create()` succeeds. You do not need a separate handler per event name — every product event flows through the same listener. Call the returned unsubscribe function (or rely on `proxy.destroy()`) before tearing down the embed.",
        ],
        codeBlocks: [
          {
            label: "Minimal subscription",
            language: "typescript",
            code: `import { OWSProxy } from "@1shotapi/ows-provider";

const container = document.getElementById("wallet-container")!;
const proxy = await OWSProxy.create(container, "https://wallet.1shotapi.com/");

const unsubscribe = proxy.analytics.on((event) => {
  console.info(event.name, event);
  // Forward to your analytics vendor here
});

// On teardown:
unsubscribe();
proxy.destroy();`,
          },
          {
            label: "Optional helper (mirrors 1Shot marketing site)",
            language: "typescript",
            code: `function subscribeWalletAnalytics(
  proxy: OWSProxy,
  onEvent: (event: IOWSAnalyticsEvent) => void,
): () => void {
  return proxy.analytics.on(onEvent);
}

// After create:
const unsubscribe = subscribeWalletAnalytics(proxy, (event) => {
  trackWalletAnalyticsEvent(event, "checkout"); // your surface label
});`,
          },
        ],
        notes: [
          "You can also narrow with `proxy.analytics.on(\"PersonalSign\", listener)` when you only care about one name, but a single catch-all listener is enough for GA4.",
        ],
      },
      {
        heading: "Event catalog (31 names)",
        paragraphs: [
          "Each event includes base fields: `eventId`, `timestamp`, `hostDomain`, and `name`. The wallet attaches additional fields depending on the action (for example `durationMs`, `chainId`, `errorCode`). Narrow on `event.name` in your forwarder.",
        ],
        bullets: [
          "**Account** — `AccountCreated`, `AccountCreateFailed`, `AccountCreateCancelled` (`accountAddress`, `errorCode` on failures)",
          "**EIP-191 (personal_sign)** — `PersonalSign`, `PersonalSignFailed`, `PersonalSignCancelled` (`messageLength`, `durationMs`, `errorCode`)",
          "**EIP-712 (typed data)** — `TypedSign`, `TypedSignFailed`, `TypedSignCancelled` (`primaryType`, `durationMs`, `errorCode`)",
          "**Send** — `TransactionSubmitted`, `TransactionSubmitFailed`, `TransactionSubmitCancelled` (`chainId`, `to`, `txHash`, `methodId`, `durationMs`, `errorCode`)",
          "**CCTP bridge** — `BridgeOpened`, `BridgeCompleted`, `BridgeFailed`, `BridgeCancelled` (`chainId`, `destChainId`, `txHash`, `durationMs`, `errorCode`). Bridge burns also emit `TransactionSubmitted*`.",
          "**Credentials (OID4)** — `CredentialIssued`, `CredentialIssueFailed`, `CredentialIssueCancelled`, `CredentialPresented`, `CredentialPresentFailed`, `CredentialPresentCancelled` (`issuerOrigin`, `verifierOrigin`, `durationMs`, `errorCode`)",
          "**Delegations (EIP-7715)** — `DelegationCreated`, `DelegationCreateFailed`, `DelegationCreateCancelled`, `DelegationCancelled`, `DelegationCancelFailed`, `DelegationCancelAborted` (`chainId`, `txHash` on revoke success, `durationMs`, `errorCode`)",
        ],
      },
      {
        heading: "Event parameters",
        paragraphs: [
          "Wallet events include on-chain identifiers (`accountAddress`, `to`, `txHash`) that are public on block explorers. The reference GA4 forwarder sends them alongside host context and action metadata.",
          "**Host context:** `wallet_surface` (for example `checkout`), `host_domain` from `event.hostDomain`, `wallet_event_name` (original `event.name`), and `event_category: \"wallet\"`.",
          "**Wallet fields (snake_case in GA):** `account_address`, `to_address`, `tx_hash`, `chain_id`, `dest_chain_id`, `duration_ms`, `error_code`, `message_length`, `primary_type`, `method_id`, `issuer_origin`, `verifier_origin` — only present when the event carries that field.",
        ],
      },
      {
        heading: "GA4 event naming and parameters",
        paragraphs: [
          "Map each wallet `event.name` to a GA4 custom event: `wallet_{snake_case(name)}`. Example: `PersonalSign` → `wallet_personal_sign`, `TransactionSubmitFailed` → `wallet_transaction_submit_failed`. All 31 names fit GA4's 40-character event name limit.",
          "Attach parameters using snake_case. At minimum send `event_category: \"wallet\"`, `wallet_event_name` (original name), `host_domain`, and a host-defined `wallet_surface` (or equivalent) so you can segment embed locations in reports.",
        ],
        codeBlocks: [
          {
            label: "GA4 forwarder (reference implementation)",
            language: "typescript",
            code: `import type { IOWSAnalyticsEvent } from "@1shotapi/ows-types";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const WALLET_FIELD_TO_GA_PARAM: Record<string, string> = {
  accountAddress: "account_address",
  to: "to_address",
  txHash: "tx_hash",
  durationMs: "duration_ms",
  chainId: "chain_id",
  destChainId: "dest_chain_id",
  errorCode: "error_code",
  messageLength: "message_length",
  primaryType: "primary_type",
  methodId: "method_id",
  issuerOrigin: "issuer_origin",
  verifierOrigin: "verifier_origin",
};

function walletEventToGaEventName(name: string): string {
  return \`wallet_\${name.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase()}\`;
}

function trackWalletAnalyticsEvent(
  event: IOWSAnalyticsEvent,
  surface: string,
): void {
  if (typeof window.gtag !== "function") return;

  const params: Record<string, string | number | boolean> = {
    event_category: "wallet",
    wallet_surface: surface,
    wallet_event_name: event.name,
    host_domain: String(event.hostDomain),
  };

  for (const [key, gaKey] of Object.entries(WALLET_FIELD_TO_GA_PARAM)) {
    const value = event[key];
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      params[gaKey] = value;
    }
  }

  window.gtag("event", walletEventToGaEventName(event.name), params);
}`,
          },
        ],
        trailParagraphs: [
          "The live marketing site implementation lives in `app/lib/wallet-analytics.ts` and uses `wallet_surface` values `homepage`, `wallet_page`, `playground`, and `walletconnect`.",
        ],
      },
      {
        heading: "Load GA4 in your app",
        paragraphs: [
          "Load the gtag snippet once site-wide with your measurement ID (`G-XXXXXXXXXX`). Guard `trackWalletAnalyticsEvent` with `typeof window.gtag === \"function\"` so local dev without GA does not throw.",
          "On the 1Shot marketing site, GA4 is loaded from `app/components/Analytics.tsx` via `NEXT_PUBLIC_GA4_MEASUREMENT_ID` (or an inline measurement ID in `app/layout.tsx`).",
        ],
        leadingCodeBlocks: [
          {
            label: "Environment variable",
            language: "bash",
            code: "NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX",
          },
        ],
      },
      {
        heading: "Configure Google Analytics 4",
        paragraphs: [
          "GA4 collects custom event names automatically — you do not pre-register each `wallet_*` event. Configure the portal so reports break out the parameters you care about.",
        ],
        orderedBullets: [
          "**Verify hits** — Open GA4 **Admin → DebugView**. Install the [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna) Chrome extension (or enable `debug_mode` temporarily). Trigger wallet actions in your app and confirm events such as `wallet_personal_sign` and `wallet_account_created` appear with `wallet_surface` and other params.",
          "**Register custom dimensions** — **Admin → Data display → Custom definitions → Create custom dimension** (scope: Event). Register at least: `wallet_surface`, `wallet_event_name`, `host_domain`, `account_address`, `to_address`, `tx_hash`, `chain_id`, `error_code`, `duration_ms`, `method_id`. Parameter names must match what your forwarder sends.",
          "**Mark key events (optional)** — **Admin → Data display → Events**. After events appear (often 24–48 hours in this list; DebugView is immediate), toggle **Mark as key event** for outcomes you track as conversions, for example `wallet_account_created` or `wallet_transaction_submitted`.",
          "**Build Explore reports** — Use **Explore → Free form** or **Funnel exploration**. Filter event names to `wallet_*` or break down by the `wallet_surface` custom dimension to compare embed locations.",
        ],
        notes: [
          "**Realtime** updates in seconds; the main **Events** report can lag 24–48 hours. Custom dimensions apply to hits collected after registration.",
        ],
      },
      {
        heading: "Test before production",
        paragraphs: [
          "Use the [wallet playground](/playground) **Analytics** mode to inspect the live `proxy.analytics` stream (filter by `name`) while exercising connect, sign, send, credential, and delegation flows. The marketing playground also forwards the same events to GA4 using the reference forwarder above.",
        ],
        cards: [
          {
            title: "Wallet playground",
            description:
              "Live proxy.analytics panel plus EIP-1193, configure, and credential demos.",
            href: "/playground",
          },
          {
            title: "1Shot Wallet quickstart",
            description:
              "Embed OWSProxy, connect via EIP-1193, and link gas abstraction next.",
            href: "/docs/quickstarts/1shot-wallet",
          },
        ],
      },
    ],
  },
  "/docs/embedded-wallet/verifiable-credentials": {
    title: "Embedded Wallet: Verifiable Credentials",
    description:
      "Use proxy.credentials in your Host to issue, store, present, and verify SD-JWT credentials with OID4VCI, OID4VP, selective disclosure, and passkey consent.",
    category: "Embedded Wallet",
    socialPreview: walletDocSocialPreview(
      "Embedded Wallet: Verifiable Credentials",
    ),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "The 1Shot Wallet gives your app a standards-based credential wallet alongside its Ethereum provider. Hosts use `proxy.credentials` to send an OpenID for Verifiable Credential Issuance (OID4VCI) offer, request an OpenID for Verifiable Presentations (OID4VP) presentation, or manage the user's stored credential summaries.",
          "Credentials stay inside the wallet's encrypted vault. The Branding Layer resolves protocol requests and shows consent; the isolated Signing Layer creates passkey-bound proofs. Your Host never receives the holder's private key. During presentation, it receives only the claims requested by the verifier and approved by the user.",
          "The hosted wallet currently supports **SD-JWT VC** end to end. Selective disclosure limits what leaves the vault, while the key-binding JWT (`kb+jwt`) binds each presentation to the verifier's nonce and audience.",
        ],
      },
      {
        heading: "Use cases",
        paragraphs: [
          "Credentials are worth reaching for when a user should prove something once and reuse that proof many times, with the verifier learning only what it actually needs. The wallet holds the credential, so the proof travels with the user instead of living in each app's database.",
        ],
        bullets: [
          "**Portable KYC** — Run identity verification once at onboarding and issue the result as a credential. The user can reuse it across your other products, or with partners who trust the same issuer, instead of repeating document checks and re-storing personal data.",
          "**Age and jurisdiction gating** — Disclose `ageOver18` and `country` without revealing a birthdate or address. This is the selective-disclosure case the playground demo verifier already enforces, and it keeps regulated content and market restrictions enforceable without collecting identity documents.",
          "**Eligibility and accreditation** — Accredited investor status, a professional license, or a membership tier can be issued as a claim the user presents on demand. The verifier gets the status, not the financial statements or filings behind it.",
          "**Agent passport** — Issue a credential to an autonomous agent's wallet describing who it acts for and what it is authorized to do. Pair it with an EIP-7715 delegation: the credential answers who the agent is, and the delegation bounds what it can spend on-chain.",
        ],
        notes: [
          "Each pattern below uses the same three steps — `acceptOffer()` to issue, `present()` to disclose, and verification on your side. Only the credential type, requested claims, and verifier policy change.",
        ],
      },
      {
        heading: "Create the wallet connection",
        leadingCodeBlocks: [
          {
            label: "Install",
            language: "bash",
            code: "npm install @1shotapi/ows-provider @1shotapi/ows-types",
          },
        ],
        paragraphs: [
          "Create one `OWSProxy` for your wallet container. Credential calls use the same proxy as EIP-1193 requests, but they live under the dedicated `credentials` namespace.",
        ],
        codeBlocks: [
          {
            label: "Host setup",
            language: "typescript",
            code: `import { OWSProxy } from "@1shotapi/ows-provider";

const container = document.getElementById("wallet-container")!;
const proxy = await OWSProxy.create(
  container,
  "https://wallet.1shotapi.com/",
);

// Use proxy.credentials.acceptOffer(), present(), list(), and delete().`,
          },
        ],
        notes: [
          "Do not call `proxy.showWallet()` before `acceptOffer()` or `present()`. The wallet opens itself when consent is required and releases the display when the request finishes.",
          "Passkeys require HTTPS (or `localhost`) throughout the ancestor frame chain. For local issuer or verifier endpoints fetched by the hosted wallet iframe, pass `{ allowLocalAccess: true }` to `OWSProxy.create()` and expect the browser's local-network permission prompt.",
        ],
      },
      {
        heading: "Issue a credential with OID4VCI",
        paragraphs: [
          "Your issuer creates a short-lived credential offer and gives the Host an offer URI. Brand the URI at the external-input boundary, then pass it to `acceptOffer()`. The wallet resolves the offer, checks issuer trust, shows the offered credential to the user, performs passkey-bound proof of possession, requests the credential, and stores it.",
        ],
        codeBlocks: [
          {
            label: "Accept an issuer offer",
            language: "typescript",
            code: `import { CredentialOfferUri } from "@1shotapi/ows-types";

const offerUri = CredentialOfferUri(
  "https://issuer.example.com/offers/4f12a8",
);

const receipt = await proxy.credentials.acceptOffer({
  credentialOfferUri: offerUri,
});

console.info(receipt.credentialId);
console.info(receipt.format); // "sd-jwt-vc"
console.info(receipt.type);`,
          },
        ],
        bullets: [
          "`acceptOffer()` also accepts an inline `offer`, which is useful for controlled test fixtures. Use the URI form for normal OID4VCI deployments.",
          "The current HTTP profile supports the OID4VCI **pre-authorized code** grant and JWT proof of possession. Authorization Code + PKCE is not yet supported.",
          "A successful `CredentialReceipt` contains the wallet-local `credentialId`, credential `format`, and credential `type` values. It does not expose the credential payload.",
        ],
        notes: [
          "User rejection is an expected outcome. Do not treat it as a failed identity check or automatically reopen the consent prompt.",
        ],
      },
      {
        heading: "Request selective disclosure with OID4VP",
        paragraphs: [
          "Your verifier should generate a fresh authorization request containing its requested credential type and claims, a one-time nonce, its audience (`client_id`), and a response mode. Give the resulting `request_uri` to the Host and retain the expected nonce and audience on the verifier.",
          "Use `acceptedIssuers` as a Host-side policy boundary. The wallet intersects this allow-list with credentials matching the verifier request, rechecks issuer trust and credential status, then asks the user to approve the exact claims before creating the presentation.",
        ],
        codeBlocks: [
          {
            label: "Request a presentation",
            language: "typescript",
            code: `import {
  CredentialIssuer,
  PresentationRequestUri,
} from "@1shotapi/ows-types";

const trustedIssuer = CredentialIssuer("https://issuer.example.com");
const requestUri = PresentationRequestUri(
  "https://verifier.example.com/requests/7cb109",
);

const result = await proxy.credentials.present({
  requestUri,
  acceptedIssuers: [trustedIssuer],
});

console.info(result.format); // "sd-jwt-vc"
console.info(result.disclosedClaims);

if (result.submittedToResponseUri) {
  console.info("The wallet submitted the response to the verifier.");
}`,
          },
        ],
        bullets: [
          "`direct_post` and encrypted `direct_post.jwt` responses can be submitted by the wallet to the request's `response_uri`; inspect `submittedToResponseUri` and `responseMode`.",
          "The current DCQL profile supports one credential and flat claim paths. Multi-credential presentations are not yet supported.",
          "If more than one stored credential matches, the current wallet uses the first match. Make requests specific and enforce issuer policy.",
        ],
      },
      {
        heading: "Verify the presentation",
        paragraphs: [
          "Treat a returned presentation as untrusted until verification completes. Resolve the issuer's public key through a trusted issuer configuration or JWKS, use the nonce and audience retained when your verifier created the request, and extract the holder key declared in the issuer-signed credential.",
          "`verifySdJwtVcPresentation()` verifies the issuer's SD-JWT signature, the holder's `kb+jwt` signature, and the nonce and audience binding. After cryptographic verification, enforce your application policy separately: allowed issuer, expected credential type, required disclosed claims, freshness, and any domain-specific values.",
        ],
        codeBlocks: [
          {
            label: "Cryptographic and policy checks",
            language: "typescript",
            code: `import { verifySdJwtVcPresentation } from "@1shotapi/ows-provider";
import {
  CredentialClaimName,
  PresentationUtils,
} from "@1shotapi/ows-types";

const issuerClaims = PresentationUtils.decodeIssuerClaims(
  result.presentation,
);
const holderPublicKeyJwk =
  PresentationUtils.extractHolderJwk(result.presentation) ??
  issuerClaims.cnf?.jwk;

if (!holderPublicKeyJwk) {
  throw new Error("Presentation is missing the holder cnf.jwk");
}

const verification = await verifySdJwtVcPresentation({
  presentation: result.presentation,
  issuerPublicKeyJwk, // Resolve from a trusted issuer JWKS.
  holderPublicKeyJwk,
  nonce: expectedNonce,       // Retained by your verifier.
  audience: expectedAudience, // The request's client_id.
});

if (!verification.valid || !verification.payload) {
  throw new Error(verification.reasons.join("; "));
}

if (verification.payload.iss !== "https://issuer.example.com") {
  throw new Error("Issuer is not allowed");
}

const requiredClaims = [
  CredentialClaimName("ageOver18"),
  CredentialClaimName("country"),
];
const missing = requiredClaims.filter(
  (claim) => !(claim in verification.payload!),
);
if (missing.length > 0) {
  throw new Error(\`Missing claims: \${missing.join(", ")}\`);
}`,
          },
        ],
        notes: [
          "Never take the expected nonce, audience, issuer allow-list, or issuer verification key from the presentation itself. Those values are verifier policy and must come from trusted server-side state.",
          "Extracting `cnf.jwk` before verification is safe only as input to the combined verification step. Do not trust that key or any decoded claim unless the issuer signature also verifies.",
        ],
      },
      {
        heading: "List and delete stored credentials",
        paragraphs: [
          "`list()` returns metadata summaries, not claim values, so a Host can show credential inventory without silently reading identity data. Filter by credential type or issuer when needed. `delete()` removes a credential by its wallet-local ID.",
        ],
        codeBlocks: [
          {
            label: "Credential inventory",
            language: "typescript",
            code: `import {
  CredentialIssuer,
  CredentialTypeName,
} from "@1shotapi/ows-types";

const credentials = await proxy.credentials.list({
  type: CredentialTypeName("KycCredential"),
  issuer: CredentialIssuer("https://issuer.example.com"),
});

for (const credential of credentials) {
  console.info(
    credential.credentialId,
    credential.type,
    credential.issuedAt,
    credential.validUntil,
  );
}

const credential = credentials[0];
if (credential) {
  // Ask for confirmation in your Host UI before deleting.
  await proxy.credentials.delete({
    credentialId: credential.credentialId,
  });
}`,
          },
        ],
        notes: [
          "The wallet's Credentials tab already lets users inspect their stored credentials. `features.disableCredentials` hides that tab for a focused embed, but Host credential RPC methods remain available.",
        ],
      },
      {
        heading: "Consent, trust, and failure handling",
        paragraphs: [
          "Issuance and presentation always require wallet consent. The offer modal names the issuer and offered credential; the presentation modal names the verifier, selected credential, and requested claims. The passkey ceremony then runs inside the isolated wallet layers.",
        ],
        bullets: [
          "**User rejected (`4001`)** — the user declined issuance or disclosure. Return to a neutral application state and let the user choose whether to retry.",
          "**Invalid params (`-32602`)** — an input failed wire validation, commonly because neither URI nor inline request was supplied.",
          "**Method not found (`-32601`)** — the Branding Layer did not register credential support. This should not occur with the hosted 1Shot Wallet.",
          "**Timeout (`-32603`)** — the ceremony exceeded the RPC timeout. Avoid aggressive retries because a user may still be interacting with passkey UI.",
          "**Trust, status, or matching failure** — the issuer is not trusted, the credential is revoked or suspended, or no stored credential satisfies the request and `acceptedIssuers` policy.",
        ],
        notes: [
          "Credential status, issuer trust, and cryptographic validity are distinct checks. Production verifiers should fail closed if any required check cannot be completed.",
          "You can override consent copy with `setStyle` keys under `copy.credentialOffer` and `copy.credentialPresentation`; do not remove or obscure the user's disclosure decision.",
        ],
      },
      {
        heading: "Current protocol scope",
        bullets: [
          "**Credential format** — SD-JWT VC with selective disclosure and holder key binding.",
          "**OID4VCI** — credential offer URI or inline offer, pre-authorized code grant, and JWT proof of possession.",
          "**OID4VP** — request URI or inline test definition; DCQL subset or legacy presentation definition; `direct_post`, encrypted `direct_post.jwt`, and fragment response modes.",
          "**Credential selection** — one credential per presentation with flat claim paths.",
          "**Not yet supported** — OID4VCI Authorization Code + PKCE, multi-credential presentations, and end-to-end HTTP issuance or presentation for JWT VC, JSON-LD, or mdoc.",
        ],
      },
      {
        heading: "Test before production",
        paragraphs: [
          "Use the wallet playground's **Credentials** mode to run both halves of the flow against the hosted wallet: generate and accept an issuer offer, request a verifier presentation, inspect selective disclosure, and review the cryptographic and policy custody checks.",
          "Credential outcomes also appear on `proxy.analytics` as `CredentialIssued`, `CredentialIssueFailed`, `CredentialIssueCancelled`, `CredentialPresented`, `CredentialPresentFailed`, and `CredentialPresentCancelled`.",
        ],
        cards: [
          {
            title: "Wallet playground",
            description:
              "Exercise live OID4VCI issuance and OID4VP presentation flows.",
            href: "/playground",
          },
          {
            title: "Embedded Wallet analytics",
            description:
              "Subscribe to credential outcomes and the rest of the wallet event catalog.",
            href: "/docs/embedded-wallet/analytics",
          },
          {
            title: "Embedded Wallet customization",
            description:
              "Customize credential consent copy and wallet feature visibility.",
            href: "/docs/embedded-wallet/customization",
          },
        ],
      },
    ],
  },
  "/docs/embedded-wallet/x402-payments": {
    title: "Embedded Wallet: x402 Payments",
    description:
      "Pay x402-gated HTTP APIs from your Host app with the 1Shot embedded wallet — EIP-3009 via eth_signTypedData_v4, wired through @x402/core and @x402/evm.",
    category: "Embedded Wallet",
    socialPreview: x402DocSocialPreview("Embedded Wallet: x402 Payments"),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "[x402](https://docs.x402.org/) is an HTTP payment protocol: a resource server responds with **402 Payment Required**, the client signs a payment payload, and retries the request with a payment header. The 1Shot embedded wallet is a **plain EOA** — compatible with the x402 **`exact`** scheme and **EIP-3009** (`transferWithAuthorization`). See [x402 wallet compatibility](https://docs.x402.org/advanced-concepts/wallet-compatibility) for the full matrix.",
          "Signing happens through **`eth_signTypedData_v4`** on `proxy.ethereum`. The user approves EIP-712 typed data in the Branding and Signing layers; your Host receives only the signature.",
        ],
        notes: [
          "**Buyer vs seller** — this page is for Host apps whose users **pay** x402-gated APIs. To **facilitate and settle** x402 on your backend, see [Dev Platform: x402 Facilitator](/docs/dev-platform/get-started/x402-facilitator).",
        ],
      },
      {
        heading: "Motivation",
        paragraphs: [
          "Most apps still treat payments and API access as separate systems: sign up, store a card, manage subscriptions, then call an API with a bearer token. x402 collapses that into one HTTP round trip — the same request that fetches a resource can carry the payment. For embedded-wallet apps, that means users pay with stablecoins they already hold, without leaving your product or creating a seller-specific account.",
          "Because x402 is HTTP-native, any client that can sign EIP-3009 typed data can buy access — browsers, agents, scripts, or your Host app with the 1Shot wallet. You monetize usage at the edge instead of building billing portals, API key dashboards, and subscription tiers for every new endpoint.",
        ],
        bullets: [
          "**Pay-to-read articles and reports** — gate a single URL or PDF behind a micropayment. The user pays once, the server returns the content, and you skip monthly subscriptions for occasional readers.",
          "**Per-call tools and agent actions** — charge per inference, search, scrape, or workflow step. Agents and automations can pay for exactly the calls they make instead of pre-funding a platform balance.",
          "**Premium API endpoints** — expose market data, enrichment, or proprietary datasets with HTTP 402 instead of API keys and rate-plan negotiation. CoinGecko's x402 test endpoints are a live example of this pattern.",
          "**In-app unlocks** — sell one-off access inside your product: a generated image, an export, a compliance check, or a gated dashboard view, settled in USDC on the chain the seller accepts.",
          "**Agent-to-service commerce** — autonomous agents fetch paid resources on behalf of users; the embedded wallet signs EIP-3009 authorizations after the user approves the spend in your Host UI.",
        ],
      },
      {
        heading: "What @x402/core and @x402/evm do",
        paragraphs: [
          "The npm packages handle protocol parsing and EIP-3009 payload construction. Your Host app bridges them to the embedded wallet.",
        ],
        bullets: [
          "**`@x402/core`** — `x402Client` and `x402HTTPClient` decode `PAYMENT-REQUIRED`, build payment payloads, and encode/decode payment headers.",
          "**`@x402/evm`** — `registerExactEvmScheme` constructs EIP-3009 EIP-712 typed data and calls **your** `ClientEvmSigner.signTypedData`.",
          "**Your Host implements** — an EIP-1193 bridge from `ClientEvmSigner` to `proxy.ethereum.request({ method: \"eth_signTypedData_v4\", ... })`. The [wallet playground](/playground) x402 tab is the reference implementation.",
        ],
      },
      {
        heading: "Prerequisites",
        leadingCodeBlocks: [
          {
            label: "Install",
            language: "bash",
            code: "npm install @x402/core @x402/evm @1shotapi/ows-provider viem",
          },
        ],
        bullets: [
          "User connected via `eth_requestAccounts` on `proxy.ethereum`.",
          "USDC or another stablecoin advertised in the 402 `accepts` entry, on the required chain.",
          "Wallet on the correct chain — call `wallet_switchEthereumChain` when the 402 challenge specifies a different network.",
        ],
      },
      {
        heading: "Implement the signer adapter",
        paragraphs: [
          "`@x402/evm` expects a `ClientEvmSigner` with `address` and `signTypedData`. Forward typed data to the embedded wallet's EIP-1193 provider.",
        ],
        codeBlocks: [
          {
            label: "EIP-1193 ClientEvmSigner",
            language: "typescript",
            code: `import type { EIP1193Provider } from "@1shotapi/ows-provider";
import type { ClientEvmSigner } from "@x402/evm";

/** EIP-712 payloads from @x402/evm use bigint for uint256 fields; JSON-RPC must not. */
function toJsonSafeTypedData(value: unknown): unknown {
  if (typeof value === "bigint") return value.toString();
  if (Array.isArray(value)) return value.map(toJsonSafeTypedData);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [
        k,
        toJsonSafeTypedData(v),
      ]),
    );
  }
  return value;
}

export function createX402Eip1193Signer(
  provider: EIP1193Provider,
  address: \`0x\${string}\`,
): ClientEvmSigner {
  return {
    address,
    async signTypedData({ domain, types, primaryType, message }) {
      const typedData = toJsonSafeTypedData({
        domain,
        types,
        primaryType,
        message,
      });
      return (await provider.request({
        method: "eth_signTypedData_v4",
        params: [address, typedData],
      })) as \`0x\${string}\`;
    },
  };
}`,
          },
        ],
        notes: [
          "**BigInt shim** — `@x402/evm` passes `bigint` for uint256 fields. JSON-RPC and `postMessage` cannot serialize `BigInt`; convert to decimal strings before the RPC call.",
        ],
      },
      {
        heading: "Payment flow in the Host",
        paragraphs: [
          "Use a deliberate **two-step UX**: fetch payment details, show the user amount/network/asset/recipient, then purchase on confirmation. This matches the playground x402 tab and avoids surprise signing prompts.",
        ],
        orderedBullets: [
          "`GET` the resource URL → receive HTTP 402 and a `PAYMENT-REQUIRED` header (v2) or v1 body.",
          "`x402HTTPClient.getPaymentRequiredResponse(...)` → parse amount, network, asset, and `payTo` for your UI.",
          "User confirms → `createPaymentPayload(paymentRequired)` → wallet EIP-712 consent.",
          "`encodePaymentSignatureHeader(payload)` → retry `GET` with `PAYMENT-SIGNATURE` / `X-PAYMENT`.",
          "Parse the response body and optional `PAYMENT-RESPONSE` settlement header.",
        ],
        codeBlocks: [
          {
            label: "Purchase after user confirmation",
            language: "typescript",
            code: `import { x402Client } from "@x402/core/client";
import { x402HTTPClient } from "@x402/core/http";
import type { PaymentRequired } from "@x402/core/types";
import { registerExactEvmScheme } from "@x402/evm/exact/client";
import { getAddress } from "viem";

async function purchaseResource({
  url,
  paymentRequired,
  provider,
  account,
  fetchWithPaymentHeaders,
}: {
  url: string;
  paymentRequired: PaymentRequired;
  provider: EIP1193Provider;
  account: string;
  fetchWithPaymentHeaders: (
    url: string,
    headers: Record<string, string>,
  ) => Promise<Response>;
}) {
  const checksumAddress = getAddress(account) as \`0x\${string}\`;
  const signer = createX402Eip1193Signer(provider, checksumAddress);

  const client = new x402Client();
  client.setSpendControls(false); // Host shows its own purchase confirmation.
  registerExactEvmScheme(client, { signer });

  const httpClient = new x402HTTPClient(client);
  const paymentPayload = await httpClient.createPaymentPayload(paymentRequired);
  const paymentHeaders = httpClient.encodePaymentSignatureHeader(paymentPayload);

  const response = await fetchWithPaymentHeaders(url, paymentHeaders);
  if (!response.ok) {
    throw new Error(\`Paid request failed with HTTP \${response.status}\`);
  }
  return response;
}`,
          },
        ],
        notes: [
          "For **server-side / private-key** buyers, `@x402/fetch` offers `wrapFetchWithPayment`. That path is not suitable for passkey embedded wallets — use the EIP-1193 adapter above instead.",
        ],
      },
      {
        heading: "Browser CORS and proxy pattern",
        paragraphs: [
          "Browsers cannot read cross-origin 402 challenges unless the API sends CORS headers and exposes payment headers via `Access-Control-Expose-Headers`. Most x402 resources are third-party origins, so a **same-origin proxy** on your backend is the recommended pattern.",
        ],
        bullets: [
          "Your proxy forwards GET requests upstream and returns status, body, and x402 headers to your Host UI.",
          "On the paid retry, forward `PAYMENT-SIGNATURE` / `X-PAYMENT` upstream.",
          "The [playground proxy](/playground) (`/playground/x402/proxy`) is a reference — GET-only upstream, x402 header allowlist, 5 MB cap. Implement an equivalent on **your** origin; do not call the marketing-site proxy in production.",
        ],
      },
      {
        heading: "Supported schemes",
        bullets: [
          "**Documented in this guide** — `exact` scheme with EIP-3009 on `eip155:*` networks. The [playground x402 tab](/playground) exercises this path end to end.",
          "**Permit2** — the wallet supports Permit2 the same way: `@x402/evm` supplies different EIP-712 typed data, and your Host forwards it through `eth_signTypedData_v4`. No separate wallet capability is required — only the x402 asset-transfer method and scheme registration differ from EIP-3009.",
          "**Not covered here yet** — `upto` and Solana/non-EVM accepts. See [x402 schemes overview](https://docs.x402.org/schemes/overview) for the full protocol matrix.",
        ],
      },
      {
        heading: "Analytics",
        paragraphs: [
          "EIP-3009 signing surfaces on `proxy.analytics` as **`TypedSign`**, **`TypedSignFailed`**, and **`TypedSignCancelled`**. Forward these to your analytics pipeline alongside other wallet events.",
        ],
        notes: [
          "See [Embedded Wallet: Analytics](/docs/embedded-wallet/analytics) for the full subscribe → forward → GA4 setup.",
        ],
      },
      {
        heading: "Test in the playground",
        paragraphs: [
          "Open the [wallet playground](/playground) → **x402** tab. The CoinGecko demo URL is pre-filled. Flow: **Fetch payment details** → connect wallet → switch network if prompted → **Purchase** → view the JSON response in the modal.",
        ],
        cards: [
          {
            title: "Wallet playground",
            description:
              "Try a live x402 purchase with the hosted 1Shot Wallet.",
            href: "/playground",
          },
          {
            title: "x402 buyer quickstart",
            description:
              "Official x402 protocol guide for HTTP API buyers.",
            href: "https://docs.x402.org/getting-started/quickstart-for-buyers",
          },
          {
            title: "Embedded Wallet architecture",
            description:
              "Host → Branding → Signing trust boundaries and EIP-1193 wiring.",
            href: "/docs/embedded-wallet/architecture",
          },
        ],
      },
    ],
  },
  "/docs/embedded-wallet/usdc-onramp": {
    title: "Embedded Wallet: Built-in USDC Onramp",
    description:
      "Fiat to USDC onramp ships with the 1Shot embedded wallet. No onramp fees on Arc mainnet.",
    category: "Embedded Wallet",
    socialPreview: walletDocSocialPreview(
      "Embedded Wallet: Built-in USDC Onramp",
    ),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "USDC on-ramping is built into the 1Shot embedded wallet. Host applications can open the same Circle-powered fiat → USDC flow that users reach from Asset Details **Buy**, scoped to the user's unlocked EVM address on a supported network.",
          "Pass an optional decimal **`chainId`** so the widget targets the chain your product uses (session chain, checkout network, or Arc mainnet). On **Arc mainnet (5042)**, 1Shot on-ramp is offered with **no on-ramp fees** from 1Shot for that network — card, bank, or other payment-provider charges from Circle or your user's financial institution may still apply.",
        ],
      },
      {
        heading: "In-wallet experience",
        paragraphs: [
          "When the wallet is unlocked, Asset Details for a **USDC** tracked asset shows **Buy** alongside Send (and **Bridge** on native USDC when CCTP applies). Buy opens the Circle AppKit on-ramp fullscreen view inside the Branding Layer, prefilled with that asset's chain and the user's address.",
        ],
        bullets: [
          "**Destination** — USDC is delivered to the passkey-derived address already active in the wallet; the Host never receives private keys.",
          "**Presentation** — top-level Branding typically mounts an iframe; when Branding runs nested in a Host iframe, the wallet prefers AppKit `openWindow` so third-party `frame-ancestors` policies do not block the provider UI.",
        ],
      },
      {
        heading: "Trigger from your Host app",
        paragraphs: [
          "Call the custom Branding RPC **`onramp`** after `OWSProxy.create()`. The wallet must be **unlocked** (user has completed passkey unlock). The RPC shows the wallet shell, opens the on-ramp view, and hides the shell when the flow completes, is cancelled, or fails.",
          "Omit optional params to use the session chain and let the user complete amount and payment method in Circle's UI. Provide **`chainId`** (decimal EIP-155) to align with your Host's selected network.",
        ],
        codeBlocks: [
          {
            label: "Host onramp RPC",
            language: "typescript",
            code: `import { OWSProxy } from "@1shotapi/ows-provider";

const proxy = await OWSProxy.create(container, "https://wallet.1shotapi.com/");

// Minimal — session chain; user completes purchase in Circle UI
await proxy.rpc("onramp", {});

// Host-driven chain (and optional amount hint)
const result = await proxy.rpc("onramp", {
  chainId: 5042, // Arc mainnet — decimal EIP-155
  amount: "50",  // optional string hint when supported by the kit
});

// { ok: true }`,
          },
        ],
        notes: [
          "**Return value** — resolves with `{ ok: true }` when the user closes the on-ramp view after completing or abandoning the flow.",
          "**User rejection** — cancelling before close throws `OwsUserRejectedError`.",
        ],
      },
      {
        heading: "Parameters and errors",
        bullets: [
          "**`chainId`** (optional `number`) — decimal EVM chain ID for Circle network scoping (e.g. `5042` for Arc mainnet, `8453` for Base). Omit to use the wallet session chain. When the chain is not in the wallet's Circle map, the widget may show Circle's full catalog.",
          "**`amount`** (optional `string`) — human-readable amount hint (e.g. `\"50\"`) when supported by AppKit.",
          "**Locked wallet** — `\"Wallet is locked — unlock before onramp\"` if no EVM address is available.",
          "**`OwsUserRejectedError`** — user closed or cancelled the on-ramp before the RPC settled.",
        ],
      },
      {
        heading: "Supported networks",
        paragraphs: [
          "The wallet maps these decimal chain IDs to Circle on-ramp network ids. Hosts should pass the id that matches the chain the user is funding:",
        ],
        bullets: [
          "**Ethereum** — `1`",
          "**Optimism** — `10`",
          "**Polygon** — `137`",
          "**Base** — `8453`",
          "**Arbitrum** — `42161`",
          "**Avalanche** — `43114`",
          "**Linea** — `59144`",
          "**Unichain** — `130`",
          "**Arc** — `5042` (mainnet)",
        ],
        notes: [
          "Other 1Shot wallet catalog chains may still appear in the product UI; on-ramp availability follows Circle AppKit and Relayer session rules for the selected network.",
        ],
      },
      {
        heading: "Security and sessions",
        paragraphs: [
          "On-ramp sessions are minted by the [1Shot Public Relayer](https://1shotapi.com/docs/relayer/get-started/overview) (`POST /wallet/onramp`). The Circle kit key stays on the Relayer — never embed it in your Host app or fork the Branding Layer.",
        ],
        bullets: [
          "**Single-use sessions** — the browser receives a short-lived session from the Relayer, not long-lived Circle credentials.",
          "**Nested Host iframes** — Buy and `onramp` prefer a popup window when Branding is embedded cross-origin; override locally with `localStorage.setItem(\"circlePopup\", \"true\"|\"false\")` while testing.",
        ],
      },
      {
        heading: "Test in the playground",
        paragraphs: [
          "Open the [wallet playground](/playground) → **Test** → **Onramp**. Pick an EVM chain in the connection bar, connect the wallet, then **Open onramp** to call the same `proxy.rpc(\"onramp\", { chainId })` path your Host uses.",
        ],
        cards: [
          {
            title: "Wallet playground",
            description: "Live onramp RPC with connection-bar chain selection.",
            href: "/playground",
          },
          {
            title: "Quickstart: 1Shot Wallet",
            description:
              "Embed the wallet with @1shotapi/ows-provider and EIP-1193.",
            href: "/docs/quickstarts/1shot-wallet",
          },
        ],
      },
      {
        heading: "Related flows",
        bullets: [
          "**Fund then bridge** — after on-ramping USDC on a source chain, users can move funds cross-chain with [Embedded Wallet: USDC Bridging](/docs/embedded-wallet/usdc-bridging) (CCTP `bridge` RPC or in-wallet Bridge).",
          "**Branding** — product name, colors, and consent copy via [Embedded Wallet: Customization](/docs/embedded-wallet/customization) (`configure` RPC).",
          "**Balances** — after Circle completes mint, refresh Asset Details or rely on normal wallet balance polling; use [Embedded Wallet: Analytics](/docs/embedded-wallet/analytics) for Host-side product telemetry on sign, send, and other wallet actions.",
        ],
      },
    ],
  },
  "/docs/embedded-wallet/usdc-bridging": {
    title: "Embedded Wallet: USDC Bridging",
    description:
      "Move native USDC cross-chain with Circle CCTP V2 from the 1Shot embedded wallet — gasless source burns through the Public Relayer, destination mint via Circle Forwarding, and host RPC bridge.",
    category: "Embedded Wallet",
    socialPreview: cctpDocSocialPreview("Embedded Wallet: USDC Bridging"),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "The 1Shot embedded wallet ships a built-in [Circle CCTP V2](https://www.circle.com/cross-chain-transfer-protocol) bridge for native USDC. Source burns use `TokenMessengerV2.depositForBurnWithHook` and are submitted **gaslessly** through the [1Shot Public Relayer](https://1shotapi.com/docs/relayer/get-started/overview) — the same USDC fee path as Send. Destination mints are handled by Circle's **Forwarding Service**, so users never sign on the destination chain and never need native gas there.",
          "This is native CCTP integration — not Circle BridgeKit. Mainnet and testnet destinations must match the source network type (mainnet → mainnet, testnet → testnet). Users who need fiat first can fund via [Embedded Wallet: Built-in USDC Onramp](/docs/embedded-wallet/usdc-onramp) before bridging.",
        ],
      },
      {
        heading: "In-wallet experience",
        paragraphs: [
          "When a user views **native USDC** on a relayer CCTP source chain, Asset Details shows a **Bridge** action alongside Send and Buy. The bridge modal walks through quote, confirm, burn, and destination mint.",
        ],
        orderedBullets: [
          "On the **setup** screen: enter amount, pick destination network, and choose **Fast** or **Standard** transfer speed.",
          "Tap **Get quote** — the wallet fetches CCTP protocol fees, Circle forwarding fees, and the relayer USDC fee.",
          "On the **confirmation** screen: review source, destination, amount, CCTP fee, and relayer fee. Use **Back** to change params, or **Confirm bridge** — one passkey ceremony for approve + burn when needed.",
          "The wallet submits the burn via the relayer, polls Circle Iris for the destination mint, and shows source and destination explorer links on success.",
        ],
        bullets: [
          "**Resume in-flight transfers** — if the user closes the modal after the burn is submitted, reopening Bridge resumes polling until the destination mint completes or times out.",
          "**Insufficient balance** — the quote includes CCTP protocol fee, forwarding fee, and relayer fee; the wallet rejects amounts that cannot cover all three.",
        ],
      },
      {
        heading: "Trigger from your Host app",
        paragraphs: [
          "Call the custom Branding RPC **`bridge`** after `OWSProxy.create()`. The wallet must be **unlocked** (user has completed passkey unlock). The RPC shows the wallet shell, opens the CCTP bridge modal, and hides the shell when the flow completes, is cancelled, or fails.",
          "Omit optional params to let the user choose amount, destination, speed, or source chain in the UI. When **`amount`**, **`destinationChainId`**, and **`speed`** are all provided, the wallet skips setup, auto-quotes, and shows the confirmation screen only (secondary action is **Cancel**).",
        ],
        codeBlocks: [
          {
            label: "Host bridge RPC",
            language: "typescript",
            code: `import { OWSProxy } from "@1shotapi/ows-provider";

const proxy = await OWSProxy.create(container, "https://wallet.1shotapi.com/");

// Minimal — user picks everything in the wallet UI
await proxy.rpc("bridge", {});

// Host-driven confirm-only (skips setup when amount + dest + speed are set)
const result = await proxy.rpc("bridge", {
  amount: "10.50",           // human USDC on source chain
  sourceChainId: 8453,       // decimal; omit → session chain
  destinationChainId: 42161, // decimal; omit → user picks in UI
  speed: "fast",             // "fast" | "slow"
  // tokenAddress: "0x…",    // optional; must be native CCTP USDC
});

// { ok: true, burnTxHash, forwardTxHash? }`,
          },
        ],
        notes: [
          "**Return value** — resolves when the bridge succeeds (destination mint included when Iris has completed). `forwardTxHash` is present when available.",
          "**User rejection** — cancelling before success throws `OwsUserRejectedError`. Fatal execute failures reject the RPC with an error.",
        ],
      },
      {
        heading: "Parameters and errors",
        bullets: [
          "**`amount`** (optional `string`) — human-readable USDC on the source chain (e.g. `\"10.50\"`). Omit to let the user enter the amount. Must parse to a value greater than zero.",
          "**`sourceChainId`** (optional `number`) — decimal EVM chain ID for the burn. Omit to use the wallet's current session chain. Source must be a relayer chain with native CCTP USDC.",
          "**`destinationChainId`** (optional `number`) — decimal EVM chain ID for the mint. Omit to let the user pick in the modal. Must be a valid CCTP destination for the source on the same network type (mainnet/testnet).",
          "**`speed`** (optional `\"fast\"` | `\"slow\"`) — CCTP finality. Required together with `amount` and `destinationChainId` to skip setup.",
          "**`tokenAddress`** (optional `string`) — must be native CCTP USDC on the source chain when provided; defaults to that USDC.",
          "**Locked wallet** — `\"Wallet is locked — unlock before bridge\"` if no EVM address is available.",
          "**`OwsInvalidParamsError`** — no CCTP USDC on source, source is not a relayer chain, invalid destination/token, or malformed amount.",
          "**`OwsUserRejectedError`** — user cancelled or closed the bridge before success.",
        ],
      },
      {
        heading: "Fees and balances",
        paragraphs: [
          "Everything is paid from the user's **source-chain USDC** balance. The quote breaks out transfer amount, CCTP protocol fee, Circle forwarding fee, and relayer fee. The **total burned** on source must fit within the user's balance.",
        ],
        bullets: [
          "**Relayer fee** — same USDC fee path as in-wallet Send; submitted through EIP-7710 delegated execution.",
          "**Single ceremony** — when an ERC-20 approve is required, approve and burn are bundled into one passkey signing flow.",
          "**No destination gas** — Circle's Forwarding Service mints USDC on the destination; the user does not need ETH (or other native gas) on the destination chain.",
        ],
      },
      {
        heading: "Built-in capabilities",
        paragraphs: [
          "USDC bridging is a first-class wallet feature — no separate SDK, BridgeKit install, or destination-chain wallet setup. Users bridge from the same passkey account they use for Send and gas abstraction.",
        ],
        bullets: [
          "**Native USDC only** — burns and mints real Circle USDC via [CCTP V2](https://www.circle.com/cross-chain-transfer-protocol); no wrapped or pooled liquidity.",
          "**Two entry points** — Asset Details **Bridge** button for in-wallet users, and host **`bridge`** RPC to open the same flow from your app.",
          "**Fast and Standard speeds** — users choose finality vs cost; quotes show CCTP protocol fee, Circle forwarding fee, and relayer fee before confirm.",
          "**Gasless on source, signature-free on destination** — source burn goes through the Public Relayer (USDC fee); Circle Forwarding Service handles the destination mint.",
          "**Resume support** — in-flight burns persist locally so users can close the modal and pick up Iris polling later.",
          "**Same-network routing** — mainnet sources bridge to mainnet destinations; testnet to testnet. Destination lists are scoped to valid CCTP routes for the selected source chain.",
        ],
      },
      {
        heading: "Customization",
        paragraphs: [
          "Override bridge copy via `configure` before showing wallet UI. **`copy.bridgeLabel`** controls the Asset Details button; **`copy.cctpBridge`** patches modal strings (title, fee labels, confirm/cancel, success copy, and error messages).",
        ],
        codeBlocks: [
          {
            label: "Bridge copy via configure",
            language: "typescript",
            code: `await proxy.rpc("configure", {
  copy: {
    bridgeLabel: "Move USDC",
    cctpBridge: {
      title: "Cross-chain USDC",
      confirmLabel: "Confirm transfer",
    },
  },
});`,
          },
        ],
        notes: [
          "See [Embedded Wallet: Customization](/docs/embedded-wallet/customization) for the full `theme`, `copy`, and `features` reference.",
        ],
      },
      {
        heading: "Webhooks and analytics",
        bullets: [
          "**Webhooks** — the source burn is a relayer transaction. If you set `destinationUrl` via `configure`, your backend receives signed status webhooks for the burn the same way as Send. See [Embedded Wallet: Webhooks](/docs/embedded-wallet/webhooks).",
          "**Analytics** — bridge funnel events on `proxy.analytics`: **`BridgeOpened`**, **`BridgeCompleted`**, **`BridgeFailed`**, **`BridgeCancelled`** (`chainId`, `destChainId`, `txHash`, `durationMs`). The source burn also surfaces as **`TransactionSubmitted`**, **`TransactionSubmitFailed`**, and **`TransactionSubmitCancelled`**. See [Embedded Wallet: Analytics](/docs/embedded-wallet/analytics).",
        ],
      },
      {
        heading: "Test in the playground",
        paragraphs: [
          "Open the [wallet playground](/playground) and use the **Bridge** and **Onramp** wallet actions in the Test tab. For CCTP, connect the wallet, pick source and destination chains, optionally pre-fill amount and speed, then click **Bridge** to exercise the same `proxy.rpc(\"bridge\", …)` path your Host app uses. For fiat USDC, use **Onramp** with your connection-bar chain and `proxy.rpc(\"onramp\", { chainId })` — see [Embedded Wallet: Built-in USDC Onramp](/docs/embedded-wallet/usdc-onramp) for parameters and supported networks.",
        ],
        cards: [
          {
            title: "Wallet playground",
            description:
              "Live bridge RPC with source, destination, amount, and speed pre-fill.",
            href: "/playground",
          },
          {
            title: "Quickstart: 1Shot Wallet",
            description:
              "Embed the wallet with @1shotapi/ows-provider and EIP-1193.",
            href: "/docs/quickstarts/1shot-wallet",
          },
          {
            title: "Gas Abstraction (EIP-7710)",
            description:
              "How relayer USDC fees and delegated execution work under the hood.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
        ],
      },
    ],
  },
  "/docs/embedded-wallet/delegations": {
    title: "Embedded Wallet: Delegations",
    description:
      "Request EIP-7715 execution permissions from the 1Shot embedded wallet with wallet_requestExecutionPermissions, and stack MetaMask Smart Accounts Kit caveats on each top-level scope.",
    category: "Embedded Wallet",
    socialPreview: walletDocSocialPreview("Embedded Wallet: Delegations"),
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Delegations let your app—or an agent acting on its behalf—transfer tokens or call contracts within limits the user approves once. That unlocks recurring DCA, subscription-style payments, automated savings, and agent workflows that run while the user is offline, without a fresh wallet signature on every step. Authority stays bounded and revocable on-chain instead of living in a long-lived API key or server-held key. For the product pattern and how session keys relate to delegations, see [Session keys for embedded wallets](/blog/embedded-wallets-session-keys). You can execute granted delegations through the [1Shot Public Relayer](/docs/relayer/get-started/overview); follow the [Gas Abstraction (EIP-7710) quickstart](/docs/quickstarts/gas-sponsorship-eip7710) to redeem a permission context end to end.",
          "The 1Shot embedded wallet implements [EIP-7715](https://eips.ethereum.org/EIPS/eip-7715) execution permissions on `proxy.ethereum`. Your Host asks for a permission (for example, \"spend up to 10 USDC per week\"), the user reviews and approves it in the wallet, and the wallet signs a [MetaMask Smart Accounts Kit](https://docs.metamask.io/smart-accounts-kit/) delegation from the user's account to the delegate you name.",
          "Under the hood, the user's EOA is upgraded to a MetaMask [Stateless7702](https://github.com/1Shot-API/delegation-framework/blob/main/src/EIP7702/EIP7702StatelessDeleGator.sol) smart account on the requested chain (the wallet handles the upgrade, and its relayer fee, during the grant). The response gives your Host an opaque `context` (the ABI-encoded signed delegation) and the `delegationManager` that redeems it.",
          "For direct redemption through the [1Shot Public Relayer](/docs/relayer/get-started/overview), set the delegate `to` to the relayer's `targetAddress` from `relayer_getCapabilities` for that chain. The playground calls this **Path B1**.",
        ],
        notes: [
          "Delegations require a chain where the wallet uses the 1Shot relayer. `wallet_getSupportedExecutionPermissions` returns exactly which chains each permission type supports.",
        ],
      },
      {
        heading: "Discover supported permissions",
        paragraphs: [
          "Call `wallet_getSupportedExecutionPermissions` before building a request. The result maps each permission type to the chains it is available on (`chainIds`) and the caveat types you may append to it (`ruleTypes`). Every type shares the same `ruleTypes` allowlist today.",
        ],
        codeBlocks: [
          {
            label: "Discover",
            language: "typescript",
            code: `const supported = await proxy.ethereum.request({
  method: "wallet_getSupportedExecutionPermissions",
});

// {
//   "erc20-token-periodic": {
//     chainIds: ["0x2105", "0x13b2", ...],
//     ruleTypes: ["allowedCalldata", "allowedTargets", "allowedMethods", "valueLte",
//                 "timestamp", "redeemer", "limitedCalls", "nonce", "id",
//                 "chainlink-price-rule"],
//   },
//   "lifi-swap-periodic": { chainIds: [/* Arc, Base, Ethereum */], ruleTypes: [...] },
//   ...
// }`,
          },
        ],
      },
      {
        heading: "Request a permission",
        paragraphs: [
          "`wallet_requestExecutionPermissions` takes an **array** of requests, so you can grant several permissions with one wallet approval. Each request has:",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`chainId` — hex EVM chain id. Must appear in the type's `chainIds`.",
          "`from` — optional; defaults to the connected account.",
          "`to` — the delegate that will redeem the permission (for relayer redemption, the relayer `targetAddress`).",
          "`permission` — `{ type, isAdjustmentAllowed, data }`. `type` is one of the top-level permission types below; `data` is that type's scope config. Amounts are base-unit integers as hex (`\"0x989680\"`) or decimal strings.",
          "`rules` — optional caveats appended to the scope. See [Adding caveats with the MetaMask Smart Accounts Kit](#adding-caveats-with-the-metamask-smart-accounts-kit) below.",
        ],
        codeBlocks: [
          {
            label: "Request and read the response",
            language: "typescript",
            code: `const [account] = await proxy.ethereum.request({ method: "eth_requestAccounts" });

const [granted] = await proxy.ethereum.request({
  method: "wallet_requestExecutionPermissions",
  params: [
    {
      chainId: "0x2105", // Base
      from: account,
      to: targetAddress, // relayer_getCapabilities → targetAddress
      permission: {
        type: "erc20-token-periodic",
        isAdjustmentAllowed: true,
        data: {
          tokenAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // USDC
          periodAmount: "0x989680", // 10 USDC (6 decimals)
          periodDuration: 604800, // 1 week
        },
      },
    },
  ],
});

granted.context; // hex — ABI-encoded signed Delegation[]
granted.delegationManager; // DelegationManager that redeems it
granted.permission; // what the user actually approved`,
          },
        ],
        trailParagraphs: [
          "The returned `permission` is **attenuated**: it reflects what the user approved (amounts normalized to hex, defaults such as `startDate` filled in) and echoes any appended caveats under `permission.data.caveats`. Store `context` — you need it to redeem and to revoke.",
        ],
        notes: [
          "The wallet reads appended caveats from `rules`. `IExecutionPermissionRequest` in `@1shotapi/ows-types` also declares a `caveats` field, but the wallet does not read it today — send caveats in `rules`.",
        ],
      },
      {
        heading: "Top-level permission types",
        paragraphs: [
          "Each permission type maps to one top-level delegation scope. Nine are standard [MetaMask Smart Accounts Kit scopes](https://docs.metamask.io/smart-accounts-kit/); the two LI.FI types use a custom enforcer that is **only available in the 1Shot wallet** (see [1Shot custom enforcers](#1shot-custom-enforcers)). In the snippets below, `base` stands for the shared request fields:",
        ],
        codeBlocks: [
          {
            label: "Shared request fields",
            language: "typescript",
            code: `const base = { chainId, from: account, to: targetAddress };`,
          },
        ],
      },
      {
        heading: "erc20-token-periodic",
        level: 3,
        paragraphs: [
          "Recurring ERC-20 allowance that resets every period (kit `Erc20PeriodTransfer`). Good for subscriptions and DCA.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`tokenAddress` — ERC-20 contract.",
          "`periodAmount` — maximum spend per period, in base units.",
          "`periodDuration` — period length in seconds.",
          "`startDate` — optional Unix seconds; defaults to now.",
          "`justification` — optional human-readable reason shown to the user.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `await proxy.ethereum.request({
  method: "wallet_requestExecutionPermissions",
  params: [{
    ...base,
    permission: {
      type: "erc20-token-periodic",
      isAdjustmentAllowed: true,
      data: { tokenAddress: usdc, periodAmount: "0x989680", periodDuration: 604800 },
    },
  }],
});`,
          },
        ],
      },
      {
        heading: "erc20-transfer-amount",
        level: 3,
        paragraphs: [
          "One lifetime cap on ERC-20 transfers (kit `Erc20TransferAmount`).",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`tokenAddress` — ERC-20 contract.",
          "`maxAmount` — total transferable amount, in base units.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "erc20-transfer-amount",
  isAdjustmentAllowed: true,
  data: { tokenAddress: usdc, maxAmount: "0x2faf080" }, // 50 USDC
}`,
          },
        ],
      },
      {
        heading: "erc20-streaming",
        level: 3,
        paragraphs: [
          "ERC-20 allowance that unlocks linearly over time, up to a cap (kit `Erc20Streaming`).",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`tokenAddress` — ERC-20 contract.",
          "`initialAmount` — amount available immediately.",
          "`maxAmount` — total cap.",
          "`amountPerSecond` — accrual rate, in base units per second.",
          "`startTime` — optional Unix seconds; defaults to now.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "erc20-streaming",
  isAdjustmentAllowed: true,
  data: {
    tokenAddress: usdc,
    initialAmount: "0xf4240", // 1 USDC up front
    maxAmount: "0x5f5e100", // 100 USDC cap
    amountPerSecond: "0x10", // 16 base units / second
  },
}`,
          },
        ],
      },
      {
        heading: "native-transfer-amount",
        level: 3,
        paragraphs: [
          "Lifetime cap on native token (ETH) transfers (kit `NativeTokenTransferAmount`).",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`maxAmount` — total transferable wei.",
          "`allowedCalldata` — optional `[{ startIndex, value }]` calldata constraints, **or** `exactCalldata` — optional `{ calldata }` (hex). Not both.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "native-transfer-amount",
  isAdjustmentAllowed: true,
  data: { maxAmount: "0x38d7ea4c68000" }, // 0.001 ETH
}`,
          },
        ],
      },
      {
        heading: "native-streaming",
        level: 3,
        paragraphs: [
          "Native token allowance that unlocks linearly over time (kit `NativeTokenStreaming`).",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`initialAmount`, `maxAmount`, `amountPerSecond` — in wei.",
          "`startTime` — optional Unix seconds; defaults to now.",
          "`allowedCalldata` or `exactCalldata` — optional, as for `native-transfer-amount`.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "native-streaming",
  isAdjustmentAllowed: true,
  data: { initialAmount: "0x0", maxAmount: "0x2386f26fc10000", amountPerSecond: "0x5af3107a4000" },
}`,
          },
        ],
      },
      {
        heading: "native-period-transfer",
        level: 3,
        paragraphs: [
          "Recurring native token allowance that resets every period (kit `NativeTokenPeriodTransfer`).",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`periodAmount` — maximum wei per period.",
          "`periodDuration` — period length in seconds.",
          "`startDate` — optional Unix seconds; defaults to now.",
          "`allowedCalldata` or `exactCalldata` — optional, as for `native-transfer-amount`.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "native-period-transfer",
  isAdjustmentAllowed: true,
  data: { periodAmount: "0x38d7ea4c68000", periodDuration: 86400 }, // 0.001 ETH / day
}`,
          },
        ],
      },
      {
        heading: "erc721-transfer",
        level: 3,
        paragraphs: [
          "Permission to transfer one specific NFT (kit `Erc721Transfer`).",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`tokenAddress` — ERC-721 contract.",
          "`tokenId` — token id (hex or decimal string).",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "erc721-transfer",
  isAdjustmentAllowed: false,
  data: { tokenAddress: nftContract, tokenId: "42" },
}`,
          },
        ],
      },
      {
        heading: "ownership-transfer",
        level: 3,
        paragraphs: [
          "Permission to call `transferOwnership` on one `Ownable` contract (kit `OwnershipTransfer`).",
        ],
        bulletsBeforeCode: true,
        bullets: ["`contractAddress` — the owned contract."],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "ownership-transfer",
  isAdjustmentAllowed: false,
  data: { contractAddress: ownedContract },
}`,
          },
        ],
      },
      {
        heading: "function-call",
        level: 3,
        paragraphs: [
          "Permission to call specific functions on specific contracts (kit `FunctionCall`). The most general scope — pair it with caveats.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`targets` — non-empty array of contract addresses.",
          "`selectors` — non-empty array of 4-byte function selectors.",
          "`maxValue` — optional maximum native value per call, in wei; defaults to `0`.",
          "`allowedCalldata` — optional `[{ startIndex, value }]`, **or** `exactCalldata` — optional `{ calldata }`. Not both.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "function-call",
  isAdjustmentAllowed: false,
  data: {
    targets: [vault],
    selectors: ["0xb6b55f25"], // deposit(uint256)
  },
}`,
          },
        ],
      },
      {
        heading: "lifi-swap-periodic",
        level: 3,
        paragraphs: [
          "Recurring [LI.FI](https://li.fi/) swap or bridge budget: the delegate may swap up to `periodAmount` of the input token per period, only into the pinned output asset and recipient, and only with a quote signed by `quoteSigner`. Backed by `LiFiSwapEnforcer`.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`lifiDiamond` — LI.FI Diamond contract (the only allowed call target).",
          "`tokenAddress` — input token (ERC-20 address, or the zero address for native).",
          "`outputAssetId` — 32-byte output asset id (left-padded token address, or `bytes32(0)` for native).",
          "`outputRecipient` — 32-byte recipient (left-padded EVM address, or a non-EVM receiver).",
          "`destinationChainId` — destination chain id (same chain for a plain swap).",
          "`quoteSigner` — address whose signature over each quote the enforcer requires.",
          "`periodAmount`, `periodDuration` — per-period input budget and period length in seconds.",
          "`startDate` — optional Unix seconds; defaults to now. `slippageBps` — optional, defaults to `50`.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "lifi-swap-periodic",
  isAdjustmentAllowed: true,
  data: {
    lifiDiamond,
    tokenAddress: usdc,
    outputAssetId: pad(weth, { size: 32 }), // viem pad
    outputRecipient: pad(account, { size: 32 }),
    destinationChainId: "8453",
    quoteSigner,
    periodAmount: "0x989680",
    periodDuration: 604800,
    slippageBps: 50,
  },
}`,
          },
        ],
        notes: [
          "**1Shot wallet only.** Available only on chains where the [LiFiSwapEnforcer](https://github.com/1Shot-API/delegation-framework/blob/main/src/enforcers/LiFiSwapEnforcer.sol) is deployed (Arc, Base, and Ethereum mainnet today). See [1Shot custom enforcers](#1shot-custom-enforcers).",
        ],
      },
      {
        heading: "lifi-swap-approve",
        level: 3,
        paragraphs: [
          "One-time onboarding permission that lets the delegate call ERC-20 `approve(spender, …)` on the input token, so LI.FI can pull funds for `lifi-swap-periodic` swaps. It is built from stock kit enforcers (`allowedTargets`, `allowedMethods`, `allowedCalldata`, `valueLte`).",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`tokenAddress` — the ERC-20 to approve.",
          "`spender` — the LI.FI Diamond.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `permission: {
  type: "lifi-swap-approve",
  isAdjustmentAllowed: false,
  data: { tokenAddress: usdc, spender: lifiDiamond },
}`,
          },
        ],
        notes: [
          "**1Shot wallet only**, on the same chains as `lifi-swap-periodic`. Send it as its **own request entry** — never combine it with `lifi-swap-periodic` in one delegation. You can still pass both entries in one `wallet_requestExecutionPermissions` call.",
        ],
      },
      {
        heading: "Adding caveats with the MetaMask Smart Accounts Kit",
        paragraphs: [
          "Every top-level scope can be narrowed further by appending caveats in `rules`. Each entry is `{ type, data }`. For each entry the wallet calls the kit's `createCaveatBuilder(environment).addCaveat(type, data)` and merges the result into `createDelegation({ scope, caveats })` — so `type` is a kit `CaveatType` name and `data` is that caveat's kit builder config, forwarded unchanged.",
          "Caveats only ever **restrict** a permission; a redemption must satisfy the scope and every appended caveat. Types outside `ruleTypes` are rejected before the user is asked to sign.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`timestamp` — `{ afterThreshold, beforeThreshold }` Unix seconds. Use it to give a permission an expiry.",
          "`redeemer` — `{ redeemers: [address] }`. Only these addresses may redeem.",
          "`limitedCalls` — `{ limit }`. Maximum number of redemptions.",
          "`allowedTargets` — `{ targets: [address] }`. Allowed call targets.",
          "`allowedMethods` — `{ selectors: [selector] }`. Allowed function selectors.",
          "`allowedCalldata` — `{ startIndex, value }`. Calldata must contain `value` at byte offset `startIndex`.",
          "`valueLte` — `{ maxValue }`. Maximum native value per call (kit type: `bigint`).",
          "`nonce` — `{ nonce }`. Ties the delegation to a nonce so it can be bulk-invalidated.",
          "`id` — `{ id }`. One-time id; delegations sharing an id are mutually exclusive.",
          "`chainlink-price-rule` — 1Shot custom caveat; see below.",
        ],
        codeBlocks: [
          {
            label: "Weekly USDC allowance that expires in 30 days, redeemable only by the relayer, at most 4 times",
            language: "typescript",
            code: `const now = Math.floor(Date.now() / 1000);

await proxy.ethereum.request({
  method: "wallet_requestExecutionPermissions",
  params: [{
    chainId: "0x2105",
    from: account,
    to: targetAddress,
    permission: {
      type: "erc20-token-periodic",
      isAdjustmentAllowed: true,
      data: { tokenAddress: usdc, periodAmount: "0x989680", periodDuration: 604800 },
    },
    rules: [
      { type: "timestamp", data: { afterThreshold: now, beforeThreshold: now + 30 * 86400 } },
      { type: "redeemer", data: { redeemers: [targetAddress] } },
      { type: "limitedCalls", data: { limit: 4 } },
    ],
  }],
});`,
          },
        ],
      },
      {
        heading: "chainlink-price-rule",
        level: 3,
        paragraphs: [
          "Gates redemption on a Chainlink price condition — for example \"only buy when ETH has dipped 5% within the last day\". Enforced on-chain by `ChainlinkPriceRuleEnforcer` (`0x4dAEbF9C5813EFF2606acD41BA25e57841e7cb75`); the wallet packs `data` into the enforcer's 68-byte terms.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "`priceFeed` — Chainlink USD feed proxy. Must be one of the wallet's hard-verified feeds (ETH/USD, BTC/USD, PAXG/USD on Ethereum; ETH/USD on Base); anything else is rejected before signing.",
          "`ruleKind` — `0` dip, `1` rise, `2` price at or above `triggerPrice`, `3` price at or below `triggerPrice`.",
          "`expectedDecimals` — must match the feed (8 for the supported feeds).",
          "`windowSeconds`, `thresholdBps` — for dip/rise: price moved at least `thresholdBps` (1–9999) within `windowSeconds`. Ignored for absolute rules.",
          "`triggerPrice` — for absolute rules: price in feed units as a decimal string (`\"300000000000\"` = $3,000 at 8 decimals). Use `\"0\"` for dip/rise.",
          "`maxStaleSeconds` — reject feed answers older than this.",
          "`minGapSeconds` — minimum seconds between redemptions.",
        ],
        codeBlocks: [
          {
            label: "Weekly allowance that only fires after a 5% ETH dip",
            language: "typescript",
            code: `rules: [
  {
    type: "chainlink-price-rule",
    data: {
      priceFeed: "0x71041dddad3595f9ced3dccfbe3d1f4b0a16bb70", // ETH/USD (Base)
      ruleKind: 0, // dip
      expectedDecimals: 8,
      windowSeconds: 86400,
      thresholdBps: 500,
      maxStaleSeconds: 3600,
      minGapSeconds: 86400,
      triggerPrice: "0",
    },
  },
]`,
          },
        ],
        notes: [
          "**1Shot wallet only.** The enforcer lives in the [1Shot-API/delegation-framework](https://github.com/1Shot-API/delegation-framework/blob/main/src/enforcers/ChainlinkPriceRuleEnforcer.sol) fork, not the upstream kit. For dip/rise rules the redeemer passes `abi.encode(uint80 referenceRoundId)` as the caveat `args` at redemption time.",
        ],
      },
      {
        heading: "Inspect the signed delegation",
        paragraphs: [
          "`context` is the ABI-encoded `Delegation[]` the user signed. Decode it with the kit to check the delegate, scope enforcers, and appended caveats before you store or redeem it.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `import { decodeDelegations } from "@metamask/smart-accounts-kit/utils";

const [delegation] = decodeDelegations(granted.context);
delegation.delegate; // === targetAddress
delegation.caveats; // scope enforcers followed by your appended rules`,
          },
        ],
        trailParagraphs: [
          "The relayer's `permissionContext` expects JSON delegation objects, not this hex. Decode first, then convert with a `toRelayerJson()` helper — see [Public Relayer: Permission Context](/docs/relayer/get-started/permission-context).",
        ],
      },
      {
        heading: "List and revoke",
        paragraphs: [
          "`wallet_getGrantedExecutionPermissions` returns every grant in the user's wallet vault. To revoke grants your Host created, call the `requestCancelDelegations` host RPC with their `context` values; the wallet shows a cancel confirmation and submits `disableDelegation` on-chain through the relayer (one fee for the whole batch). The user can also skip the on-chain step and only remove the grant from the wallet.",
        ],
        codeBlocks: [
          {
            language: "typescript",
            code: `const grants = await proxy.ethereum.request({
  method: "wallet_getGrantedExecutionPermissions",
});

const { transactionHashes } = await proxy.rpc("requestCancelDelegations", {
  permissionContexts: [granted.context],
});
// transactionHashes === null when the user removed the grant without an on-chain cancel`,
          },
        ],
        notes: [
          "A Host can only cancel permissions that were granted to its own domain.",
        ],
      },
      {
        heading: "1Shot custom enforcers",
        paragraphs: [
          "Two capabilities on this page are **only available in the 1Shot wallet**. Their enforcers are not part of the upstream MetaMask Delegation Framework; they live in the 1Shot API fork, [1Shot-API/delegation-framework](https://github.com/1Shot-API/delegation-framework), which you can read and audit.",
        ],
        bulletsBeforeCode: true,
        bullets: [
          "**`lifi-swap-periodic`** — [LiFiSwapEnforcer.sol](https://github.com/1Shot-API/delegation-framework/blob/main/src/enforcers/LiFiSwapEnforcer.sol) with [LiFiSwapQuoteLib.sol](https://github.com/1Shot-API/delegation-framework/blob/main/src/libraries/LiFiSwapQuoteLib.sol). Deployed as an upgradeable proxy at `0x29fcBBa852439616c4D614A2fa6411E42b760153` on Arc, Base, and Ethereum mainnet.",
          "**`chainlink-price-rule`** — [ChainlinkPriceRuleEnforcer.sol](https://github.com/1Shot-API/delegation-framework/blob/main/src/enforcers/ChainlinkPriceRuleEnforcer.sol) with [ChainlinkPriceRuleLib.sol](https://github.com/1Shot-API/delegation-framework/blob/main/src/libraries/ChainlinkPriceRuleLib.sol). Deployed at `0x4dAEbF9C5813EFF2606acD41BA25e57841e7cb75`.",
          "**`lifi-swap-approve`** uses only stock kit enforcers; it is a companion grant for LI.FI swaps, not a custom enforcer.",
        ],
        trailParagraphs: [
          "All other permission types and caveats are standard [MetaMask Smart Accounts Kit](https://docs.metamask.io/smart-accounts-kit/) scopes and caveats, so delegations that use only those work with any kit-compatible redeemer.",
        ],
      },
      {
        heading: "Redeem and test",
        paragraphs: [
          "Redeem grants by submitting the delegation plus the call you want to make to the relayer with `relayer_send7710Transaction`. The [wallet playground](/playground) **Delegations** tab discovers supported types, builds each request, and grants through the hosted wallet so you can inspect the response.",
        ],
        cards: [
          {
            title: "Wallet playground",
            description:
              "Discover, configure, and grant EIP-7715 permissions against the hosted 1Shot Wallet.",
            href: "/playground",
          },
          {
            title: "Public Relayer: Permission Context",
            description:
              "Format signed delegations for relayer redemption.",
            href: "/docs/relayer/get-started/permission-context",
          },
          {
            title: "Gas Abstraction (EIP-7710)",
            description:
              "Fee-first executions and delegated sends through the relayer.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
        ],
      },
    ],
  },
  "/docs/quickstarts/gas-sponsorship-eip7710": {
    title: "Quickstart: Gas Abstraction (EIP-7710)",
    description:
      "Run a minimal EIP-7710 gas abstraction flow through the permissionless Public Relayer — fee-first executions, delegation signing, and JSON-RPC send.",
    category: "Quickstart",
    descriptionEmphasisLines: [
      {
        label: "Mainnet",
        text: "https://relayer.1shotapi.com/relayers",
        href: "https://relayer.1shotapi.com/relayers",
      },
      {
        label: "Testnet",
        text: "https://relayer.1shotapi.dev/relayers",
        href: "https://relayer.1shotapi.dev/relayers",
      },
    ],
    sections: [
      {
        heading: "Environments and endpoints",
        paragraphs: [
          "The Public Relayer has two JSON-RPC endpoints. Chain selection happens via `relayer_getCapabilities` params — not via a path on the URL.",
          "ERC-7710 gas abstraction uses the **permissionless Public Relayer JSON-RPC** (`relayer_*` methods). The authenticated **Dev Platform REST API** is a separate surface with different method names — do not mix them. See [Dev Platform: Get Started](/docs/dev-platform/get-started/overview) for REST integration.",
        ],
        bullets: [
          "**Production** — `https://relayer.1shotapi.com/relayers` — mainnet chains (Ethereum 1, Base 8453, …). Use for production mainnet flows.",
          "**Development** — `https://relayer.1shotapi.dev/relayers` — testnet chains: Base Sepolia (84532, recommended), Ethereum Sepolia (11155111). Use for development and CI scripts.",
          "See [Supported Networks](/docs/relayer/get-started/overview) for the full chain matrix.",
        ],
      },
      {
        heading: "Critical integration rules",
        orderedBullets: [
          "**`targetAddress` is the delegation `to`** — fetch from `relayer_getCapabilities`; the leaf delegation `delegate` must equal `targetAddress`. Any mismatch causes silent redemption failure.",
          "**`permissionContext` is relayer JSON, not ABI hex** — pass signed delegation objects via `toRelayerJson()`; do **not** use `encodeDelegations()` output. See [Permission Context](/docs/relayer/get-started/permission-context).",
          "**Fee execution must be in `executions`** — include an in-band ERC-20 `transfer` to `feeCollector` as `executions[0]`, then your work call as `executions[1]`, both in one redemption bundle.",
          "**`authorizationList`** — optional top-level param on send; at most **one** entry; required for first-use EIP-7702 upgrade; omit for browser EIP-7715 wallet flows.",
          "**Quote expiry (~30s)** — if signing takes too long, re-fetch fee/estimate `context`, update fee amount if needed, re-sign, and send immediately.",
          "**Fee slippage buffer** — quote the real call with Step 2 Option B (zero signature) before the user signs, then lock the price with Step 2 Option C immediately before send. `relayer_getFeeData` is only a rough quote before the call exists; if you use it, set `feeAmount = max(estimated, minFee) + buffer`. Both estimate and `relayer_getFeeData` return a `context` value that locks the quoted price for about 30 seconds. Return that `context` verbatim on `relayer_send7710Transaction`.",
          "**`delegationSecret` (recommended)** — pass the same app-level secret (10–1024 chars) on every send to bind delegations to your integration. Omit on estimate. See [Permission Context: delegationSecret](/docs/relayer/get-started/permission-context).",
        ],
      },
      {
        heading: "Complete runnable example",
        paragraphs: [
          "The [First JSON-RPC Call](/docs/relayer/get-started/first-json-rpc-call) page embeds full TypeScript examples that default to the dev relayer and Base Sepolia. Source: `/examples/relayer-first-json-rpc-call.ts`.",
        ],
        codeBlocks: [
          {
            label: "Minimal send shape (fee transfer first, then work)",
            language: "javascript",
            code: `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "relayer_send7710Transaction",
  "params": {
    "chainId": "8453",
    "context": "<context from relayer_getFeeData or estimate>",
    "destinationUrl": "https://my-app.example.com/relayer-webhook",
    "delegationSecret": "ChooseYourOwnSecretValueAndReuseItButDon'tRevealIt",
    "transactions": [{
      "permissionContext": [{
        "delegate": "<targetAddress>",
        "delegator": "<smart account>",
        "authority": "0x0000000000000000000000000000000000000000000000000000000000000000",
        "caveats": [],
        "salt": "<fresh 32-byte hex>",
        "signature": "<hex>"
      }],
      "executions": [
        { "target": "<erc20>", "value": "0", "data": "<fee transfer to feeCollector>" },
        { "target": "<work contract>", "value": "0", "data": "<work calldata>" }
      ]
    }]
  }
}`,
          },
        ],
        notes: [
          "**Optional webhook callback:** Include `destinationUrl` in your send request (as in the example above) to receive real-time status pushes from the relayer instead of polling `relayer_getStatus`. See [Public Relayer: Webhooks](/docs/relayer/get-started/webhooks) for payload shape, JWKS verification, and example payloads.",
        ],
      },
      {
        heading: "Why Use the 1Shot Public Relayer",
        paragraphs: [
          "The 1Shot public relayer provides intent execution infrastructure with gas abstraction in a single permissionless solution with no signup, no business account, and no tier-managed overhead. You can integrate directly over JSON-RPC and ship immediately.",
          "To pay for execution, include a stablecoin `transfer` in the submitted bundle using one of the relayer's accepted tokens. If the fee token sits on a different network than the work transaction, you can pay gas on one chain and still execute work on the target chain. The 1Shot relayer gives you a stable, highly-available delegate address to grant execution permissions to so your app or agent doesn't have to manage its own delegate key just to handle intents.",
          "The relayer is built for enterprise-scale traffic, so when usage spikes you don't need to upgrade plans or pre-fund infrastructure like a paymaster. 1Shot handles operational capacity so your team can focus on product growth.",
        ],
      },
      {
        heading: "What you need before starting",
        bullets: [
          "A target chain supported by the relayer and an accepted ERC-20 payment token for that chain.",
          "The correct relayer endpoint for your environment (mainnet → `.com`, testnet → `.dev`).",
          "A signer that can produce EIP-7702 authorization and delegation signatures (commonly via `@metamask/smart-accounts-kit`).",
          "A transaction intent to execute (token transfer, app action, or contract call). Quote its fee with Step 2 Option B before asking the user to sign.",
          "A webhook endpoint (`destinationUrl`) if you want near real-time status updates without polling.",
        ],
      },
      {
        heading: "Step 1: Discover relayer capabilities",
        paragraphs: [
          "Call `relayer_getCapabilities` first. Use this response as source-of-truth for chain support, accepted payment tokens, `feeCollector`, and `targetAddress`.",
        ],
        bullets: [
          "Do not hardcode payment tokens; pick from the returned token list for the selected chain.",
          "Use the returned `targetAddress` as the delegation `to` address and as the leaf `delegate` in `permissionContext`. If this does not match, redemption will fail silently.",
          "Cache capabilities for the session and refresh periodically.",
          "If capabilities return empty `{}` for a chain (reported on Base mainnet), verify endpoint/chain pairing or fall back to `relayer_getFeeData` to confirm support.",
        ],
      },
      {
        heading: "Step 2 (Option A): Quote fee and lock context",
        paragraphs: [
          "Use `relayer_getFeeData` when the call does not exist yet and you only need a rough fee. Once you know the calldata, quote with Step 2 Option B instead of converting a gas guess through `rate`.",
          "Call `relayer_getFeeData` with `(chainId, paymentToken)`.",
          "This returns `gasPrice`, `rate`, `minFee`, `expiry`, and `context`. Pass the exact `context` into your send call to lock the quote during its validity window.",
        ],
        bullets: [
          "Estimate execution gas and convert native gas cost to payment-token amount using `rate`.",
          "Apply the floor: `feeAmount = max(convertedFee, minFee)`. Add a slippage buffer if signing may take more than a few seconds.",
          "Treat quotes past `expiry` as stale and fetch a fresh quote before signing/submitting.",
          "The `decimals` field in token data may arrive as a number or string — normalize defensively before arithmetic.",
        ],
      },
      {
        heading: "Step 2 (Option B): Quote before the user signs",
        paragraphs: [
          "Call `relayer_estimate7710Transaction` (or `relayer_estimate7710TransactionMultichain`) with the same payload you will send, and set every delegation `signature` to 65 zero bytes. The relayer applies an estimate-only state override so the signature check passes and the real call is metered. See [eth_estimateGas state overrides](/blog/eth-estimategas-state-overrides) for how that works.",
          "Build the bundle you will send: caveats, salt, delegate (`targetAddress`), the user's call, and an ERC-20 `transfer` to `feeCollector`. The fee is not known yet, so use a seed amount of at least `minFee` in that transfer.",
        ],
        codeBlocks: [
          {
            label: "65-byte zero signature (estimate only)",
            language: "javascript",
            code: "0x0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
          },
        ],
        bullets: [
          "Empty (`\"\"`) and 32-byte zero signatures are accepted and come in low, because they skip `ecrecover`. Use the 65-byte value.",
          "Every delegation in the request is a placeholder, or every one is real. Mixed requests are rejected.",
          "Token balances are not overridden. An underfunded account fails the quote.",
          "`relayer_send7710Transaction` rejects a zero signature. Omit `delegationSecret` on the estimate.",
          "Read `success`, `requiredPaymentAmount`, and `gasUsed`. Set the fee transfer to `requiredPaymentAmount`, then the user signs that delegation once.",
          "First EIP-7702 upgrade: `authorizationList` may use the real address, chain id, and nonce with zero `r`/`s` and `yParity` `0`. The relayer does not simulate that tuple and adds 40,100 gas when the account has no delegation code. Send still requires a real authorization. Details are in the [state overrides post](/blog/eth-estimategas-state-overrides).",
        ],
        orderedBullets: [
          "POST the estimate with the seed fee and the 65-byte zero signature.",
          "If `success === false`, fix the bundle from `error` (missing payment, below minFee, insufficient balance, simulation revert).",
          "Set the fee transfer to `requiredPaymentAmount` and have the user sign once.",
          "Run Step 2 Option C with that real signature, then send its `context`.",
        ],
      },
      {
        heading: "Step 2 (Option C): Estimate fee from a signed bundle",
        paragraphs: [
          "Once the user has signed, call the matching estimate method **immediately before submission**. Use the same `params` shape as send; omit `context` on the request. Optional `taskId`, `destinationUrl`, and `memo` are ignored for pricing.",
        ],
        bullets: [
          "Same chain fee + work execution → `relayer_estimate7710Transaction`.",
          "Fee on chain A and work on chain B (or atomic multi-chain batch) → `relayer_estimate7710TransactionMultichain`.",
          "`success` — check before send; validation and simulation failures return `error` in the result body (not always a JSON-RPC error).",
          "`requiredPaymentAmount` — fee in payment-token atoms, floored at chain/token `minFee`.",
          "`gasUsed` — map of chain id → summed gas units (decimal strings). Do not call `.toString()` on the object — iterate keys.",
          "`context` — signed price-lock quote for single-chain send; pass as `params.context` on send.",
          "`contextByChainId` — per-chain signed quotes for multichain send; set `params[i].context = contextByChainId[params[i].chainId]`.",
        ],
        orderedBullets: [
          "POST estimate with the current bundle (mock fee execution ≥ `minFee`).",
          "If `success === false`, fix the bundle from `error` (missing payment, below minFee, simulation revert, invalid delegation).",
          "If `requiredPaymentAmount` differs from the fee in the signed delegation, update the fee execution and delegation scope, then re-sign and re-estimate. After an Option B quote this is a confirmation; re-sign only if this estimate changes the fee again.",
          "Send immediately with the returned `context` / `contextByChainId` to lock the quote (~30 seconds).",
        ],
        trailParagraphs: [
          "Send the `context` from this signed estimate. Reserve Step 2 (Option A) `relayer_getFeeData` for rough quotes before the call exists, and Step 2 (Option B) for the fee shown before the user signs.",
        ],
      },
      {
        heading: "Step 3: Build and send the transaction bundle",
        paragraphs: [
          "Use `relayer_send7710Transaction` for same-chain fee + execution, or `relayer_send7710TransactionMultichain` when fee payment and execution happen across chains.",
          "The send payload nests signed delegations and encoded calls under `transactions[{ permissionContext, executions }]`.",
        ],
        bullets: [
          "Initialize a `7702StatelessDelegator` smart account representation for the signer.",
          "Browser EIP-7715 flow: the wallet handles EIP-7702 upgrade and authorization; do not add `authorizationList` to the relayer payload. Local/script signers may include one `authorizationList` entry on first use.",
          "Create and sign a delegation scoped to required actions and amounts (fee transfer plus work call). Set `to: targetAddress` in `createDelegation()`.",
          "Build `executions` with fee transfer to `feeCollector` **first**, then the work call. See [Permission Context](/docs/relayer/get-started/permission-context).",
          "Submit `transactions` with `permissionContext` (relayer JSON delegations) and encoded `executions`; include the signed `context` from Step 2 (Option C) (`result.context` or `result.contextByChainId[chainId]`). Use Step 2 (Option B) for the fee shown before signing, and Step 2 (Option A) `relayer_getFeeData` only when the call does not exist yet.",
          "Include `delegationSecret` on send (same value for all submissions from your app; omit on estimate) to prevent third parties from replaying delegations copied from chain data. See [Permission Context](/docs/relayer/get-started/permission-context).",
          "Prefer setting `destinationUrl` so relayer status is pushed to you instead of polled.",
        ],
      },
      {
        heading: "Step 4: Track execution to terminal state",
        paragraphs: [
          "Submission returns `TaskId` (or `TaskId[]` for multichain). Track each task until terminal success/failure.",
          "Treat **Confirmed (status 200)** via webhook or `relayer_getStatus` as the public boundary for success/paid wording.",
        ],
        bullets: [
          "Preferred path: receive signed webhook events at `destinationUrl` and verify Ed25519 signatures against relayer JWKS. See [Public Relayer: Webhooks](/docs/relayer/get-started/webhooks).",
          "Polling fallback: call `relayer_getStatus` with `{ id, logs }` every 2–3 seconds until terminal.",
          "Status codes are numeric: **100** Pending (non-terminal), **110** Submitted (non-terminal, may include top-level `hash`), **200** Confirmed (terminal — use `receipt.transactionHash`), **400** Rejected (terminal, `message`), **500** Reverted (terminal, `data`).",
          "On Confirmed, `receipt.blockHash` and `receipt.blockNumber` may be unset; **`receipt.transactionHash` is authoritative**.",
        ],
      },
      {
        heading: "Implementation checklist",
        bullets: [
          "Match relayer endpoint to environment: `.com` for mainnet, `.dev` for Sepolia/Base Sepolia.",
          "Always use fresh delegation salt values to avoid replay collisions.",
          "Serialize bigint/byte values to JSON-safe hex before sending JSON-RPC payloads.",
          "Scope permissions narrowly (amount, token, target function) and avoid overbroad allowances.",
          "Use webhooks in production for scale, and verify each event signature before accepting state transitions.",
          "Reuse one `delegationSecret` per integration on every send; store it server-side, never in client-visible code or on-chain.",
          "Log task IDs and terminal outcomes with enough context for support/debugging.",
        ],
      },
      {
        heading: "Use the skill to accelerate implementation",
        bullets: [
          "Install: `npx skills add 1Shot-API/skills/public-relayer`",
          "Prompt your coding agent with concrete outcomes: capabilities fetch, fee lock flow, signed send call, and webhook verification.",
          "For non-custodial client wallets, combine with `1shot-wallet` and embed the hosted wallet via OWSProxy (Host → Branding → Signing).",
        ],
      },
    ],
  },
  "/docs/skills": {
    title: "Skills",
    description:
      "Agent-first implementation playbook for the installed 1Shot skills: `public-relayer`, `1shot-wallet`, and `1shot-api`.",
    category: "Skills",
    sections: [
      {
        heading: "What this page is for",
        paragraphs: [
          "Use this page to choose the right 1Shot skill for your task, install it quickly, and hand your coding agent a prompt that produces implementation-ready output.",
          "These skills are designed to reduce guesswork by bundling proven architecture decisions, required configuration, and common failure modes.",
        ],
      },
      {
        heading: "Installed skills in this project",
        bullets: [
          "`1shot-api` — TypeScript integrations for server wallets, smart contracts, transaction execution, webhooks, and x402 facilitator.",
          "`1shot-wallet` — embed the 1Shot Wallet (`wallet.1shotapi.com`) with `@1shotapi/ows-provider`, OWSProxy, EIP-1193, credentials, and `configure` theming.",
        ],
      },
      {
        heading: "Install commands",
        paragraphs: [
          "Use these commands in a coding-agent session to ensure the right context is loaded before implementation begins.",
        ],
        bullets: [
          "`npx skills add 1Shot-API/skills/1shot-api`",
          "`npx skills add 1Shot-API/skills/1shot-wallet`",
          "If both are needed, install both and scope each prompt to one objective at a time.",
        ],
      },
      {
        heading: "When to use `1shot-api`",
        paragraphs: [
          "Use this skill when your build goal is API-driven backend or full-stack integration with the 1Shot platform.",
        ],
        bullets: [
          "Server wallet creation/management and transaction signing flows",
          "Smart contract reads/writes/simulation/event workflows",
          "Transaction execution and delegated execution patterns",
          "Webhook verification and operational event handling",
          "x402 facilitator setup and payment integration",
          "1Shot API MCP server setup for account configuration inside the IDE",
        ],
      },
      {
        heading: "When to use `1shot-wallet`",
        paragraphs: [
          "Use this skill when embedding the hosted 1Shot Wallet in your app without building a wallet from scratch.",
        ],
        bullets: [
          "`OWSProxy.create` and EIP-1193 `eth_requestAccounts` from your Host Layer",
          "`configure` theming and copy overrides for the Branding Layer",
          "Host-driven flyout via `showWallet` / `hideWallet`",
          "Credentials RPC (OID4 offer/present) when enabled in the wallet",
          "Local dev / HTTPS secure-context notes for passkey ceremonies",
          "Hard rule: never embed the Signing Layer from the Host (Host → Branding → Signing only)",
        ],
      },
      {
        heading: "Use both skills together when",
        paragraphs: [
          "Many production apps combine browser wallet UX with backend execution/payment systems. In those cases, chain the skills in sequence rather than mixing concerns in one large prompt.",
        ],
        bullets: [
          "Step 1: use `1shot-wallet` for embedded wallet integration and client security boundary.",
          "Step 2: use `1shot-api` for API integration, relay/execution flows, and webhooks.",
          "Step 3: ask for end-to-end validation checks that cross iframe + backend boundaries.",
        ],
      },
      {
        heading: "Prompting patterns that work best",
        bullets: [
          "Specify one primary outcome per prompt (for example: \"implement server wallet creation API route\").",
          "Include constraints early: runtime, framework, network, custody model, and security requirements.",
          "Ask for explicit deliverables: plan, code, config/env vars, validation checks, risks/TODOs.",
          "After each milestone, prompt for integration of the next layer instead of asking for everything at once.",
        ],
      },
      {
        heading: "Production safety checks",
        bullets: [
          "Never log PRF output or derived private keys.",
          "Keep signing key material inside iframe/client boundary; server handles challenge + verification only.",
          "Preserve user-gesture requirements for WebAuthn calls (especially cross-frame flows).",
          "Implement retry policy by error class (`RequestError`, validation errors, signature errors) for API flows.",
          "Ship recovery before launch for passkey-based wallets.",
        ],
      },
      {
        heading: "Machine-readable sources",
        paragraphs: [
          "For automation and agent retrieval, use these endpoints first before relying on scraped UI text.",
        ],
        bullets: [
          "`/.well-known/skills/index.json`",
          "`/.well-known/skills/1shot-api/SKILL.md`",
          "`/.well-known/skills/1shot-wallet/SKILL.md`",
        ],
      },
      {
        heading: "Quick prompt templates",
        bullets: [
          "`Use the 1shot-api skill to implement server wallet creation + execute transaction endpoint in TypeScript. Return: Plan, Code, Config, Validation, Risks.`",
          "`Use the 1shot-wallet skill to embed wallet.1shotapi.com in my app with OWSProxy, configure theming, and eth_requestAccounts.`",
          "`First apply 1shot-wallet for embedded wallet integration, then apply 1shot-api for backend execution and webhook verification. Keep each phase in separate commits.`",
        ],
      },
    ],
  },
  "/docs/api-reference/dev-platform": {
    title: "Dev Platform API Reference",
    description:
      "OpenAPI reference for the authenticated 1Shot Dev Platform — server wallets, smart contract methods, authentication, webhooks, and x402 facilitation.",
    category: "API Reference",
    sections: [],
  },
  "/docs/api-reference/public-relayer": {
    title: "Public Relayer API Reference",
    description:
      "OpenRPC-based reference for the permissionless public relayer JSON-RPC surface (POST /relayers on the spec’s server entry). See Supported Networks for the mainnet vs testnet endpoint matrix and the Gas Abstraction quickstart for integration rules.",
    category: "API Reference",
    sections: [
      {
        heading: "Before you integrate",
        paragraphs: [
          "The Public Relayer has two endpoints: production mainnet chains, including Solana (`solana:mainnet`), use `https://relayer.1shotapi.com/relayers`; testnet chains (Base Sepolia, Ethereum Sepolia, Solana devnet `solana:devnet`) use `https://relayer.1shotapi.dev/relayers`. Chain selection is via method params, not the URL path.",
        ],
        cards: [
          {
            title: "Supported Networks",
            description: "Mainnet and testnet chain matrix with relayer URLs.",
            href: "/docs/relayer/get-started/overview",
          },
          {
            title: "Solana Sponsorship",
            description: "Sponsored Solana methods on the same JSON-RPC endpoint.",
            href: "/docs/relayer/get-started/solana",
          },
          {
            title: "Gas Abstraction Quickstart",
            description: "End-to-end EIP-7710 flow with critical integration rules.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
          },
        ],
      },
    ],
    descriptionEmphasisLines: [
      {
        label: "Mainnet",
        text: "https://relayer.1shotapi.com/relayers",
        href: "https://relayer.1shotapi.com/relayers",
      },
      {
        label: "Testnet",
        text: "https://relayer.1shotapi.dev/relayers",
        href: "https://relayer.1shotapi.dev/relayers",
      },
    ],
  },
  "/docs/tutorials": {
    title: "Tutorials",
    description:
      "Guided integration walkthroughs that combine 1Shot Wallet, the Public Relayer, and Dev Platform — from gas abstraction to end-to-end checkout flows.",
    category: "Tutorial",
    sections: [
      {
        heading: "Featured tutorials",
        paragraphs: [
          "Use these walkthroughs for guided, end-to-end implementations that combine multiple docs surfaces.",
        ],
        cards: [
          {
            title: "Gas Abstraction Walkthrough",
            description:
              "Watch a full walkthrough of relayer-based gas abstraction and follow implementation guidance.",
            href: "/docs/tutorials/gas-abstraction-walkthrough",
          },
        ],
      },
    ],
  },
  "/docs/tutorials/gas-abstraction-walkthrough": {
    title: "Tutorial: Gas Abstraction Walkthrough",
    description:
      "Video walkthrough and implementation guide for gas abstraction with the 1Shot Public Relayer — EIP-7710 delegations, fee payments, and JSON-RPC send.",
    category: "Tutorial",
    sections: [
      {
        heading: "Watch the walkthrough",
        paragraphs: [
          "This tutorial video walks through the end-to-end gas abstraction flow and how to structure your integration.",
        ],
        videoEmbeds: [
          {
            src: "https://www.youtube.com/embed/tAiN76jsGR8",
            title: "Gas Abstraction Walkthrough",
            className: "w-full aspect-video rounded-xl border border-slate-200",
          },
        ],
      },
    ],
  },
  "/docs/tutorials/passkey-wallet-with-gas-sponsorship": {
    title: "Tutorial: Passkey Wallet + Gas Abstraction",
    description:
      "Combine WebAuthn PRF wallet architecture with relayer-based gas sponsorship.",
    draft: true,
    category: "Tutorial",
    sections: [
      {
        heading: "Goal",
        paragraphs: [
          "Show how to wire passkey-derived wallets into an EIP-7702 sponsorship flow for first-transaction UX.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Prerequisites and architecture diagram",
          "Wallet integration steps",
          "Relayer integration steps",
          "Security and recovery checks",
        ],
      },
    ],
  },
  "/docs/tutorials/agent-permission-execution": {
    title: "Tutorial: Agent Permission + Execution",
    description: "Build an agentic execution flow with signed permission contexts.",
    draft: true,
    category: "Tutorial",
    sections: [
      {
        heading: "Goal",
        paragraphs: [
          "Demonstrate user-signed permission scopes and bounded AI execution paths.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Permission issuance flow",
          "Execution path via relayer/API",
          "Guardrails and revocation model",
          "Auditability and logging",
        ],
      },
    ],
  },
  "/docs/tutorials/end-to-end-checkout": {
    title: "Tutorial: End-to-End Checkout",
    description: "Build a complete checkout flow with wallet, permissions, and payment facilitation.",
    draft: true,
    category: "Tutorial",
    sections: [
      {
        heading: "Goal",
        paragraphs: [
          "Walk through an end-to-end checkout implementation from user action to onchain settlement.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "System components and sequence diagram",
          "Checkout API interactions",
          "Error handling and fallback UX",
          "Production go-live checklist",
        ],
      },
    ],
  },
};

export const DOC_PATHS = Object.keys(DOC_PAGES);

/** Docs routes included in sitemaps (excludes draft stubs). */
export const DOC_INDEXABLE_PATHS = DOC_PATHS.filter(
  (path) => !DOC_PAGES[path]?.draft,
);

