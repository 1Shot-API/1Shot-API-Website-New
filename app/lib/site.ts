// Central site-level constants for SEO, canonical URLs, and social metadata.
// Override at build/deploy time via `NEXT_PUBLIC_SITE_URL`; defaults to the
// production marketing domain.

const RAW_SITE_URL =
  (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_SITE_URL) ||
  "https://www.1shotapi.com";

// Strip trailing slash so `${SITE_URL}${path}` always yields a clean URL.
export const SITE_URL = RAW_SITE_URL.replace(/\/$/, "");

export const SITE_NAME = "1Shot API";
export const SITE_TAGLINE = "Embed Money, Not Middlemen";
export const SITE_DESCRIPTION =
  "Embed wallets and stablecoins in your app — no custodians, paymasters, or MAU fees. Permissionless embedded wallets, gas abstraction, and Web3 APIs from 1Shot.";

export const SITE_KEYWORDS = [
  "1Shot API",
  "embedded wallet",
  "permissionless embedded wallet",
  "gas abstraction",
  "EIP-7702",
  "EIP-7710",
  "EIP-7715",
  "transaction relayer",
  "smart accounts",
  "web3 infrastructure",
  "passkey wallet",
  "WebAuthn PRF wallet",
  "institutional web3",
  "autonomous agents",
  "server wallet",
  "neobanks",
  "fintech",
  "payments",
  "exchanges",
] as const;

// 1200x630 Open Graph image. SVG is rendered by Open Graph consumers (Facebook,
// LinkedIn, Slack, Discord, iMessage). Twitter requires PNG/JPEG for large
// cards; drop a `public/og/default.png` alongside this and update the path
// here if you want perfect Twitter previews.
export const DEFAULT_OG_IMAGE = "/og/default.svg";
export const DEFAULT_OG_IMAGE_ALT = `${SITE_NAME} — ${SITE_TAGLINE}`;

/** Default PNG for Open Graph / Twitter (home, `/solutions/*`, etc.). */
export const SOCIAL_LINK_PREVIEW = "/images/preview/Default-preview.png";
export const SOCIAL_LINK_PREVIEW_WIDTH = 1280;
export const SOCIAL_LINK_PREVIEW_HEIGHT = 720;

/**
 * X (Twitter) Card fields. Routes that set `metadata.twitter` replace the root
 * layout’s `twitter` in full, so each page should spread this (and override
 * `card` when needed) or large-image previews and @ handles are omitted.
 */
export const TWITTER_CARD_BASE = {
  card: "summary_large_image" as const,
  site: "@1ShotAPI" as const,
  creator: "@1ShotAPI" as const,
} as const;

export const SOCIAL_LINKS = {
  x: "https://x.com/1ShotAPI",
  github: "https://github.com/1shot-api/",
  linkedin: "https://www.linkedin.com/company/1shot-api",
  youtube: "https://www.youtube.com/@1shotapi",
} as const;

export const ORG_CONTACT_EMAIL = "info@1shotapi.com";

export function absoluteUrl(path: string): string {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
