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
  "/docs/embedded-wallet/customization",
  "/docs/embedded-wallet/analytics",
  "/docs/embedded-wallet/verifiable-credentials",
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
