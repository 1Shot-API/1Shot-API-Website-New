export const DEFAULT_WALLET_IFRAME_URL = "https://wallet.1shotapi.com/";

function normalizeWalletIframeUrl(raw: string): string {
  const url = new URL(raw.includes("://") ? raw : `https://${raw}`);
  url.pathname = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  return url.href;
}

/** Branding Layer root URL for OWSProxy (playground + live wallet hero). */
export function resolveWalletIframeUrl(): string {
  const override = process.env.NEXT_PUBLIC_WALLET_IFRAME_URL?.trim();
  if (!override) {
    return DEFAULT_WALLET_IFRAME_URL;
  }
  try {
    return normalizeWalletIframeUrl(override);
  } catch {
    return DEFAULT_WALLET_IFRAME_URL;
  }
}

export const WALLET_IFRAME_URL = resolveWalletIframeUrl();

/** Hostname for dev-server cross-origin allowlists (e.g. next.config allowedDevOrigins). */
export function walletIframeHostname(): string | undefined {
  try {
    return new URL(WALLET_IFRAME_URL).hostname;
  } catch {
    return undefined;
  }
}
