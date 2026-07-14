export type DocSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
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
  /** Prose after `codeBlocks` (e.g. notes that refer to the sample above). */
  trailParagraphs?: string[];
};

export type DocDescriptionEmphasisLine = {
  label: string;
  text: string;
  href?: string;
};

export type DocPage = {
  title: string;
  description: string;
  category: string;
  sections: DocSection[];
  /** Optional labeled lines under the hero description (e.g. environment endpoints). */
  descriptionEmphasisLines?: DocDescriptionEmphasisLine[];
  /** Optional logo or illustration shown above the category label on the doc page. */
  heroImage?: { src: string; alt: string; className?: string };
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
      {
        label: "Gas Abstraction (EIP-7710)",
        href: "/docs/quickstarts/gas-sponsorship-eip7710",
      },
      { label: "Passkey Wallet (PRF)", href: "/docs/quickstarts/passkey-wallet-prf" },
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
        label: "Permission Context",
        href: "/docs/relayer/get-started/permission-context",
      },
      { label: "Error Handling", href: "/docs/relayer/get-started/error-handling" },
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
    title: "1ShotPay Integration",
    links: [
      { label: "1ShotPay: Overview", href: "/docs/1shotpay/overview" },
      {
        label: "Client-Side / iFrame Integration",
        href: "/docs/1shotpay/client-iframe",
      },
      {
        label: "Server-Side Pay Link Checkout",
        href: "/docs/1shotpay/server-pay-link-checkout",
      },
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
      "Implementation docs for 1Shot Dev Platform, Public Relayer, skills, and integration quickstarts.",
    category: "Documentation",
    sections: [
      {
        heading: "About these docs",
        paragraphs: [
          "This is the main entry point for implementation docs across Dev Platform, Public Relayer, and agent-first workflows.",
          "Use the paths below to jump directly to your build goal, then follow quick links for deeper reference pages.",
        ],
      },
      {
        heading: "How these docs are organized",
        bullets: [
          "Skills: implementation-first guidance optimized for coding agents.",
          "Quickstarts: short, executable paths from setup to first successful call.",
          "Public Relayer: permissionless JSON-RPC integration for gas sponsorship.",
          "Dev Platform: authenticated API onboarding and core product primitives.",
          "1ShotPay Integration: passkey iframe wallet and server-hosted pay links for stablecoin checkout.",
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
  "/docs/1shotpay/overview": {
    title: "1ShotPay: Overview",
    description: "",
    category: "1ShotPay Integration",
    heroImage: {
      src: "/1shotpay/1shotpay-logo-light.svg",
      alt: "1ShotPay",
      className: "w-full h-auto",
    },
    sections: [
      {
        heading: "1ShotPay",
        paragraphs: [
          "1ShotPay is a fully non-custodial consumer stablecoin wallet. It is fully web-based and does not require downloading an app or installing any software. You can create a free account at [1shotpay.com](https://1shotpay.com).",
          "There is no KYC or AML required to use 1ShotPay. Sign up on mobile or desktop in a few seconds by claiming a unique username and optionally backing up your account. You can fund your account from your USDC balance on Base network using any external Ethereum-compatible wallet. Alternatively, you can onramp from a debit card, Apple Pay or bank transfer with Coinbase Onramp by clicking the “Deposit” button on the home screen.",
        ],
      },
      {
        heading: "Use Cases",
        paragraphs: [
          "Any web application (including onchain apps built on 1Shot API) can leverage 1ShotPay as a meta-onboarding provider to enable users to sign up, fund accounts, checkout or pay for services without the need for expensive payment processors or waiting to get approved by onramp providers. Some key use cases include:",
        ],
        bullets: [
          "Cart checkout",
          "QR code payments",
          "Subscription payments",
          "In-app micro-transactions",
          "Agent Allowances for x402 tool calls",
        ],
      },
      {
        heading: "Device Requirements",
        figures: [
          {
            src: "/1shotpay/1shotpay-login.gif",
            alt: "1ShotPay login and passkey sign-in in the browser",
            className: "w-full rounded-xl border border-slate-200",
          },
        ],
        paragraphs: [
          "1ShotPay uses browser-based passkeys to secure user accounts. This means that it must be accessed in a passkey-enabled browser like Chrome, Firefox, Safari, etc. Webviews typically do not support passkey functionality. Additionally, the WebAuthn prf-extension must be available as it is required for key derivation.",
        ],
      },
      {
        heading: "Testing and Integration",
        paragraphs: [
          "You can test the embedded functionality of 1ShotPay on the [testbed page](https://client-sdk-testbed.1shotpay.com/). Additionally, you can see an example integration of client-side checkout with 1ShotPay in the [402xPress](https://402xpress.com) demo app.",
          "See the details for client-side, iframe-based integration or server-side, pay link-based integration:",
        ],
        cards: [
          {
            title: "Client-Side / iFrame Integration",
            description: "Request payments from users directly in your app.",
            href: "/docs/1shotpay/client-iframe",
          },
          {
            title: "Server-Side Pay Link Integration",
            description:
              "Redirect users to a pay link checkout page to complete payment.",
            href: "/docs/1shotpay/server-pay-link-checkout",
          },
        ],
      },
    ],
  },
  "/docs/1shotpay/client-iframe": {
    title: "Client-Side / iFrame Integration",
    description:
      "Embed the 1ShotPay stablecoin wallet in your site via an iframe so users can approve payments without leaving your page.",
    category: "1ShotPay Integration",
    sections: [
      {
        heading: "Introduction",
        figures: [
          {
            src: "/1shotpay/client-integration.gif",
            alt: "1ShotPay payment card embedded in a web page via the client SDK",
            className: "w-full rounded-xl border border-slate-200",
          },
        ],
        paragraphs: [
          "The client SDK lets you embed the 1ShotPay stablecoin wallet in your site via an iframe. When a user clicks a button (for example, “Pay with 1ShotPay”), a card opens and gives them the choice to approve or reject the payment—all without leaving your page.",
          "There are two key payment types:",
        ],
        bullets: [
          "Transfer with Authorization: The 1ShotPay wallet returns a signed EIP-3009 payload to the caller for relaying to the Base network.",
          "x402 Fetch: The caller can request a call to an x402-compatible API endpoint in which the 1ShotPay wallet will handle calling the endpoint from the iframe context.",
        ],
      },
      {
        heading: "Install",
        leadingCodeBlocks: [
          {
            code: "yarn add @1shotapi/1shotpay-client-sdk @1shotapi/1shotpay-common",
            language: "bash",
          },
        ],
        paragraphs: [
          "Import shared types (e.g. `BigNumberString`, `ELocale`, `EVMAccountAddress`, `UnixTimestamp`) from `@1shotapi/1shotpay-common` when you need them.",
        ],
      },
      {
        heading: "Quick start",
        codeBlocks: [
          {
            language: "javascript",
            code: `import { OneShotPayClient } from "@1shotapi/1shotpay-client-sdk";
import {
  BigNumberString,
  ELocale,
  EVMAccountAddress,
  UnixTimestamp,
} from "@1shotapi/1shotpay-common";

const wallet = new OneShotPayClient();

await wallet.initialize("Wallet", [], ELocale.English).match(
  () => undefined,
  (err) => {
    throw err;
  },
);

wallet.show();
wallet.hide();

const result = await wallet
  .getERC3009Signature(
    "Some recipient",
    EVMAccountAddress("0x..."),
    BigNumberString("1"),
    UnixTimestamp(1715222400),
    UnixTimestamp(1715222400),
  )
  .match(
    (ok) => ok,
    (err) => {
      throw err;
    },
  );`,
          },
        ],
      },
      {
        heading: "API overview",
        paragraphs: ["`OneShotPayClient` is the main class. Key methods:"],
        bullets: [
          "Lifecycle: `initialize()`, `getStatus()`",
          "Auth: `signIn()`, `signOut()`",
          "Account: `getAccountAddress()`",
          "Signatures: `getERC3009Signature()`, `getPermitSignature()`",
          "HTTP: `x402Fetch()`",
          "Visibility: `show()`, `hide()`, `getVisible()`",
        ],
      },
      {
        heading: "Visibility",
        bullets: [
          "`show()` / `hide()` control the iframe modal (the payment card).",
          "`getVisible()` returns whether the modal is currently shown.",
          "Use `show()` when the user clicks your “Pay with 1ShotPay” (or similar) button; use `hide()` when closing the UI or after the flow completes.",
        ],
      },
      {
        heading: "Iframe events",
        paragraphs: ["Listen for these events from the embedded iframe:"],
        bullets: [
          "`closeFrame` — The user closed the UI.",
          "`registrationRequired` — Open the registration URL in a new tab so the user can sign up for 1ShotPay.",
        ],
      },
      {
        heading: "See also",
        paragraphs: [
          "Testbed: Try the embedded 1ShotPay functionality at the [client SDK testbed](https://client-sdk-testbed.1shotpay.com/).",
          "Example app: See client-side checkout in the [402xPress](https://402xpress.com) demo.",
        ],
      },
    ],
  },
  "/docs/1shotpay/server-pay-link-checkout": {
    title: "Server-Side Pay Link Checkout",
    description:
      "For server-side integration, you give your server process the API key (and user ID) from your 1ShotPay account. The server can then generate pay links programmatically. The user clicks the payment link, which opens a payment page on 1ShotPay’s domain. After the user approves the payment, they are redirected back to a URL you supply.",
    category: "1ShotPay Integration",
    sections: [
      {
        heading: "Install",
        leadingCodeBlocks: [
          {
            code: "yarn add @1shotapi/1shotpay-server-sdk @1shotapi/1shotpay-common",
            language: "bash",
          },
        ],
        paragraphs: [
          "Import shared types (`UserId`, `DecimalAmount`, `AjaxError`, `PayLinkId`, etc.) from `@1shotapi/1shotpay-common` when you need them.",
        ],
      },
      {
        heading: "Quick start (minimal)",
        codeBlocks: [
          {
            language: "javascript",
            code: `import { DecimalAmount, UserId } from "@1shotapi/1shotpay-common";
import { OneShotPayServer } from "@1shotapi/1shotpay-server-sdk";

const server = new OneShotPayServer(
  UserId(process.env.ONESHOT_USER_ID ?? ""),
  process.env.ONESHOT_API_TOKEN ?? "",
);

// 1) Create a pay link
server
  .createPayLink(DecimalAmount(0.01), "Example checkout")
  // 2) Present the payLink.url to the user
  .andThen((payLink) => {
    console.log("Pay link:", payLink.url);

    // 3) Wait until it is paid (often in a background job)
    return server.waitForPayLinkPayment(payLink.id);
  })
  .match(
    (paidPayLink) => console.log("Paid!", paidPayLink),
    (err) => console.error("Payment failed:", err),
  );`,
          },
        ],
      },
      {
        heading: "Integration flow (high-level)",
        orderedBullets: [
          "Create a pay link with `createPayLink()`. This returns an `IPayLink` that includes a hosted checkout url.",
          "Present the link to the user — open in a new tab, show a QR code, redirect, or embed as you prefer.",
          "Wait for completion with `waitForPayLinkPayment()`. In production this is usually done outside the request/response thread (e.g. a background job or worker), so your HTTP route can return the pay link URL immediately while you keep monitoring for completion.",
        ],
      },
      {
        heading: "neverthrow (ResultAsync)",
        paragraphs: [
          "The server SDK uses neverthrow so success and error are values, not exceptions:",
        ],
        bullets: [
          "Methods generally return `ResultAsync<T, AjaxError>` instead of throwing.",
          "Handle results with `.map(...)`, `.andThen(...)`, and `.match(okFn, errFn)`.",
          "This keeps error handling explicit and composable, which is useful on the server for deterministic behavior and logging.",
        ],
      },
      {
        heading: "Branded types (type-safe primitives)",
        paragraphs: [
          "The shared package (`@1shotapi/1shotpay-common`) uses branded types for IDs, addresses, URLs, amounts, etc. They are normal runtime values (strings/numbers) tagged at the type level so you don’t pass the wrong kind of value into the API.",
          "Example:",
        ],
        codeBlocks: [
          {
            language: "javascript",
            code: `import {
  DecimalAmount,
  PayLinkId,
  URLString,
  UserId,
} from "@1shotapi/1shotpay-common";

const userId = UserId("123e4567-e89b-12d3-a456-426614174000");
const amount = DecimalAmount(0.01);
const payLinkId = PayLinkId("123e4567-e89b-12d3-a456-426614174000");
const mediaUrl = URLString("https://example.com/product.png");`,
          },
        ],
      },
      {
        heading: "resultAsyncToPromise() (async/await bridge)",
        paragraphs: [
          "If you prefer async/await over chaining, `@1shotapi/1shotpay-common` provides `resultAsyncToPromise()`. It turns a `ResultAsync<T, Error>` into a `Promise<T>` by throwing on error.",
        ],
        codeBlocks: [
          {
            language: "javascript",
            code: `import {
  DecimalAmount,
  UserId,
  resultAsyncToPromise,
} from "@1shotapi/1shotpay-common";
import { OneShotPayServer } from "@1shotapi/1shotpay-server-sdk";

const server = new OneShotPayServer(UserId("..."), "api-token");

const payLink = await resultAsyncToPromise(
  server.createPayLink(DecimalAmount(0.01), "Async/await checkout"),
);`,
          },
        ],
      },
      {
        heading: "OneShotPayServer API",
        paragraphs: [
          "`OneShotPayServer` is the main entry point for server integration.",
          "Authentication is maintained per instance: each instance caches and refreshes its M2M JWT as needed. Internally, your `userId` and `apiToken` are exchanged for a short-lived JWT (and refreshed before expiry). You usually don’t need to manage this unless you’re tuning instance lifetime.",
        ],
      },
      {
        heading: "Construction",
        codeBlocks: [
          {
            language: "javascript",
            code: `import { ELocale, UserId } from "@1shotapi/1shotpay-common";
import { OneShotPayServer } from "@1shotapi/1shotpay-server-sdk";

const server = new OneShotPayServer(
  UserId(process.env.ONESHOT_USER_ID ?? ""),
  process.env.ONESHOT_API_TOKEN ?? "",
  ELocale.English, // optional (default)
);`,
          },
        ],
        bullets: [
          "userId (`UserId`) — Your 1ShotPay user ID.",
          "apiToken (`string`) — Your 1ShotPay API token / client secret.",
          "locale (optional `ELocale`) — Used to build the hosted pay link URL (defaults to `ELocale.English`).",
        ],
      },
      {
        heading: "createPayLink(amount, description, options?)",
        paragraphs: [
          "Creates a new pay link and returns it (including its hosted checkout URL).",
        ],
        codeBlocks: [
          {
            language: "javascript",
            code: `import {
  DecimalAmount,
  UnixTimestamp,
  URLString,
  UserId,
} from "@1shotapi/1shotpay-common";
import { OneShotPayServer } from "@1shotapi/1shotpay-server-sdk";

const server = new OneShotPayServer(UserId("..."), "api-token");

server
  .createPayLink(DecimalAmount(0.03), "3Use Widget", {
    mediaUrl: URLString("https://example.com/widget.png"),
    reuseable: false,
    expirationTimestamp: UnixTimestamp(Math.floor(Date.now() / 1000) + 60 * 15),
    requestedPayerUserId: UserId("123e4567-e89b-12d3-a456-426614174000"),
    closeOnComplete: true,
  })
  .match(
    (payLink) => {
      console.log("Created pay link id:", payLink.id);
      console.log("Hosted URL:", payLink.url);
    },
    (err) => {
      console.error("createPayLink failed:", err);
    },
  );`,
          },
        ],
        trailParagraphs: [
          "The returned `IPayLink` has `.url` set to the hosted link for the locale you configured. `closeOnComplete: true` appends `?closeOnComplete=true` to the URL (useful for embedded flows).",
        ],
      },
      {
        heading: "getPayLink(payLinkId)",
        paragraphs: ["Fetches the current state of a pay link."],
        codeBlocks: [
          {
            language: "javascript",
            code: `import { PayLinkId, UserId } from "@1shotapi/1shotpay-common";
import { OneShotPayServer } from "@1shotapi/1shotpay-server-sdk";

const server = new OneShotPayServer(UserId("..."), "api-token");

server.getPayLink(PayLinkId("123e4567-e89b-12d3-a456-426614174000")).match(
  (payLink) => {
    console.log("Status:", payLink.status);
    console.log("URL:", payLink.url);
  },
  (err) => console.error("getPayLink failed:", err),
);`,
          },
        ],
      },
      {
        heading: "waitForPayLinkPayment(payLinkId)",
        paragraphs: [
          "Polls until a pay link transitions to paid, then returns the paid `IPayLink`. Use this after you’ve presented the hosted checkout URL to the user.",
        ],
        codeBlocks: [
          {
            language: "javascript",
            code: `import { PayLinkId, UserId } from "@1shotapi/1shotpay-common";
import { OneShotPayServer } from "@1shotapi/1shotpay-server-sdk";

const server = new OneShotPayServer(UserId("..."), "api-token");
const payLinkId = PayLinkId("123e4567-e89b-12d3-a456-426614174000");

server.waitForPayLinkPayment(payLinkId).match(
  (paidPayLink) => console.log("Paid:", paidPayLink),
  (err) => console.error("waitForPayLinkPayment failed:", err),
);`,
          },
        ],
        trailParagraphs: [
          "Operational guidance: For HTTP APIs, call `waitForPayLinkPayment()` in a worker (background job or separate process) so you can return the pay link URL to the client right away. For strict real-time completion, you can combine polling with server-sent events or a job-status endpoint in your app.",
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
          "For development, use the **testnet relayer** (`relayer.1shotapi.dev`) with **Base Sepolia (84532)** (recommended — lower gas) or **Ethereum Sepolia (11155111)**. Production flows use `relayer.1shotapi.com` with mainnet chain ids.",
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
            title: "Gas Abstraction Quickstart",
            description: "End-to-end EIP-7710 flow with environment matrix and integration rules.",
            href: "/docs/quickstarts/gas-sponsorship-eip7710",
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
        ],
      },
    ],
  },
  "/docs/relayer/get-started/permission-context": {
    title: "Public Relayer: Permission Context",
    description:
      "Format signed EIP-7710 delegations for the relayer `permissionContext` field.",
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
  "/docs/relayer/get-started/error-handling": {
    title: "Public Relayer: Error Handling",
    description: "Handle JSON-RPC and relayer-level execution errors safely.",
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
          "`4204` Quote Expired — re-fetch `relayer_getFeeData` or re-estimate, re-sign, and resubmit within the ~45s validity window.",
          "`4206` Unsupported Chain — confirm chain appears in capabilities for the correct endpoint (mainnet vs dev).",
          "`4209` Unsupported Capability — adjust delegation scope/caveats.",
          "`4210` Invalid Authorization List — at most one `authorizationList` entry; verify EIP-7702 `nonce` is current.",
          "`4211` Simulation Failed — relayer pre-simulates; inspect revert `data` and fix call payload or scope.",
          "`4216` Delegation Secret Mismatch — delegation was previously bound to a different `delegationSecret`; resubmit with the original secret or sign a fresh delegation.",
        ],
      },
      {
        heading: "Operational retry guidance",
        bullets: [
          "**Quote expiry loop:** if signing takes longer than ~45 seconds, fetch a fresh `context` from estimate or `relayer_getFeeData`, update the fee execution amount if needed, re-sign the delegation, and send immediately.",
          "**Intermittent HTTP 404 on send:** the relayer may occasionally return 404 with no body under load. Retry the same payload with exponential backoff before assuming a client bug.",
          "**In-flight transaction limit:** submitting multiple delegated actions in quick succession may hit an in-flight limit. Serialize submissions or add backoff between sends from the same delegator.",
          "**Rate limits:** JSON-RPC may return `Rate Limit Exceeded`. Back off and retry; exact limits are not published — design for at-most-once send with idempotent task tracking.",
          "**destinationUrl validation:** an invalid `destinationUrl` (for example trailing-slash mismatch) rejects the entire bundle. Validate URL format before send.",
        ],
      },
      {
        heading: "Webhook verification",
        paragraphs: [
          "The permissionless relayer signs webhook events with Ed25519. Fetch JWKS from `https://relayer.1shotapi.com/.well-known/jwks.json` (mainnet) or `https://relayer.1shotapi.dev/.well-known/jwks.json` (testnet).",
          "To verify: remove the `signature` field from the event, serialize the remainder with stable sorted-key JSON, and verify Ed25519 over UTF-8 bytes using the public key matching `keyId`.",
        ],
        bullets: [
          "Live webhook payload shape: `{ type, data: { id, chainId, receipt, hash, ... }, signature, keyId }`. `type: 0` indicates confirmed; `type: 4` indicates pending.",
          "Do not use Dev Platform webhook samples for the permissionless relayer — payload shape and signing differ.",
          "Treat Confirmed (`relayer_getStatus` status `200` or webhook confirmed type) as the public boundary for success/paid wording.",
        ],
        codeBlocks: [
          {
            label: "Node.js verification sketch",
            language: "javascript",
            code: `import { createPublicKey, verify } from "node:crypto";

function verifyRelayerWebhook(event, publicKeyJwk) {
  const { signature, ...payload } = event;
  const message = Buffer.from(JSON.stringify(payload), "utf8");
  const key = createPublicKey({ key: publicKeyJwk, format: "jwk" });
  return verify(null, message, key, Buffer.from(signature, "base64url"));
}`,
          },
        ],
      },
      {
        heading: "Status polling errors",
        bullets: [
          "Use `result.receipt.transactionHash` for confirmed transactions — top-level `result.hash` is often empty on Confirmed (200).",
          "On Confirmed, `receipt.blockHash` and `receipt.blockNumber` may be unset; `receipt.transactionHash` is authoritative.",
          "Status codes are numeric: 100 Pending, 110 Submitted, 200 Confirmed, 400 Rejected, 500 Reverted.",
        ],
      },
    ],
  },
  "/docs/quickstarts/passkey-wallet-prf": {
    title: "Quickstart: Passkey Wallet (WebAuthn PRF)",
    description:
      "Build a passkey-native embedded wallet flow using WebAuthn PRF and iframe isolation.",
    category: "Quickstart",
    sections: [
      {
        heading: "Outcome",
        paragraphs: [
          "Ship a non-custodial passkey wallet where users unlock signing with biometrics, while your app keeps private keys out of the main JavaScript context.",
          "Connect that wallet directly to the 1Shot Public Relayer so users can submit transactions without holding native gas, creating a smoother first-transaction experience.",
        ],
      },
      {
        heading: "Why teams choose this architecture",
        bullets: [
          "No server-side custody: the wallet key is derived on the client from passkey PRF material and never needs backend key storage.",
          "Better security boundary: signing key material stays inside a dedicated iframe, reducing XSS and supply-chain blast radius in the main app.",
          "Frictionless UX: users approve wallet operations with the same Face ID / Touch ID / device PIN gesture they already trust.",
          "Predictable account identity: the same passkey plus fixed `infoLabel` deterministically maps to the same EVM address on every sign-in.",
        ],
      },
      {
        heading: "How it works (mental model)",
        bullets: [
          "Registration creates a WebAuthn credential and verifies it server-side; challenge state is short-lived and stored with TTL.",
          "Sign-in requests PRF evaluation from the authenticator, then derives a valid secp256k1 private key via HKDF in the browser.",
          "An iframe-local signer caches the unlocked wallet in memory and exposes narrow RPC methods (`signIn`, `getAccountAddress`, `signMessage`, typed tx signing).",
          "Each sensitive wallet operation can require a fresh passkey ceremony, so session cookies do not replace biometric approval for signing.",
        ],
      },
      {
        heading: "Why this pairs naturally with the Public Relayer",
        paragraphs: [
          "Passkeys solve user authorization and key ownership; the Public Relayer solves gas abstraction and broadcast execution. Together, they separate concerns cleanly: users prove intent with biometrics, then your app relays permission-scoped transactions without requiring users to hold native gas.",
        ],
        bullets: [
          "Use passkey signatures to authorize wallet actions and permission payloads.",
          "Submit the signed transaction or permission-bound call to the permissionless relayer JSON-RPC endpoint.",
          "Let sponsorship/policy logic cover gas payment paths so onboarding does not depend on pre-funded EOAs.",
          "Preserve non-custodial guarantees while still delivering an app-like checkout and agent flow experience.",
        ],
      },
      {
        heading: "Prerequisites",
        bullets: [
          "Web app with a same-origin iframe route for wallet execution (for example `/wallet/local`).",
          "Server endpoints for WebAuthn registration/login challenge generation and verification.",
          "`@simplewebauthn/browser` and `@simplewebauthn/server` wired for credential ceremonies.",
          "Client support gating for PRF capability and webview detection, plus fallback strategy for unsupported platforms.",
          "Public Relayer endpoint configured for your target network and sponsorship policy.",
        ],
      },
      {
        heading: "Build sequence",
        bullets: [
          "1) Pick a permanent PRF `infoLabel` (for example `com.yourcompany.yourapp.eth-key-v1`) and never mutate it after launch.",
          "2) Implement registration/login endpoints with strict base64url handling and short-TTL challenge storage.",
          "3) Build the wallet iframe model and parent proxy bridge (Postmate or equivalent) with explicit RPC methods.",
          "4) In iframe sign-in, run PRF -> HKDF -> secp256k1 validation loop and instantiate the local signer.",
          "5) Gate unsupported platforms and add LongBlob/recovery fallback before broad rollout.",
          "6) Pipe signed wallet actions into Public Relayer JSON-RPC calls for gas-abstracted execution.",
        ],
      },
      {
        heading: "Verification checklist",
        bullets: [
          "Repeated sign-ins with the same passkey produce the same wallet address.",
          "No logs, telemetry, or API payloads contain PRF output or derived private key material.",
          "Iframe has `allow=\"publickey-credentials-get publickey-credentials-create\"` and remains WebAuthn-visible during ceremonies.",
          "Wallet operations still require passkey approval even when the user has an active app session.",
          "At least one full transaction path succeeds via Public Relayer without user-funded native gas.",
        ],
      },
      {
        heading: "Common failure modes",
        bullets: [
          "Changing `infoLabel` after users register (creates a different wallet and appears as account loss).",
          "Passing PRF salt with wrong encoding shape (PRF result missing even though auth appears successful).",
          "Triggering iframe calls outside user activation windows (biometric prompt fails to appear).",
          "Treating server session as signer authorization (must still re-run passkey ceremony for signing).",
        ],
      },
      {
        heading: "Use the skill to accelerate implementation",
        bullets: [
          "Install: `npx skills add 1Shot-API/skills/webauthn-prf-wallet -y`",
          "Prompt your coding agent with concrete outcomes: iframe wallet boundary, PRF derivation, platform gating, and relayer handoff.",
          "For end-to-end builds, follow with `1shot-api` skill work for backend execution, webhooks, and relay/payment operations.",
        ],
      },
    ],
  },
  "/docs/quickstarts/gas-sponsorship-eip7710": {
    title: "Quickstart: Gas Abstraction (EIP-7710)",
    description: "Run a minimal gas-sponsorship flow through the public relayer.",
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
          "**Quote expiry (~45s)** — if signing takes too long, re-fetch fee/estimate `context`, update fee amount if needed, re-sign, and send immediately.",
          "**Fee slippage buffer** — when using pre-bundle `relayer_getFeeData`, use `feeAmount = max(estimated, minFee) + buffer`, or prefer Step 2 Option B estimate immediately before send. Both estimate and relayer_getFeeData return a `context` value. This serves as a lock for the quoted price, good for about 30 seconds. Return the context value verbatim to relayer_send7710Transaction to assure the fee is locked.",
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
          "A transaction intent to execute (token transfer, app action, or contract call) and a rough gas estimate.",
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
          "Use `relayer_getFeeData` when the delegation bundle is **not built yet** — for example, to show a rough fee in browser permission UX before the user signs.",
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
        heading: "Step 2 (Option B): Estimate fee from a signed bundle",
        paragraphs: [
          "Once the send bundle is assembled (Step 3), call the matching estimate method **immediately before submission**. Use the same `params` shape as send; omit `context`. Optional `taskId`, `destinationUrl`, and `memo` are ignored for pricing.",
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
          "If `requiredPaymentAmount` differs from your mock fee, update the fee execution amount and delegation scope, then re-sign and re-estimate.",
          "Send immediately with the returned `context` / `contextByChainId` to lock the quote (~45 seconds).",
        ],
        trailParagraphs: [
          "Prefer the estimate `context` over Step 2 (Option A) `relayer_getFeeData` when the signed bundle exists. Reserve Step 2 (Option A) for pre-bundle rough quotes only.",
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
          "Submit `transactions` with `permissionContext` (relayer JSON delegations) and encoded `executions`; include the signed `context` from Step 2 (Option B) estimate when available (`result.context` or `result.contextByChainId[chainId]`). Fall back to Step 2 (Option A) `relayer_getFeeData` only for pre-bundle rough quotes.",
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
          "Preferred path: receive signed webhook events at `destinationUrl` and verify Ed25519 signatures against relayer JWKS. See [Error Handling: Webhook verification](/docs/relayer/get-started/error-handling).",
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
          "For non-custodial client wallets, combine with `webauthn-prf-wallet` and keep key material isolated in an iframe boundary.",
        ],
      },
    ],
  },
  "/docs/skills": {
    title: "Skills",
    description:
      "Agent-first implementation playbook for the installed 1Shot skills: `public-relayer`, `webauthn-prf-wallet`, and `1shot-api`.",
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
          "`1shot-api` — TypeScript integrations for server wallets, smart contracts, transaction execution, webhooks, x402 facilitator, and 1ShotPay.",
          "`webauthn-prf-wallet` — passkey-derived, non-custodial wallet pattern (WebAuthn PRF + iframe isolation + recovery fallback guidance).",
        ],
      },
      {
        heading: "Install commands",
        paragraphs: [
          "Use these commands in a coding-agent session to ensure the right context is loaded before implementation begins.",
        ],
        bullets: [
          "`npx skills add 1Shot-API/skills/1shot-api`",
          "`npx skills add 1Shot-API/skills/webauthn-prf-wallet`",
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
        heading: "When to use `webauthn-prf-wallet`",
        paragraphs: [
          "Use this skill when building a browser-native, non-custodial embedded wallet based on passkeys.",
        ],
        bullets: [
          "Deterministic `passkey => EVM private key` derivation via PRF + HKDF",
          "Iframe-isolated signer architecture to reduce XSS/supply-chain key exposure",
          "Platform support gating and webview compatibility checks",
          "LongBlob fallback strategy for environments without PRF",
          "Recovery flow design (encrypted backup + phrase-based restoration)",
          "EIP-1193-style connector and wallet RPC integration patterns",
        ],
      },
      {
        heading: "Use both skills together when",
        paragraphs: [
          "Many production apps combine browser wallet UX with backend execution/payment systems. In those cases, chain the skills in sequence rather than mixing concerns in one large prompt.",
        ],
        bullets: [
          "Step 1: use `webauthn-prf-wallet` for wallet architecture and client security boundary.",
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
          "`/.well-known/skills/webauthn-prf-wallet/SKILL.md`",
        ],
      },
      {
        heading: "Quick prompt templates",
        bullets: [
          "`Use the 1shot-api skill to implement server wallet creation + execute transaction endpoint in TypeScript. Return: Plan, Code, Config, Validation, Risks.`",
          "`Use the webauthn-prf-wallet skill to implement an iframe-isolated passkey wallet in Next.js with PRF-first and LongBlob fallback, including recovery flow hooks.`",
          "`First apply webauthn-prf-wallet for client wallet architecture, then apply 1shot-api for backend execution and webhook verification. Keep each phase in separate commits.`",
        ],
      },
    ],
  },
  "/docs/api-reference/dev-platform": {
    title: "Dev Platform API Reference",
    description: "OpenAPI-based reference for authenticated Dev Platform endpoints.",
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
          "The Public Relayer has two endpoints: production mainnet chains use `https://relayer.1shotapi.com/relayers`; testnet chains (Base Sepolia, Ethereum Sepolia) use `https://relayer.1shotapi.dev/relayers`. Chain selection is via method params, not the URL path.",
        ],
        cards: [
          {
            title: "Supported Networks",
            description: "Mainnet and testnet chain matrix with relayer URLs.",
            href: "/docs/relayer/get-started/overview",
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
    description: "Longer, guided integration walkthroughs that combine multiple surfaces.",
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
      "Video walkthrough for implementing gas abstraction with the 1Shot Public Relayer.",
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

