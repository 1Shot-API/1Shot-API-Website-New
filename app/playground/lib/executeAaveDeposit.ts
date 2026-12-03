import type { EIP1193Provider } from "@1shotapi/ows-provider";
import {
  EVMAccountAddress,
  EVMChainId,
  HexString,
  type EVMTransactionHash,
} from "@1shotapi/ows-types";
import {
  createPublicClient,
  custom,
  encodeFunctionData,
  erc20Abi,
  erc4626Abi,
  getAddress,
  type Address,
  type Hex,
} from "viem";

import {
  AAVE_V3_WITHDRAW_ALL,
  type IAaveMarket,
} from "../constants/aaveYield";

import { sendCallsAndWait } from "./walletSendCalls";

const aaveV3PoolAbi = [
  {
    type: "function",
    name: "supply",
    stateMutability: "nonpayable",
    inputs: [
      { name: "asset", type: "address" },
      { name: "amount", type: "uint256" },
      { name: "onBehalfOf", type: "address" },
      { name: "referralCode", type: "uint16" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "withdraw",
    stateMutability: "nonpayable",
    inputs: [
      { name: "asset", type: "address" },
      { name: "amount", type: "uint256" },
      { name: "to", type: "address" },
    ],
    outputs: [{ name: "", type: "uint256" }],
  },
] as const;

export interface IExecuteAaveUsdcDepositParams {
  provider: EIP1193Provider;
  account: string;
  amount: bigint;
  market: IAaveMarket;
  onPhase?: (phase: "approve" | "deposit") => void;
}

export interface IExecuteAaveUsdcDepositResult {
  approveHash?: EVMTransactionHash;
  depositHash: EVMTransactionHash;
}

async function sendTransaction(
  provider: EIP1193Provider,
  account: string,
  tx: { to: string; data: string; chainId: number },
): Promise<EVMTransactionHash> {
  const chainId = EVMChainId(
    `0x${tx.chainId.toString(16)}` as `0x${string}`,
  );

  return (await provider.request({
    method: "eth_sendTransaction",
    params: [
      {
        from: EVMAccountAddress(getAddress(account) as `0x${string}`),
        to: EVMAccountAddress(getAddress(tx.to) as `0x${string}`),
        data: HexString(tx.data as Hex),
        value: HexString("0x0"),
        chainId,
      },
    ],
  })) as EVMTransactionHash;
}

export async function executeAaveUsdcDeposit({
  provider,
  account,
  amount,
  market,
  onPhase,
}: IExecuteAaveUsdcDepositParams): Promise<IExecuteAaveUsdcDepositResult> {
  const owner = getAddress(account) as Address;
  const token = getAddress(market.usdc) as Address;
  const target = getAddress(market.target) as Address;

  const client = createPublicClient({
    transport: custom(provider),
  });

  const allowance = await client.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "allowance",
    args: [owner, target],
  });

  onPhase?.("deposit");
  const depositData =
    market.kind === "v3"
      ? (encodeFunctionData({
          abi: aaveV3PoolAbi,
          functionName: "supply",
          args: [token, amount, owner, 0],
        }) as Hex)
      : (encodeFunctionData({
          abi: erc4626Abi,
          functionName: "deposit",
          args: [amount, owner],
        }) as Hex);

  if (allowance >= amount) {
    const depositHash = await sendTransaction(provider, account, {
      to: target,
      data: depositData,
      chainId: market.chainIdNumber,
    });
    return { depositHash };
  }

  const approveData = encodeFunctionData({
    abi: erc20Abi,
    functionName: "approve",
    args: [target, amount],
  }) as Hex;

  const depositHash = await sendCallsAndWait(
    provider,
    account,
    market.chainIdNumber,
    [
      { to: token, data: approveData, value: "0x0" },
      { to: target, data: depositData, value: "0x0" },
    ],
  );

  return { depositHash };
}

export interface IExecuteAaveUsdcWithdrawParams {
  provider: EIP1193Provider;
  account: string;
  amount: bigint;
  market: IAaveMarket;
  /**
   * V4 "assets" is vault.withdraw, "shares" is vault.redeem.
   * V3 "assets" is pool.withdraw of the amount; "max" withdraws the whole position.
   */
  mode: "assets" | "shares" | "max";
  onPhase?: (phase: "withdraw") => void;
}

export interface IExecuteAaveUsdcWithdrawResult {
  withdrawHash: EVMTransactionHash;
}

export async function executeAaveUsdcWithdraw({
  provider,
  account,
  amount,
  market,
  mode,
  onPhase,
}: IExecuteAaveUsdcWithdrawParams): Promise<IExecuteAaveUsdcWithdrawResult> {
  const owner = getAddress(account) as Address;
  const target = getAddress(market.target) as Address;
  const token = getAddress(market.usdc) as Address;

  onPhase?.("withdraw");
  const data = encodeWithdrawData(market, mode, amount, owner, token);

  const withdrawHash = await sendTransaction(provider, account, {
    to: target,
    data,
    chainId: market.chainIdNumber,
  });

  return { withdrawHash };
}

function encodeWithdrawData(
  market: IAaveMarket,
  mode: "assets" | "shares" | "max",
  amount: bigint,
  owner: Address,
  token: Address,
): Hex {
  if (market.kind === "v3") {
    return encodeFunctionData({
      abi: aaveV3PoolAbi,
      functionName: "withdraw",
      args: [token, mode === "max" ? AAVE_V3_WITHDRAW_ALL : amount, owner],
    }) as Hex;
  }

  if (mode === "shares") {
    return encodeFunctionData({
      abi: erc4626Abi,
      functionName: "redeem",
      args: [amount, owner, owner],
    }) as Hex;
  }

  return encodeFunctionData({
    abi: erc4626Abi,
    functionName: "withdraw",
    args: [amount, owner, owner],
  }) as Hex;
}
