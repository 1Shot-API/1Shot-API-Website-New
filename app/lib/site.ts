// Central site-level constants for SEO, canonical URLs, and social metadata.
// Override at build/deploy time via `NEXT_PUBLIC_SITE_URL`; defaults to the
// production marketing domain.

const RAW_SITE_URL =
  (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_SITE_URL) ||
  "https://www.1shotapi.com";

// Strip trailing slash so `${SITE_URL}${path}` always yields a clean URL.
export const SITE_URL = RAW_SITE_URL.replace(/\/$/, "");

export const SITE_NAME = "1Shot API";
export const SITE_TAGLINE = "Smart Tools for Smart Money";
export const SITE_DESCRIPTION =
  "The ultimate high-performance API for autonomous agents and intelligent wallets. Build institutional-grade Web3 products in a single shot.";

// 1200x630 Open Graph image. SVG is rendered by Open Graph consumers (Facebook,
// LinkedIn, Slack, Discord, iMessage). Twitter requires PNG/JPEG for large
// cards; drop a `public/og/default.png` alongside this and update the path
// here if you want perfect Twitter previews.
export const DEFAULT_OG_IMAGE = "/og/default.svg";
export const DEFAULT_OG_IMAGE_ALT =
  "1Shot API — Smart Tools for Smart Money";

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
  github: "https://github.com/UXWing/1shot-public-samples",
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
