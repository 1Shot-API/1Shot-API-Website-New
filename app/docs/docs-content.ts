export type DocSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type DocPage = {
  title: string;
  description: string;
  category: string;
  sections: DocSection[];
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
      { label: "Passkey Wallet (PRF)", href: "/docs/quickstarts/passkey-wallet-prf" },
      {
        label: "Gas Sponsorship (EIP-7702)",
        href: "/docs/quickstarts/gas-sponsorship-eip7702",
      },
    ],
  },
  {
    title: "Public Relayer",
    links: [
      { label: "Get Started: Overview", href: "/docs/relayer/get-started/overview" },
      {
        label: "First JSON-RPC Call",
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
      { label: "Authentication", href: "/docs/dev-platform/get-started/authentication" },
      {
        label: "API Keys & Environments",
        href: "/docs/dev-platform/get-started/api-keys-environments",
      },
      { label: "First Request", href: "/docs/dev-platform/get-started/first-request" },
      { label: "Error Handling", href: "/docs/dev-platform/get-started/error-handling" },
      { label: "x402 Facilitator", href: "/docs/dev-platform/get-started/x402-facilitator" },
    ],
  },
  {
    title: "API Reference",
    links: [
      { label: "Dev Platform Spec", href: "/docs/api-reference/dev-platform" },
      { label: "Public Relayer Spec", href: "/docs/api-reference/public-relayer" },
    ],
  },
  {
    title: "Tutorials",
    links: [
      { label: "Tutorials Overview", href: "/docs/tutorials" },
      {
        label: "Passkey Wallet + Gas Sponsorship",
        href: "/docs/tutorials/passkey-wallet-with-gas-sponsorship",
      },
      {
        label: "Agent Permission + Execution",
        href: "/docs/tutorials/agent-permission-execution",
      },
      {
        label: "End-to-End Checkout",
        href: "/docs/tutorials/end-to-end-checkout",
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
          "Dev Platform: authenticated API onboarding and core product primitives.",
          "Public Relayer: permissionless JSON-RPC integration for gas sponsorship.",
          "Skills: implementation-first guidance optimized for coding agents.",
          "Quickstarts: short, executable paths from setup to first successful call.",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/overview": {
    title: "Dev Platform: Get Started",
    description:
      "Overview of the authenticated 1Shot Dev Platform and recommended onboarding sequence.",
    category: "Dev Platform",
    sections: [
      {
        heading: "What this section covers",
        paragraphs: [
          "This get-started track is for authenticated Dev Platform APIs, not the permissionless public relayer.",
        ],
      },
      {
        heading: "Recommended order",
        bullets: [
          "Server Wallets",
          "Smart Contracts",
          "Authentication",
          "API Keys & Environments",
          "First Request",
          "Error Handling",
          "x402 Facilitator",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/server-wallets": {
    title: "Dev Platform: Server Wallets",
    description: "Create, manage, and operate server wallets in the Dev Platform.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Introduce server wallet concepts, lifecycle, and key-management responsibilities for backend workflows.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Wallet creation flow",
          "Signing flow and execution model",
          "Operational controls and limits",
          "Security recommendations",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/smart-contracts": {
    title: "Dev Platform: Smart Contracts",
    description:
      "Deploy and interact with contracts using Dev Platform patterns and prompt-driven workflows.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Map contract deployment and invocation patterns to Dev Platform primitives.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Import or author contract interfaces",
          "Invocation examples and transaction lifecycle",
          "Environment and network selection",
          "Common contract integration pitfalls",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/authentication": {
    title: "Dev Platform: Authentication",
    description: "Auth model, credentials, and request signing for the Dev Platform.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Document how clients authenticate to Dev Platform endpoints and how to scope access safely.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Auth mechanism and token format",
          "Header requirements",
          "Key rotation strategy",
          "Least-privilege recommendations",
        ],
      },
    ],
  },
  "/docs/dev-platform/get-started/api-keys-environments": {
    title: "Dev Platform: API Keys & Environments",
    description:
      "Use separate keys and configuration across local, staging, and production environments.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Prevent cross-environment leakage and define a clean promotion path from test to production.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Environment matrix",
          "Key naming and storage conventions",
          "CI/CD secret wiring",
          "Rotation and revocation workflow",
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
    title: "Dev Platform: Error Handling",
    description: "Interpret and handle Dev Platform errors in production services.",
    category: "Dev Platform",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Define retry behavior, non-retryable classes, and observability expectations.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Error taxonomy and status mapping",
          "Retry/backoff guidance",
          "Idempotency recommendations",
          "Runbook hints for on-call teams",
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
  "/docs/relayer/get-started/overview": {
    title: "Public Relayer: Get Started",
    description:
      "Onboard to the permissionless public relayer and submit your first transaction flow.",
    category: "Public Relayer",
    sections: [
      {
        heading: "What this section covers",
        paragraphs: [
          "This path is for the public relayer JSON-RPC endpoint, which does not require Dev Platform API auth.",
        ],
      },
      {
        heading: "Recommended order",
        bullets: ["First JSON-RPC call", "Permission context", "Error handling"],
      },
    ],
  },
  "/docs/relayer/get-started/first-json-rpc-call": {
    title: "Public Relayer: First JSON-RPC Call",
    description: "Submit a baseline call against the public relayer endpoint.",
    category: "Public Relayer",
    sections: [
      {
        heading: "Purpose",
        paragraphs: [
          "Verify endpoint connectivity and payload shape with a minimal JSON-RPC request.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Endpoint URL and method",
          "Sample request payload",
          "Sample response payload",
          "Common schema mistakes",
        ],
      },
    ],
  },
  "/docs/relayer/get-started/permission-context": {
    title: "Public Relayer: Permission Context",
    description: "Understand and validate EIP-7715/EIP-7710 permission context payloads.",
    category: "Public Relayer",
    sections: [
      {
        heading: "Purpose",
        paragraphs: ["Define required permission-bound fields before relay execution."],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Scope, expiry, and amount controls",
          "User-signature requirements",
          "Validation pipeline",
          "Failure modes and rejection reasons",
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
          "Map JSON-RPC errors and execution outcomes to retry, abort, or user-action flows.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "JSON-RPC error code map",
          "Retry/backoff guidance",
          "Permission mismatch handling",
          "Monitoring and alerting signals",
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
          "Implement deterministic key derivation, iframe-isolated signing, and an agent-ready integration path.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Prerequisites and support matrix",
          "Install command with `webauthn-prf-wallet` skill",
          "End-to-end code path",
          "Verification checklist",
        ],
      },
    ],
  },
  "/docs/quickstarts/gas-sponsorship-eip7702": {
    title: "Quickstart: Gas Sponsorship (EIP-7702)",
    description: "Run a minimal gas-sponsorship flow through the public relayer.",
    category: "Quickstart",
    sections: [
      {
        heading: "Outcome",
        paragraphs: ["Go from user permission grant to sponsored relay execution in one flow."],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Relayer prerequisites",
          "Permission payload",
          "Relay call + status checks",
          "Failure recovery steps",
        ],
      },
    ],
  },
  "/docs/skills": {
    title: "Skills",
    description:
      "Agent-first implementation playbook for the installed 1Shot skills: `1shot-api` and `webauthn-prf-wallet`.",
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
    sections: [
      {
        heading: "Spec source",
        paragraphs: [
          "This page is intended to host the full Dev Platform OpenAPI spec and generated endpoint reference.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Embed or render OpenAPI specification",
          "Auth, schema, and pagination conventions",
          "Error model and rate-limit headers",
        ],
      },
    ],
  },
  "/docs/api-reference/public-relayer": {
    title: "Public Relayer API Reference",
    description: "JSON-RPC reference for the permissionless public relayer.",
    category: "API Reference",
    sections: [
      {
        heading: "Spec source",
        paragraphs: [
          "This page is intended to host the full public relayer JSON-RPC spec, including methods and examples.",
        ],
      },
      {
        heading: "Draft content to add",
        bullets: [
          "Method catalog and parameters",
          "Response schemas and error codes",
          "End-to-end request examples",
        ],
      },
    ],
  },
  "/docs/tutorials": {
    title: "Tutorials",
    description: "Longer, guided integration walkthroughs that combine multiple surfaces.",
    category: "Tutorial",
    sections: [
      {
        heading: "Available tutorials",
        bullets: [
          "Passkey wallet + gas sponsorship",
          "Agent permission + execution",
          "End-to-end checkout",
        ],
      },
      {
        heading: "Draft structure",
        bullets: [
          "Architecture overview",
          "Build steps with checkpoints",
          "Validation and production hardening",
        ],
      },
    ],
  },
  "/docs/tutorials/passkey-wallet-with-gas-sponsorship": {
    title: "Tutorial: Passkey Wallet + Gas Sponsorship",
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

