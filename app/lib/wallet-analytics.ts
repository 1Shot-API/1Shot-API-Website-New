import type { OWSProxy } from "@1shotapi/ows-provider";
import type { IOWSAnalyticsEvent } from "@1shotapi/ows-types";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type WalletAnalyticsSurface =
  | "homepage"
  | "wallet_page"
  | "playground"
  | "walletconnect";

const WALLET_FIELD_TO_GA_PARAM: Record<string, string> = {
  accountAddress: "account_address",
  to: "to_address",
  txHash: "tx_hash",
  durationMs: "duration_ms",
  chainId: "chain_id",
  destChainId: "dest_chain_id",
  errorCode: "error_code",
  messageLength: "message_length",
  primaryType: "primary_type",
  methodId: "method_id",
  issuerOrigin: "issuer_origin",
  verifierOrigin: "verifier_origin",
};

export function walletEventToGaEventName(name: string): string {
  return `wallet_${toSnakeCase(name)}`;
}

export function buildWalletGaParams(
  event: IOWSAnalyticsEvent,
  surface: WalletAnalyticsSurface,
): Record<string, string | number | boolean> {
  const params: Record<string, string | number | boolean> = {
    event_category: "wallet",
    wallet_surface: surface,
    wallet_event_name: event.name,
    host_domain: String(event.hostDomain),
  };

  for (const [key, gaKey] of Object.entries(WALLET_FIELD_TO_GA_PARAM)) {
    const value = event[key];
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      params[gaKey] = value;
    }
  }

  return params;
}

export function trackWalletAnalyticsEvent(
  event: IOWSAnalyticsEvent,
  surface: WalletAnalyticsSurface,
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag(
    "event",
    walletEventToGaEventName(event.name),
    buildWalletGaParams(event, surface),
  );
}

export function subscribeWalletAnalytics(
  proxy: OWSProxy,
  surface: WalletAnalyticsSurface,
): () => void {
  return proxy.analytics.on((event) => {
    trackWalletAnalyticsEvent(event, surface);
  });
}

function toSnakeCase(value: string): string {
  return value.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();
}
