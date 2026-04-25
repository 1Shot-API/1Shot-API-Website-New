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
  category?: string;
  author?: BlogAuthor;
};

const DEFAULT_AUTHOR: BlogAuthor = {
  name: "The 1Shot API Team",
  url: "https://www.1shotapi.com",
  title: "1Shot API",
};

/** Order: newest first */
export const BLOG_POSTS: BlogListItem[] = [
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
