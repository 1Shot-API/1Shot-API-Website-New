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
    title?:
      | string
      | { default: string; template?: string }
      | { absolute: string };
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

// vinext exposes `next/link` via its Vite plugin at runtime but the types are
// shipped under `vinext/shims/link` rather than `next/link`, so TypeScript
// can't resolve the bare `next/link` import path. We re-export the shim's
// types here so `import Link from "next/link"` type-checks in app code.
declare module "next/link" {
  export { default, useLinkStatus } from "vinext/shims/link";
}

declare module "next/navigation" {
  export * from "vinext/shims/navigation";
}

declare module "next/image" {
  const Image: React.ForwardRefExoticComponent<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string | { src: string; width?: number; height?: number };
      alt: string;
      width?: number | `${number}`;
      height?: number | `${number}`;
      priority?: boolean;
      loading?: "lazy" | "eager";
      quality?: number | `${number}`;
      placeholder?: "blur" | "empty";
      blurDataURL?: string;
      unoptimized?: boolean;
      fill?: boolean;
      sizes?: string;
      onLoadingComplete?: (img: HTMLImageElement) => void;
    } & React.RefAttributes<HTMLImageElement>
  >;
  export default Image;
}

declare module "next/og" {
  export { ImageResponse } from "vinext/shims/og";
}

declare module "next/font/google" {
  type FontOptions = {
    weight?: string | string[];
    style?: string | string[];
    subsets?: string[];
    display?: "auto" | "block" | "swap" | "fallback" | "optional";
    preload?: boolean;
    fallback?: string[];
    adjustFontFallback?: boolean | string;
    variable?: string;
  };
  type FontResult = {
    className: string;
    style: { fontFamily: string; fontWeight?: number; fontStyle?: string };
    variable: string;
  };
  export function Inter(options?: FontOptions): FontResult;
  export function Manrope(options?: FontOptions): FontResult;
  export function Space_Grotesk(options?: FontOptions): FontResult;
  const fonts: Record<string, (options?: FontOptions) => FontResult>;
  export default fonts;
}
