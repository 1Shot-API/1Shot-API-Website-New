import type { EIP1193Provider } from "@1shotapi/ows-provider";
import type { ClientEvmSigner } from "@x402/evm";

/** EIP-712 payloads from @x402/evm use bigint for uint256 fields; JSON-RPC must not. */
function toJsonSafeTypedData(value: unknown): unknown {
  if (typeof value === "bigint") {
    return value.toString();
  }
  if (Array.isArray(value)) {
    return value.map(toJsonSafeTypedData);
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, entry]) => [
        key,
        toJsonSafeTypedData(entry),
      ]),
    );
  }
  return value;
}

export function createX402Eip1193Signer(
  provider: EIP1193Provider,
  address: `0x${string}`,
): ClientEvmSigner {
  return {
    address,
    async signTypedData({ domain, types, primaryType, message }) {
      const typedData = toJsonSafeTypedData({
        domain,
        types,
        primaryType,
        message,
      }) as {
        domain: Record<string, unknown>;
        types: Record<string, unknown>;
        primaryType: string;
        message: Record<string, unknown>;
      };

      return (await provider.request({
        method: "eth_signTypedData_v4",
        params: [address, typedData],
      })) as `0x${string}`;
    },
  };
}
