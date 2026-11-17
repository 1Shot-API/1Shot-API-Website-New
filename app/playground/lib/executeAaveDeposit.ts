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
  AAVE_USDC_VAULT_ADDRESS,
  ARC_MAINNET_CHAIN_ID_NUMBER,
  ARC_USDC_ADDRESS,
} from "../constants/aaveYield";

export interface IExecuteAaveUsdcDepositParams {
  provider: EIP1193Provider;
  account: string;
  amount: bigint;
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
  onPhase,
}: IExecuteAaveUsdcDepositParams): Promise<IExecuteAaveUsdcDepositResult> {
  const owner = getAddress(account) as Address;
  const token = getAddress(ARC_USDC_ADDRESS) as Address;
  const vault = getAddress(AAVE_USDC_VAULT_ADDRESS) as Address;

  const client = createPublicClient({
    transport: custom(provider),
  });

  const allowance = await client.readContract({
    address: token,
    abi: erc20Abi,
    functionName: "allowance",
    args: [owner, vault],
  });

  let approveHash: EVMTransactionHash | undefined;
  if (allowance < amount) {
    onPhase?.("approve");
    const data = encodeFunctionData({
      abi: erc20Abi,
      functionName: "approve",
      args: [vault, amount],
    }) as Hex;

    approveHash = await sendTransaction(provider, account, {
      to: token,
      data,
      chainId: ARC_MAINNET_CHAIN_ID_NUMBER,
    });
  }

  onPhase?.("deposit");
  const depositData = encodeFunctionData({
    abi: erc4626Abi,
    functionName: "deposit",
    args: [amount, owner],
  }) as Hex;

  const depositHash = await sendTransaction(provider, account, {
    to: vault,
    data: depositData,
    chainId: ARC_MAINNET_CHAIN_ID_NUMBER,
  });

  return approveHash ? { approveHash, depositHash } : { depositHash };
}

export interface IExecuteAaveUsdcWithdrawParams {
  provider: EIP1193Provider;
  account: string;
  amount: bigint;
  /** "assets" calls withdraw; "shares" calls redeem of the full share balance. */
  mode: "assets" | "shares";
  onPhase?: (phase: "withdraw") => void;
}

export interface IExecuteAaveUsdcWithdrawResult {
  withdrawHash: EVMTransactionHash;
}

export async function executeAaveUsdcWithdraw({
  provider,
  account,
  amount,
  mode,
  onPhase,
}: IExecuteAaveUsdcWithdrawParams): Promise<IExecuteAaveUsdcWithdrawResult> {
  const owner = getAddress(account) as Address;
  const vault = getAddress(AAVE_USDC_VAULT_ADDRESS) as Address;

  onPhase?.("withdraw");
  const data = (
    mode === "assets"
      ? encodeFunctionData({
          abi: erc4626Abi,
          functionName: "withdraw",
          args: [amount, owner, owner],
        })
      : encodeFunctionData({
          abi: erc4626Abi,
          functionName: "redeem",
          args: [amount, owner, owner],
        })
  ) as Hex;

  const withdrawHash = await sendTransaction(provider, account, {
    to: vault,
    data,
    chainId: ARC_MAINNET_CHAIN_ID_NUMBER,
  });

  return { withdrawHash };
}
