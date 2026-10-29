import { WALLET_IFRAME_URL } from "../../lib/embedded-wallet-url";
import type { WalletAnalyticsSurface } from "../../lib/wallet-analytics";

export const WALLET_URL = WALLET_IFRAME_URL;
export const WALLET_SIZE_X = 360;
export const WALLET_SIZE_Y = 600;
export const LOAD_TIMEOUT_MS = 7000;
export const PRODUCT_NAME = "1Shot Wallet";
export const MARKETING_LIVE_WALLET_TAGLINE =
  "This is a live wallet, click create account below to try it out.";
export const DEFAULT_TAGLINE = MARKETING_LIVE_WALLET_TAGLINE;
export const DESKTOP_AUTO_LOAD_MIN_WIDTH = 1024;

export const EMBEDDED_WALLET_FRAME_CLASS =
  "embedded-wallet-frame relative h-[600px] w-[360px] shrink-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-page)] shadow-[var(--panel-shadow)]";

export type EmbeddedWalletHeroProps = {
  analyticsSurface: WalletAnalyticsSurface;
  tagline?: string;
  radius?: string;
};
