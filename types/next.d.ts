// Ambient module declaration for `next`.
//
// This project runs on `vinext` (a Vite-based drop-in for Next.js). vinext
// implements the Next.js App Router runtime but does not ship the Next
// TypeScript surface, so `import type { Metadata, Viewport } from "next"`
// would otherwise fail to resolve. We declare just what App Router pages
// in this repo actually consume.

declare module "next" {
  // App Router metadata object passed to `export const metadata` / returned
  // from `generateMetadata`. Kept intentionally permissive so it accepts the
  // full Next.js Metadata shape without us having to mirror the entire type.
  // See: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
  export interface Metadata {
    title?: string | { default: string; template?: string; absolute?: string };
    description?: string;
    keywords?: string | string[];
    authors?: { name?: string; url?: string } | { name?: string; url?: string }[];
    creator?: string;
    publisher?: string;
    applicationName?: string;
    generator?: string;
    referrer?: string;
    themeColor?:
      | string
      | { media?: string; color: string }
      | Array<{ media?: string; color: string }>;
    colorScheme?: string;
    viewport?: string | Record<string, unknown>;
    metadataBase?: URL | string | null;
    alternates?: {
      canonical?: string | URL;
      languages?: Record<string, string | URL>;
      media?: Record<string, string | URL>;
      types?: Record<string, string | URL>;
    };
    icons?:
      | string
      | { url: string | URL; rel?: string; sizes?: string; type?: string }
      | Array<string | { url: string | URL; rel?: string; sizes?: string; type?: string }>
      | {
          icon?: string | URL | Array<string | URL | Record<string, unknown>>;
          shortcut?: string | URL | Array<string | URL | Record<string, unknown>>;
          apple?: string | URL | Array<string | URL | Record<string, unknown>>;
          other?: Array<{ rel: string; url: string | URL }>;
        };
    manifest?: string | URL;
    openGraph?: Record<string, unknown>;
    twitter?: Record<string, unknown>;
    robots?: string | Record<string, unknown>;
    verification?: Record<string, unknown>;
    appleWebApp?: boolean | Record<string, unknown>;
    formatDetection?: Record<string, unknown>;
    itunes?: Record<string, unknown>;
    abstract?: string;
    category?: string;
    classification?: string;
    other?: Record<string, string | number | Array<string | number>>;
  }

  // App Router viewport object — App Router accepts most of these as the
  // dedicated `viewport` export (split from `metadata` in newer Next versions).
  export interface Viewport {
    width?: string | number;
    height?: string | number;
    initialScale?: number;
    minimumScale?: number;
    maximumScale?: number;
    userScalable?: boolean;
    viewportFit?: "auto" | "contain" | "cover";
    interactiveWidget?: "resizes-visual" | "resizes-content" | "overlays-content";
    themeColor?:
      | string
      | { media?: string; color: string }
      | Array<{ media?: string; color: string }>;
    colorScheme?:
      | "normal"
      | "light"
      | "dark"
      | "light dark"
      | "dark light"
      | "only light";
  }
}
