import {
  decodeFunctionData,
  encodeFunctionData,
  erc20Abi,
  getAddress,
  parseUnits,
} from "viem";
import type { Address, Hex } from "viem";
import { bytesToHex } from "viem/utils";

export type CapabilityToken = {
  address: Address;
  symbol?: string;
  decimals: number | string;
};

export type ChainCapabilities = {
  feeCollector: Address;
  targetAddress: Address;
  tokens: CapabilityToken[];
};

export type FeeData = {
  minFee: string;
  gasPrice: `0x${string}`;
  feeCollector: Address;
  targetAddress?: Address;
  context?: string;
  token: { address: Address; decimals: number | string };
};

export type RelayerExecution = {
  target: Address;
  value: "0x0";
  data: Hex;
};

/** Parse relayer/user token amounts; supports decimal strings, atom strings, and hex. */
export function parseTokenAmount(value: string, decimals: number): bigint {
  const normalized = value.trim();
  if (!normalized) return 0n;
  if (normalized.startsWith("0x")) return BigInt(normalized);
  if (normalized.includes(".")) return parseUnits(normalized, decimals);
  return BigInt(normalized);
}

/** minFee from relayer_getFeeData — atoms or decimal, depending on relayer response. */
export function parseRelayerMinFee(minFee: string, decimals: number): bigint {
  return parseTokenAmount(minFee, decimals);
}

export function parseUserTokenAmount(value: string, decimals: number): bigint {
  return parseTokenAmount(value, decimals);
}

export function tokenDecimals(value: number | string): number {
  return typeof value === "string" ? Number.parseInt(value, 10) : value;
}

export function resolveFeeCollector(
  feeData: FeeData | null,
  capabilities: ChainCapabilities | null,
): Address {
  const candidate = feeData?.feeCollector ?? capabilities?.feeCollector;
  if (!candidate) {
    throw new Error("feeCollector unavailable. Reload chain capabilities or fee data.");
  }
  return getAddress(candidate);
}

export function buildErc20TransferCalldata(recipient: Address, amount: bigint): Hex {
  return encodeFunctionData({
    abi: erc20Abi,
    functionName: "transfer",
    args: [getAddress(recipient), amount],
  });
}

/**
 * Build relayer executions: fee payment to feeCollector, then user work transfer.
 * Both calls target the ERC-20 contract; recipients differ by design.
 */
export function buildFeeAndWorkExecutions(args: {
  tokenAddress: Address;
  feeCollector: Address;
  feeAmount: bigint;
  workRecipient: Address;
  workAmount: bigint;
}): RelayerExecution[] {
  if (args.feeAmount <= 0n) {
    throw new Error("Fee amount must be greater than zero (use relayer minFee).");
  }
  if (args.workAmount < 0n) {
    throw new Error("Work amount cannot be negative.");
  }

  return [
    {
      target: getAddress(args.tokenAddress),
      value: "0x0",
      data: buildErc20TransferCalldata(args.feeCollector, args.feeAmount),
    },
    {
      target: getAddress(args.tokenAddress),
      value: "0x0",
      data: buildErc20TransferCalldata(args.workRecipient, args.workAmount),
    },
  ];
}

/** Multichain fee chain: single ERC-20 transfer to feeCollector. */
export function buildFeeOnlyExecutions(args: {
  tokenAddress: Address;
  feeCollector: Address;
  feeAmount: bigint;
}): RelayerExecution[] {
  if (args.feeAmount <= 0n) {
    throw new Error("Fee amount must be greater than zero (use relayer minFee).");
  }
  return [
    {
      target: getAddress(args.tokenAddress),
      value: "0x0",
      data: buildErc20TransferCalldata(args.feeCollector, args.feeAmount),
    },
  ];
}

/** Multichain work chain: single ERC-20 transfer to user destination. */
export function buildWorkOnlyExecutions(args: {
  tokenAddress: Address;
  workRecipient: Address;
  workAmount: bigint;
}): RelayerExecution[] {
  if (args.workAmount < 0n) {
    throw new Error("Work amount cannot be negative.");
  }
  return [
    {
      target: getAddress(args.tokenAddress),
      value: "0x0",
      data: buildErc20TransferCalldata(args.workRecipient, args.workAmount),
    },
  ];
}

export type ExecutionPlanPreview = {
  delegationTo: Address;
  feeRecipient: Address;
  feeAmount: bigint;
  workRecipient: Address;
  workAmount: bigint;
};

/** Decode planned ERC-20 transfers to verify fee vs work recipients before signing. */
export function previewExecutionPlan(args: {
  delegationTo: Address;
  tokenAddress: Address;
  feeCollector: Address;
  feeAmount: bigint;
  workRecipient: Address;
  workAmount: bigint;
}): ExecutionPlanPreview {
  const executions = buildFeeAndWorkExecutions({
    tokenAddress: args.tokenAddress,
    feeCollector: args.feeCollector,
    feeAmount: args.feeAmount,
    workRecipient: args.workRecipient,
    workAmount: args.workAmount,
  });

  const feeTransfer = decodeFunctionData({ abi: erc20Abi, data: executions[0].data });
  const workTransfer = decodeFunctionData({ abi: erc20Abi, data: executions[1].data });

  if (feeTransfer.functionName !== "transfer" || workTransfer.functionName !== "transfer") {
    throw new Error("Expected ERC-20 transfer executions in bundle preview.");
  }

  return {
    delegationTo: getAddress(args.delegationTo),
    feeRecipient: getAddress(feeTransfer.args[0] as Address),
    feeAmount: feeTransfer.args[1] as bigint,
    workRecipient: getAddress(workTransfer.args[0] as Address),
    workAmount: workTransfer.args[1] as bigint,
  };
}

export function toRelayerJson(value: unknown): unknown {
  if (value === null || value === undefined) return value;
  if (typeof value === "bigint") return `0x${value.toString(16)}`;
  if (value instanceof Uint8Array) return bytesToHex(value);
  if (Array.isArray(value)) return value.map(toRelayerJson);
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = toRelayerJson(v);
    return out;
  }
  return value;
}
