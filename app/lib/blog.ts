export type BlogAuthor = {
  name: string;
  url?: string;
  title?: string;
};

export type BlogListItem = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO YYYY-MM-DD
  modifiedDate?: string; // ISO YYYY-MM-DD — content refresh date
  seoCategory?: string; // topical label for JSON-LD / OG section override
  category?: string;
  author?: BlogAuthor;
};

import {
  SEO_DESCRIPTION as VS_COINBASE_CDP_SEO_DESCRIPTION,
  SEO_HEADLINE as VS_COINBASE_CDP_SEO_HEADLINE,
  ONE_SHOT_VS_COINBASE_CDP_SLUG,
  SEO_CATEGORY as VS_COINBASE_CDP_SEO_CATEGORY,
} from "./blog/1shot-vs-coinbase-cdp-markdown";
import {
  SEO_DESCRIPTION as VS_DYNAMIC_SEO_DESCRIPTION,
  SEO_HEADLINE as VS_DYNAMIC_SEO_HEADLINE,
  ONE_SHOT_VS_DYNAMIC_SLUG,
  SEO_CATEGORY as VS_DYNAMIC_SEO_CATEGORY,
} from "./blog/1shot-vs-dynamic-markdown";
import {
  SEO_DESCRIPTION as VS_PRIVY_SEO_DESCRIPTION,
  SEO_HEADLINE as VS_PRIVY_SEO_HEADLINE,
  ONE_SHOT_VS_PRIVY_SLUG,
  SEO_CATEGORY as VS_PRIVY_SEO_CATEGORY,
} from "./blog/1shot-vs-privy-markdown";
import {
  SEO_DESCRIPTION as VS_TURNKEY_SEO_DESCRIPTION,
  SEO_HEADLINE as VS_TURNKEY_SEO_HEADLINE,
  ONE_SHOT_VS_TURNKEY_SLUG,
  SEO_CATEGORY as VS_TURNKEY_SEO_CATEGORY,
} from "./blog/1shot-vs-turnkey-markdown";
import {
  SEO_DESCRIPTION as ARC_ONRAMP_SEO_DESCRIPTION,
  SEO_HEADLINE as ARC_ONRAMP_SEO_HEADLINE,
  ONE_SHOT_WALLET_ARC_ONRAMP_KIT_SLUG,
  SEO_CATEGORY as ARC_ONRAMP_SEO_CATEGORY,
} from "./blog/1shot-wallet-arc-onramp-kit-markdown";
import {
  SEO_DESCRIPTION as WALLETCONNECT_SEO_DESCRIPTION,
  SEO_HEADLINE as WALLETCONNECT_SEO_HEADLINE,
  ONE_SHOT_WALLET_WALLETCONNECT_SLUG,
  SEO_CATEGORY as WALLETCONNECT_SEO_CATEGORY,
} from "./blog/1shot-wallet-walletconnect-markdown";
import {
  SEO_DESCRIPTION as AUTOMATED_CRYPTO_SAVINGS_SEO_DESCRIPTION,
  SEO_HEADLINE as AUTOMATED_CRYPTO_SAVINGS_SEO_HEADLINE,
  AUTOMATED_CRYPTO_SAVINGS_SLUG,
  SEO_CATEGORY as AUTOMATED_CRYPTO_SAVINGS_SEO_CATEGORY,
} from "./blog/automated-crypto-savings-markdown";
import {
  SEO_DESCRIPTION as BEST_EMBEDDED_WALLETS_SEO_DESCRIPTION,
  SEO_HEADLINE as BEST_EMBEDDED_WALLETS_SEO_HEADLINE,
  BEST_EMBEDDED_WALLETS_SLUG,
  SEO_CATEGORY as BEST_EMBEDDED_WALLETS_SEO_CATEGORY,
} from "./blog/best-embedded-wallets-markdown";
import {
  SEO_DESCRIPTION as SESSION_KEYS_SEO_DESCRIPTION,
  SEO_HEADLINE as SESSION_KEYS_SEO_HEADLINE,
  EMBEDDED_WALLETS_SESSION_KEYS_SLUG,
  SEO_CATEGORY as SESSION_KEYS_SEO_CATEGORY,
} from "./blog/embedded-wallets-session-keys-markdown";
import {
  SEO_DESCRIPTION as CLEAR_SIGNING_SEO_DESCRIPTION,
  SEO_HEADLINE as CLEAR_SIGNING_SEO_HEADLINE,
  ERC_7730_CLEAR_SIGNING_SLUG,
  SEO_CATEGORY as CLEAR_SIGNING_SEO_CATEGORY,
} from "./blog/erc-7730-clear-signing-markdown";
import {
  SEO_DESCRIPTION as STATE_OVERRIDES_SEO_DESCRIPTION,
  SEO_HEADLINE as STATE_OVERRIDES_SEO_HEADLINE,
  ETH_ESTIMATE_GAS_STATE_OVERRIDES_SLUG,
  SEO_CATEGORY as STATE_OVERRIDES_SEO_CATEGORY,
} from "./blog/eth-estimategas-state-overrides-markdown";
import {
  SEO_DESCRIPTION as GAS_ABSTRACTION_SEO_DESCRIPTION,
  SEO_HEADLINE as GAS_ABSTRACTION_SEO_HEADLINE,
  GAS_ABSTRACTION_STABLECOIN_PRODUCTS_SLUG,
  SEO_CATEGORY as GAS_ABSTRACTION_SEO_CATEGORY,
} from "./blog/gas-abstraction-stablecoin-products-markdown";
import {
  SEO_DESCRIPTION as ONE_PASSKEY_SEO_DESCRIPTION,
  SEO_HEADLINE as ONE_PASSKEY_SEO_HEADLINE,
  ONE_PASSKEY_EVM_SOLANA_BITCOIN_SLUG,
  SEO_CATEGORY as ONE_PASSKEY_SEO_CATEGORY,
} from "./blog/one-passkey-evm-solana-bitcoin-embedded-wallet-markdown";
import {
  SEO_DESCRIPTION as SOLANA_FEE_SPONSORSHIP_SEO_DESCRIPTION,
  SEO_HEADLINE as SOLANA_FEE_SPONSORSHIP_SEO_HEADLINE,
  SOLANA_FEE_SPONSORSHIP_SLUG,
  SEO_CATEGORY as SOLANA_FEE_SPONSORSHIP_SEO_CATEGORY,
} from "./blog/solana-fee-sponsorship-markdown";
import {
  SEO_DESCRIPTION as SOLANA_SERVER_WALLETS_SEO_DESCRIPTION,
  SEO_HEADLINE as SOLANA_SERVER_WALLETS_SEO_HEADLINE,
  SOLANA_SERVER_WALLETS_SLUG,
  SEO_CATEGORY as SOLANA_SERVER_WALLETS_SEO_CATEGORY,
} from "./blog/solana-server-wallets-markdown";
import {
  SEO_DESCRIPTION as SELF_CUSTODIAL_WALLET_SEO_DESCRIPTION,
  SEO_HEADLINE as SELF_CUSTODIAL_WALLET_SEO_HEADLINE,
  WHAT_IS_A_SELF_CUSTODIAL_WALLET_SLUG,
  SEO_CATEGORY as SELF_CUSTODIAL_WALLET_SEO_CATEGORY,
} from "./blog/what-is-a-self-custodial-wallet-markdown";
import {
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_CATEGORY,
  WHO_CONTROLS_EMBEDDED_WALLET_SLUG,
} from "./blog/who-actually-controls-an-embedded-wallet-markdown";

const DEFAULT_AUTHOR: BlogAuthor = {
  name: "Todd Chapman",
  url: "https://www.linkedin.com/in/todd-chapman/",
  title: "CEO and Co-Founder",
};

/** Order: newest first */
export const BLOG_POSTS: BlogListItem[] = [
  {
    slug: SOLANA_FEE_SPONSORSHIP_SLUG,
    title: SOLANA_FEE_SPONSORSHIP_SEO_HEADLINE,
    description: SOLANA_FEE_SPONSORSHIP_SEO_DESCRIPTION,
    date: "2026-12-10",
    modifiedDate: "2026-12-10",
    seoCategory: SOLANA_FEE_SPONSORSHIP_SEO_CATEGORY,
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ONE_SHOT_WALLET_WALLETCONNECT_SLUG,
    title: WALLETCONNECT_SEO_HEADLINE,
    description: WALLETCONNECT_SEO_DESCRIPTION,
    date: "2026-12-09",
    modifiedDate: "2026-12-09",
    seoCategory: WALLETCONNECT_SEO_CATEGORY,
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: SOLANA_SERVER_WALLETS_SLUG,
    title: SOLANA_SERVER_WALLETS_SEO_HEADLINE,
    description: SOLANA_SERVER_WALLETS_SEO_DESCRIPTION,
    date: "2026-11-30",
    modifiedDate: "2026-11-30",
    seoCategory: SOLANA_SERVER_WALLETS_SEO_CATEGORY,
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ERC_7730_CLEAR_SIGNING_SLUG,
    title: CLEAR_SIGNING_SEO_HEADLINE,
    description: CLEAR_SIGNING_SEO_DESCRIPTION,
    date: "2026-11-16",
    modifiedDate: "2026-11-16",
    seoCategory: CLEAR_SIGNING_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ONE_SHOT_VS_COINBASE_CDP_SLUG,
    title: VS_COINBASE_CDP_SEO_HEADLINE,
    description: VS_COINBASE_CDP_SEO_DESCRIPTION,
    date: "2026-11-08",
    modifiedDate: "2026-11-08",
    seoCategory: VS_COINBASE_CDP_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: BEST_EMBEDDED_WALLETS_SLUG,
    title: BEST_EMBEDDED_WALLETS_SEO_HEADLINE,
    description: BEST_EMBEDDED_WALLETS_SEO_DESCRIPTION,
    date: "2026-11-07",
    modifiedDate: "2026-11-08",
    seoCategory: BEST_EMBEDDED_WALLETS_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ONE_SHOT_VS_PRIVY_SLUG,
    title: VS_PRIVY_SEO_HEADLINE,
    description: VS_PRIVY_SEO_DESCRIPTION,
    date: "2026-11-07",
    modifiedDate: "2026-11-07",
    seoCategory: VS_PRIVY_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ONE_SHOT_VS_DYNAMIC_SLUG,
    title: VS_DYNAMIC_SEO_HEADLINE,
    description: VS_DYNAMIC_SEO_DESCRIPTION,
    date: "2026-11-07",
    modifiedDate: "2026-11-07",
    seoCategory: VS_DYNAMIC_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ONE_SHOT_VS_TURNKEY_SLUG,
    title: VS_TURNKEY_SEO_HEADLINE,
    description: VS_TURNKEY_SEO_DESCRIPTION,
    date: "2026-11-07",
    modifiedDate: "2026-11-07",
    seoCategory: VS_TURNKEY_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ONE_PASSKEY_EVM_SOLANA_BITCOIN_SLUG,
    title: ONE_PASSKEY_SEO_HEADLINE,
    description: ONE_PASSKEY_SEO_DESCRIPTION,
    date: "2026-11-04",
    modifiedDate: "2026-11-04",
    seoCategory: ONE_PASSKEY_SEO_CATEGORY,
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ETH_ESTIMATE_GAS_STATE_OVERRIDES_SLUG,
    title: STATE_OVERRIDES_SEO_HEADLINE,
    description: STATE_OVERRIDES_SEO_DESCRIPTION,
    date: "2026-10-21",
    modifiedDate: "2026-10-21",
    seoCategory: STATE_OVERRIDES_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: AUTOMATED_CRYPTO_SAVINGS_SLUG,
    title: AUTOMATED_CRYPTO_SAVINGS_SEO_HEADLINE,
    description: AUTOMATED_CRYPTO_SAVINGS_SEO_DESCRIPTION,
    date: "2026-10-05",
    modifiedDate: "2026-10-05",
    seoCategory: AUTOMATED_CRYPTO_SAVINGS_SEO_CATEGORY,
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: ONE_SHOT_WALLET_ARC_ONRAMP_KIT_SLUG,
    title: ARC_ONRAMP_SEO_HEADLINE,
    description: ARC_ONRAMP_SEO_DESCRIPTION,
    date: "2026-09-23",
    modifiedDate: "2026-09-23",
    seoCategory: ARC_ONRAMP_SEO_CATEGORY,
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: WHAT_IS_A_SELF_CUSTODIAL_WALLET_SLUG,
    title: SELF_CUSTODIAL_WALLET_SEO_HEADLINE,
    description: SELF_CUSTODIAL_WALLET_SEO_DESCRIPTION,
    date: "2026-09-03",
    modifiedDate: "2026-09-03",
    seoCategory: SELF_CUSTODIAL_WALLET_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: GAS_ABSTRACTION_STABLECOIN_PRODUCTS_SLUG,
    title: GAS_ABSTRACTION_SEO_HEADLINE,
    description: GAS_ABSTRACTION_SEO_DESCRIPTION,
    date: "2026-09-01",
    modifiedDate: "2026-09-01",
    seoCategory: GAS_ABSTRACTION_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: EMBEDDED_WALLETS_SESSION_KEYS_SLUG,
    title: SESSION_KEYS_SEO_HEADLINE,
    description: SESSION_KEYS_SEO_DESCRIPTION,
    date: "2026-08-25",
    modifiedDate: "2026-08-25",
    seoCategory: SESSION_KEYS_SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: "circle-alliance-partner",
    title: "1Shot API Joins the Circle Alliance Partner Network",
    description:
      "1Shot API is now a Circle Alliance Partner, building on our selection as a Circle Developer Grant Program recipient in Cohort 2.",
    date: "2026-08-24",
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: WHO_CONTROLS_EMBEDDED_WALLET_SLUG,
    title: SEO_HEADLINE,
    description: SEO_DESCRIPTION,
    date: "2026-08-18",
    modifiedDate: "2026-08-18",
    seoCategory: SEO_CATEGORY,
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: "stablecoin-onboarding-conversion",
    title:
      "Why Stablecoin Onboarding Loses Most Users Before the First Transaction",
    description:
      "Roughly one in three fiat onramp attempts succeeds end to end globally. Learn where stablecoin onboarding breaks, why disconnected integrations make it worse, and what to measure before adding another wallet feature.",
    date: "2026-08-11",
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: "what-are-embedded-wallets",
    title: "What are Embedded Wallets?",
    description:
      "Embedded wallets let customers receive and spend stablecoins inside your app without separate wallet software. Learn how they work, the tradeoffs of provider-managed keys, and how permissionless passkey wallets change the model.",
    date: "2026-08-07",
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: "introducing-agent-governance-discovery",
    title:
      "Introducing Agent Governance Discovery (AGD): Machine-Readable Policy Discovery for the Agentic Web",
    description:
      "We are publishing Agent Governance Discovery (AGD), an open specification for machine-readable governance metadata, so APIs, relayers, and MCP servers can tell agents where their policies live, without assuming anyone ever opens a browser.",
    date: "2026-05-25",
    category: "Technical",
    author: {
      name: "Charlie Sibbach",
      url: "https://www.linkedin.com/in/charlie-sibbach/",
      title: "CTO and Co-Founder",
    },
  },
  {
    slug: "metamask-1shot-api-dev-cook-off",
    title:
      "We're Co-Hosting a Hackathon with MetaMask — Here's What You Need to Know",
    description:
      "$16,000 MetaMask x 1Shot x Venice AI hackathon. Smart Accounts Kit, ERC-7710/EIP-7710, x402 & relayer tracks. Kickoff May 19; submit by June 15, 2026.",
    date: "2026-05-15",
    category: "Announcement",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: "rip-embedded-wallets-stop-paying-privy",
    title:
      "RIP Embedded Wallets: Stop Paying Privy - Your Browser Does This for Free.",
    description:
      "Embedded wallets are obsolete in 2026. Replace Privy, Thirdweb, Turnkey, and Web3Auth with a non-custodial WebAuthn PRF wallet built directly in the browser, with zero per-signature fees.",
    date: "2026-05-03",
    category: "Technical",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: "namefi-agent-native-domain",
    title:
      "Powering Namefi's Agent-Native Domain Registry: Autonomous Domain Management with x402 and SIWE",
    description:
      "The infrastructure behind the first domain registrar where AI agents can purchase, own, and manage domain names end-to-end — without human intervention.",
    date: "2026-04-24",
    category: "Customer story",
    author: DEFAULT_AUTHOR,
  },
  {
    slug: "okx-wallet-gas-station",
    title:
      "Powering OKX Wallet's Gas Station: High-Performance Gas Abstraction for the Smart Wallet Era",
    description:
      "Custom transaction relay infrastructure for one of the world's most widely used self-custodial wallets.",
    date: "2026-04-23",
    category: "Customer story",
    author: DEFAULT_AUTHOR,
  },
];

export function getPostBySlug(slug: string): BlogListItem | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
