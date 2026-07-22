export const WALLET_PATH = "/solutions/1shot-wallet";

export const WALLET_TITLE =
  "Embedded Wallet for Enterprise | Non-Custodial Passkey Wallet | 1Shot API";

export const WALLET_DESCRIPTION =
  "Enterprise embedded wallet infrastructure: non-custodial passkey custody via WebAuthn PRF, no MAU or user-op fees, portable accounts, EIP-1193, and verifiable credentials. A Privy alternative you own.";

export const WALLET_KEYWORDS = [
  "embedded wallet",
  "embedded wallet solution",
  "non-custodial embedded wallet",
  "passkey wallet",
  "WebAuthn PRF wallet",
  "Privy alternative",
  "Thirdweb embedded wallet alternative",
  "wallet infrastructure",
  "EIP-1193",
  "account portability",
  "enterprise embedded wallet",
  "white-label embedded wallet",
];

export const WALLET_OG_IMAGE = "/images/blog/RIP-Embedded-Wallets.jpg";

export type WalletFaqItem = {
  question: string;
  answer: string;
  answerLink?: {
    phrase: string;
    href: string;
  };
};

export const WALLET_FAQ: WalletFaqItem[] = [
  {
    question:
      "What is an embedded wallet, and how is 1Shot different from Privy or Thirdweb?",
    answer:
      "An embedded wallet lives inside your product so users never install a browser extension. 1Shot Wallet is permissionless infrastructure: embed via OWSProxy with no vendor API key, no MAU tiers, and portable passkey-derived accounts by default — unlike Privy or Thirdweb, which meter users and gate cross-app portability.",
  },
  {
    question: "Is 1Shot Wallet non-custodial? Where are private keys stored?",
    answer:
      "Yes. Private keys are derived client-side inside the isolated Signing Layer from a WebAuthn passkey PRF. Your Host app receives addresses and signatures via cross-origin postMessage — never key material.",
  },
  {
    question:
      "Do we need a vendor contract, API keys, or MAU pricing to integrate?",
    answer:
      "No. Embed wallet.1shotapi.com with @1shotapi/ows-provider and start in the playground. There is no developer account gate, no per-MAU billing, and no per-signature metering on the wallet layer. You can contact the 1Shot team at info@1shotapi.com for support or SLA inquiries.",
  },
  {
    question: "Can we white-label the wallet UX in our product?",
    answer:
      "Yes. Use Host RPC setStyle to merge your product name, colors, and copy into the Branding Layer before users see consent modals or account screens — so the wallet feels native to your fintech or Web3 app.",
  },
  {
    question: "How does account portability work across apps?",
    answer:
      "Users control a passkey-derived EOA that is not locked to a single vendor dashboard. The same onchain identity can move between integrator apps that embed 1Shot Wallet, with portable verifiable credentials issued under OpenID standards.",
  },
  {
    question: "How long does integration typically take?",
    answer:
      "Most product teams ship a working embed in a day: OWSProxy in the Host, setStyle for branding, and eth_requestAccounts for connect. Pair with the passkey-wallet quickstart and the 1shot-wallet agent skill for guided implementation.",
  },
  {
    question:
      "How does this fit with our security review (iframe isolation, OWS layers)?",
    answer:
      "1Shot Wallet uses the Open Wallet Standard three-layer stack (Host → Branding → Signing). XSS in your Host cannot reach Signing postMessage. Passkey ceremonies and PRF derivation run only inside the nested Signing iframe on wallet.1shotapi.com.",
    answerLink: {
      phrase: "Open Wallet Standard three-layer stack",
      href: "https://github.com/1Shot-API/embedded-wallet",
    },
  },
];

export const WALLET_USE_CASES = [
  {
    icon: "account_balance",
    title: "Fintech & neobank onboarding",
    body: "Onboard retail and business users with passkey-secured stablecoin accounts — no extension, no seed phrase support burden.",
  },
  {
    icon: "storefront",
    title: "Marketplaces & loyalty",
    body: "Hold USDC, USDT, and other stablecoins in-product and pay network fees from balances users already hold via built-in gas abstraction.",
  },
  {
    icon: "smart_toy",
    title: "Agent-native apps",
    body: "Grant outcome-scoped EIP-7710 delegations so agents execute when users are offline, bounded by onchain enforcers.",
  },
  {
    icon: "badge",
    title: "Identity & KYC flows",
    body: "Issue OpenID-compliant verifiable credentials to the wallet with progressive disclosure — users reveal only what verifiers need.",
  },
] as const;
