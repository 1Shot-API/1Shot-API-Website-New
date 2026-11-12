import {
  WALLET_OG_IMAGE,
  WALLET_OG_IMAGE_HEIGHT,
  WALLET_OG_IMAGE_WIDTH,
} from "../../solutions/1shot-wallet/wallet-page-seo.ts";

export {
  WALLET_OG_IMAGE,
  WALLET_OG_IMAGE_HEIGHT,
  WALLET_OG_IMAGE_WIDTH,
};

export const WALLET_DOC_PATHS = [
  "/docs/embedded-wallet/architecture",
  "/docs/embedded-wallet/usdc-onramp",
  "/docs/embedded-wallet/customization",
  "/docs/embedded-wallet/webhooks",
  "/docs/embedded-wallet/analytics",
  "/docs/embedded-wallet/verifiable-credentials",
  "/docs/embedded-wallet/x402-payments",
  "/docs/embedded-wallet/usdc-bridging",
  "/docs/embedded-wallet/delegations",
  "/docs/quickstarts/1shot-wallet",
] as const;

export type WalletDocPath = (typeof WALLET_DOC_PATHS)[number];

export type DocSocialPreview = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function isWalletDocPath(path: string): path is WalletDocPath {
  return (WALLET_DOC_PATHS as readonly string[]).includes(path);
}

/** Shared wallet PNG preview for doc routes (matches /solutions/1shot-wallet). */
export function walletDocSocialPreview(docTitle: string): DocSocialPreview {
  return {
    src: WALLET_OG_IMAGE,
    width: WALLET_OG_IMAGE_WIDTH,
    height: WALLET_OG_IMAGE_HEIGHT,
    alt: `${docTitle} — 1Shot Docs`,
  };
}

export const X402_OG_IMAGE = "/images/preview/x402 link preview.png";
export const X402_OG_IMAGE_WIDTH = 1280;
export const X402_OG_IMAGE_HEIGHT = 720;

/** x402 doc PNG preview (Embedded Wallet: x402 Payments only). */
export function x402DocSocialPreview(docTitle: string): DocSocialPreview {
  return {
    src: X402_OG_IMAGE,
    width: X402_OG_IMAGE_WIDTH,
    height: X402_OG_IMAGE_HEIGHT,
    alt: `${docTitle} — 1Shot Docs`,
  };
}

export const CCTP_OG_IMAGE = "/images/preview/CCTP Docs Preview.png";
export const CCTP_OG_IMAGE_WIDTH = 1280;
export const CCTP_OG_IMAGE_HEIGHT = 720;

/** CCTP doc PNG preview (Embedded Wallet: USDC Bridging only). */
export function cctpDocSocialPreview(docTitle: string): DocSocialPreview {
  return {
    src: CCTP_OG_IMAGE,
    width: CCTP_OG_IMAGE_WIDTH,
    height: CCTP_OG_IMAGE_HEIGHT,
    alt: `${docTitle} — 1Shot Docs`,
  };
}
