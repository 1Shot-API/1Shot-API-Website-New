export const RELAYER_OG_IMAGE = "/images/preview/1Shot Relayer Link Preview.png";
export const RELAYER_OG_IMAGE_WIDTH = 1280;
export const RELAYER_OG_IMAGE_HEIGHT = 720;

export type DocSocialPreview = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/** Shared relayer PNG preview for Public Relayer doc routes (matches /solutions/gas-relayer). */
export function relayerDocSocialPreview(docTitle: string): DocSocialPreview {
  return {
    src: RELAYER_OG_IMAGE,
    width: RELAYER_OG_IMAGE_WIDTH,
    height: RELAYER_OG_IMAGE_HEIGHT,
    alt: `${docTitle} — 1Shot Docs`,
  };
}
