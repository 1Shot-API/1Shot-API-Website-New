export const WALLET_PATH = "/solutions/1shot-wallet";

export const WALLET_TITLE =
  "The Free Embedded Wallet for Fintech — Permissionless, Non-Custodial, No User Limits | 1Shot API";

export const WALLET_DESCRIPTION =
  "Embed a free, non-custodial passkey wallet for consumer fintech use cases — no API keys, no MAU fees, no vendor lock-in.";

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

export const WALLET_OG_IMAGE =
  "/images/preview/1Shot Wallet Link Preview.png";
export const WALLET_OG_IMAGE_WIDTH = 1280;
export const WALLET_OG_IMAGE_HEIGHT = 720;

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
      "No. Embed wallet.1shotapi.com with @1shotapi/ows-provider and start in the playground. There is no developer account gate, no per-MAU billing, and no per-signature metering on the wallet layer. Wallet, relayer, and platform prices are on the pricing page. You can contact the 1Shot team at info@1shotapi.com for support or SLA inquiries.",
    answerLink: {
      phrase: "pricing page",
      href: "/pricing",
    },
  },
  {
    question: "Do I need KYB to offer an onramp?",
    answer:
      "No. The Circle fiat-to-USDC onramp is built into the wallet, and the integrator does not complete Circle KYB or hold the Circle kit key. Users buy USDC with a card or bank transfer. On Arc, 1Shot charges no onramp fee. See the USDC onramp docs for networks and the host onramp RPC.",
    answerLink: {
      phrase: "USDC onramp docs",
      href: "/docs/embedded-wallet/usdc-onramp",
    },
  },
  {
    question: "Can we white-label the wallet UX in our product?",
    answer:
      "Yes. Use Host RPC configure to merge your product name, colors, and copy into the Branding Layer before users see consent modals or account screens — so the wallet feels native to your fintech or Web3 app.",
  },
  {
    question: "How does account portability work across apps?",
    answer:
      "Users control a passkey-derived EOA that is not locked to a single vendor dashboard. The same onchain identity can move between integrator apps that embed 1Shot Wallet, with portable verifiable credentials issued under OpenID standards.",
  },
  {
    question:
      "Can users connect 1Shot Wallet to dApps outside our product?",
    answer:
      "Yes. 1Shot Wallet is available in the WalletConnect modal. Users search for 1Shot in the wallet search tab, approve the connection with a passkey, and sign requests in a browser tab—no extension or mobile app. You can try it with your favorite dApps right now with WalletConnect.",
    answerLink: {
      phrase: "try it with your favorite dApps right now with WalletConnect",
      href: "/blog/1shot-wallet-walletconnect",
    },
  },
  {
    question: "How long does integration typically take?",
    answer:
      "Most product teams ship a working embed in a day: OWSProxy in the Host, configure for branding, and eth_requestAccounts for connect. Pair with the passkey-wallet quickstart and the 1shot-wallet agent skill for guided implementation.",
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
    id: "global-payments",
    title: "Move money globally with fewer barriers",
    body: "Use embedded stablecoins to enable faster, always-on payments and transfers across markets.",
  },
  {
    id: "automate",
    title: "Automate transactions without losing control",
    body: "Delegate account actions to users, teams, and AI agents with precise permissions, limits, and enterprise policies.",
  },
  {
    id: "onramp",
    title: "Built-in fiat-to-crypto onramp, powered by Circle",
    body: "Users can buy USDC on any supported chain with card or bank transfer. USD converts to USDC 1:1 on arrival—with no fees on Arc.",
  },
] as const;

export const WALLET_CTA_HEADING = "Stop renting your user layer.";
export const WALLET_CTA_SUBCOPY =
  "The first and only permissionless embedded wallet. Never worry about hitting your user limit again.";
