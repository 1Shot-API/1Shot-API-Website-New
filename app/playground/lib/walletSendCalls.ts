import type { EIP1193Provider } from "@1shotapi/ows-provider";
import {
  EVMAccountAddress,
  EVMChainId,
  EVMTransactionHash,
  HexString,
  type EVMTransactionHash as EVMTransactionHashType,
} from "@1shotapi/ows-types";
import { getAddress } from "viem";

export interface IWalletCall {
  to: string;
  data: string;
  value?: string;
}

const POLL_ATTEMPTS = 20;
const POLL_MS = 1000;

function chainIdHex(chainId: number): EVMChainId {
  return EVMChainId(`0x${chainId.toString(16)}` as `0x${string}`);
}

function receiptHash(
  receipts: ReadonlyArray<{ transactionHash?: string }> | undefined,
): string | null {
  if (!receipts || receipts.length === 0) return null;
  for (let index = receipts.length - 1; index >= 0; index -= 1) {
    const hash = receipts[index]?.transactionHash;
    if (typeof hash === "string" && hash.startsWith("0x")) return hash;
  }
  return null;
}

/** Approve plus the action that spends it, confirmed as one wallet batch. */
export async function sendCallsAndWait(
  provider: EIP1193Provider,
  account: string,
  chainId: number,
  calls: readonly IWalletCall[],
): Promise<EVMTransactionHashType> {
  const sent = await provider.request({
    method: "wallet_sendCalls",
    params: [
      {
        version: "2.0.0",
        from: EVMAccountAddress(getAddress(account) as `0x${string}`),
        chainId: chainIdHex(chainId),
        atomicRequired: true,
        calls: calls.map((call) => ({
          to: EVMAccountAddress(getAddress(call.to) as `0x${string}`),
          data: HexString(call.data as `0x${string}`),
          value: HexString((call.value ?? "0x0") as `0x${string}`),
        })),
      },
    ],
  });

  for (let attempt = 0; attempt < POLL_ATTEMPTS; attempt += 1) {
    const status = await provider.request({
      method: "wallet_getCallsStatus",
      params: [sent.id],
    });
    if (status.status === 200 || status.status === 400 || status.status === 500) {
      if (status.status !== 200) {
        throw new Error(`Batch failed with status ${status.status}`);
      }
      const hash = receiptHash(status.receipts);
      if (!hash) {
        throw new Error("Batch confirmed without a transaction hash");
      }
      return EVMTransactionHash(hash as `0x${string}`);
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }

  throw new Error("Timed out waiting for the batch");
}
