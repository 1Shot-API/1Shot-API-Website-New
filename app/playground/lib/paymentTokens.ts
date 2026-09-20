import type { CapabilityToken } from "../../docs/components/relayerBundleUtils";

export function pickPreferredPaymentToken(
  tokens: CapabilityToken[],
): CapabilityToken | undefined {
  return (
    tokens.find((token) => token.symbol === "USDC") ??
    tokens.find((token) => token.symbol === "USDT") ??
    tokens[0]
  );
}

const TOKEN_ICON_BY_SYMBOL: Record<string, string> = {
  USDC: "/images/logos/tokens/CircleUSDC.svg",
  USDT: "/images/logos/tokens/tetherUSD.svg",
  USDG: "/images/logos/tokens/GlobalDollarUSDG.svg",
  MUSD: "/images/logos/tokens/mUSD-icon.svg",
};

export function paymentTokenIconSrc(symbol?: string): string | null {
  if (!symbol) return null;
  return TOKEN_ICON_BY_SYMBOL[symbol.toUpperCase()] ?? null;
}

export function truncateTokenAddress(address: string): string {
  if (address.length <= 14) return address;
  return `${address.slice(0, 8)}…${address.slice(-6)}`;
}
