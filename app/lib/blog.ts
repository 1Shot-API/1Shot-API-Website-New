export type BlogListItem = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO YYYY-MM-DD
  category?: string;
};

/** Order: newest first */
export const BLOG_POSTS: BlogListItem[] = [
  {
    slug: "okx-wallet-gas-station",
    title:
      "Powering OKX Wallet's Gas Station: High-Performance Gas Abstraction for the Smart Wallet Era",
    description:
      "Custom transaction relay infrastructure for one of the world's most widely used self-custodial wallets.",
    date: "2026-04-23",
    category: "Customer story",
  },
];

export function getPostBySlug(slug: string): BlogListItem | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
