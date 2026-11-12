import { getAddress } from "viem";

import type { ChainCapabilities } from "../../docs/components/relayerBundleUtils";
import { relayerUrlForChain } from "../../docs/lib/relayer-env";

async function relayerRpc<T>(
  url: string,
  method: string,
  params: unknown,
): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = (await res.json()) as {
    result?: T;
    error?: { message: string };
  };
  if (!res.ok || json.error || json.result === undefined) {
    throw new Error(json.error?.message ?? `HTTP ${res.status}`);
  }
  return json.result;
}

function decimalChainIdFromHex(chainIdHex: string): string {
  return BigInt(chainIdHex).toString();
}

/** Full relayer capabilities for one chain (payment tokens, feeCollector, targetAddress). */
export async function fetchRelayerChainCapabilities(
  chainIdHex: string,
): Promise<ChainCapabilities | null> {
  if (!chainIdHex.startsWith("0x")) {
    return null;
  }
  const decimalChainId = decimalChainIdFromHex(chainIdHex);
  const url = relayerUrlForChain(decimalChainId);
  const caps = await relayerRpc<Record<string, ChainCapabilities>>(
    url,
    "relayer_getCapabilities",
    [decimalChainId],
  );
  return caps[decimalChainId] ?? null;
}

/** Fetch the 1Shot relayer redemption (delegate) address for a hex chain id. */
export async function fetchRelayerTargetAddress(
  chainIdHex: string,
): Promise<string> {
  const chainCaps = await fetchRelayerChainCapabilities(chainIdHex);
  const targetAddress = chainCaps?.targetAddress;
  if (!targetAddress) {
    throw new Error(
      `No relayer targetAddress for chain ${decimalChainIdFromHex(chainIdHex)}. This chain may not support delegated execution.`,
    );
  }
  return getAddress(targetAddress);
}
