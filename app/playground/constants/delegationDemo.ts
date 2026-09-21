import {
  ConversionUtils,
  EVMAccountAddress,
  EVMChainId,
  type IExecutionPermissionRequest,
  type SupportedExecutionPermissions,
} from "@1shotapi/ows-types";
import { getAddress, isAddress, isHex, parseUnits } from "viem";
import {
  chainIdToNumber,
  DEMO_LIFI_DIAMOND_BASE,
  DEMO_LIFI_QUOTE_SIGNER,
  findPlaygroundChain,
  type IPlaygroundChain,
} from "./walletCatalog";

export const ERC20_TOKEN_PERIODIC = "erc20-token-periodic";
export const LIFI_SWAP_PERIODIC = "lifi-swap-periodic";
export const LIFI_SWAP_APPROVE = "lifi-swap-approve";

export const DEFAULT_LIFI_SLIPPAGE_BPS = 50;
export const DEFAULT_LIFI_PERIOD_AMOUNT = "1.0";

export const PERIOD_INTERVAL_OPTIONS = [
  { label: "Hour", seconds: 3600 },
  { label: "Day", seconds: 86_400 },
  { label: "Week", seconds: 604_800 },
] as const;

export const DEFAULT_PERIOD_INTERVAL_SECONDS = 86_400;
export const DEFAULT_LIFETIME_SECONDS = 604_800;
export const DEFAULT_AMOUNT_PER_PERIOD = "1.0";
export const DEFAULT_ERC20_PERIODIC_MEMO = "Periodic USDC transfer budget.";

export interface IDelegationTokenOption {
  address: string;
  symbol: string;
  decimals: number;
}

export interface IErc20PeriodicDelegationParams {
  chainId: string;
  delegateAddress: string;
  tokenAddress: string;
  tokenDecimals: number;
  amountPerPeriod: string;
  periodIntervalSeconds: number;
  startDateSeconds: number;
  lifetimeSeconds: number;
  userMemo?: string;
}

export function delegationTokensForChain(
  chainId: string,
): readonly IDelegationTokenOption[] {
  const chain = findPlaygroundChain(chainId);
  if (!chain) return [];

  const tokens: IDelegationTokenOption[] = [];
  if (chain.primaryStablecoin.symbol === "USDC") {
    tokens.push({
      address: chain.primaryStablecoin.address,
      symbol: chain.primaryStablecoin.symbol,
      decimals: chain.primaryStablecoin.decimals,
    });
  }
  if (chain.usdt) {
    tokens.push({
      address: chain.usdt.address,
      symbol: chain.usdt.symbol,
      decimals: chain.usdt.decimals,
    });
  }
  return tokens;
}

export function supportedTypesForChain(
  supported: SupportedExecutionPermissions,
  chainId: string,
): string[] {
  const key = chainId.toLowerCase();
  return Object.entries(supported)
    .filter(([, entry]) =>
      entry.chainIds.some((id) => String(id).toLowerCase() === key),
    )
    .map(([type]) => type);
}

export function permissionTypeLabel(type: string): string {
  if (type === ERC20_TOKEN_PERIODIC) {
    return "ERC-20 periodic transfer";
  }
  if (type === LIFI_SWAP_PERIODIC) {
    return "LiFi periodic swap";
  }
  if (type === LIFI_SWAP_APPROVE) {
    return "LiFi ERC-20 approve";
  }
  return type;
}

export interface ILiFiSwapPeriodicFormValues {
  lifiDiamond: string;
  inputToken: string;
  outputAssetId: string;
  outputRecipient: string;
  destinationChainId: string;
  quoteSigner: string;
  periodAmount: string;
  periodDuration: number;
  startDateSeconds: number;
  slippageBps: string;
}

export function demoLiFiOutputTokenAddress(
  chain: IPlaygroundChain | undefined,
): string | null {
  if (!chain) return null;
  const address =
    chain.lifiDemoOutput?.address ??
    chain.usdt?.address ??
    chain.primaryStablecoin.address;
  return address;
}

export function defaultLiFiSwapPeriodicValues(
  chainId: string,
  account: string | null,
): ILiFiSwapPeriodicFormValues {
  const chain = findPlaygroundChain(chainId);
  const tokens = delegationTokensForChain(chainId);
  const inputToken = tokens[0]?.address ?? "";
  const outputTokenAddress = demoLiFiOutputTokenAddress(chain);
  const outputAssetId =
    outputTokenAddress != null && isAddress(outputTokenAddress)
      ? ConversionUtils.addressToBytes32Hex(
          getAddress(outputTokenAddress as `0x${string}`),
        )
      : "";
  const accountAddress =
    account != null && isAddress(account)
      ? getAddress(account as `0x${string}`)
      : null;
  const outputRecipient =
    accountAddress != null
      ? ConversionUtils.addressToBytes32Hex(accountAddress)
      : "";
  const quoteSigner =
    accountAddress ??
    (isAddress(DEMO_LIFI_QUOTE_SIGNER)
      ? getAddress(DEMO_LIFI_QUOTE_SIGNER as `0x${string}`)
      : "");
  return {
    lifiDiamond: DEMO_LIFI_DIAMOND_BASE,
    inputToken,
    outputAssetId,
    outputRecipient,
    destinationChainId: String(chainIdToNumber(chainId)),
    quoteSigner,
    periodAmount: DEFAULT_LIFI_PERIOD_AMOUNT,
    periodDuration: DEFAULT_PERIOD_INTERVAL_SECONDS,
    startDateSeconds: defaultStartDateSeconds(),
    slippageBps: String(DEFAULT_LIFI_SLIPPAGE_BPS),
  };
}

function isBytes32Hex(value: string): boolean {
  if (!isHex(value)) return false;
  return (value.length - 2) / 2 === 32;
}

export function isLiFiSwapPeriodicFormValid(params: {
  tokens: readonly IDelegationTokenOption[];
  lifiDiamond: string;
  inputToken: string;
  outputAssetId: string;
  outputRecipient: string;
  destinationChainId: string;
  quoteSigner: string;
  periodAmount: string;
  periodDuration: number;
  startDateSeconds: number;
  slippageBps: string;
}): boolean {
  if (params.tokens.length === 0) return false;
  if (!isAddress(params.lifiDiamond)) return false;
  if (
    !params.tokens.some(
      (token) =>
        token.address.toLowerCase() === params.inputToken.toLowerCase(),
    )
  ) {
    return false;
  }
  if (!isBytes32Hex(params.outputAssetId)) return false;
  if (!isBytes32Hex(params.outputRecipient)) return false;
  if (!isAddress(params.quoteSigner)) return false;
  const destChainId = Number(params.destinationChainId.trim());
  if (!Number.isFinite(destChainId) || destChainId <= 0) return false;
  const amount = Number(params.periodAmount.trim());
  if (!Number.isFinite(amount) || amount <= 0) return false;
  if (
    !PERIOD_INTERVAL_OPTIONS.some(
      (option) => option.seconds === params.periodDuration,
    )
  ) {
    return false;
  }
  if (params.startDateSeconds <= 0) return false;
  const slippage = Number(params.slippageBps.trim());
  if (
    !Number.isFinite(slippage) ||
    !Number.isInteger(slippage) ||
    slippage < 0 ||
    slippage >= 10_000
  ) {
    return false;
  }
  return true;
}

export interface ILiFiSwapPeriodicDelegationParams {
  chainId: string;
  delegateAddress: string;
  lifiDiamond: string;
  inputToken: string;
  tokenDecimals: number;
  outputAssetId: string;
  outputRecipient: string;
  destinationChainId: string;
  quoteSigner: string;
  periodAmount: string;
  periodDuration: number;
  startDateSeconds: number;
  slippageBps: string;
}

export function buildLiFiSwapPeriodicRequest(
  params: ILiFiSwapPeriodicDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const amountTrimmed = params.periodAmount.trim();
  const periodAmount = parseUnits(amountTrimmed, params.tokenDecimals);
  const slippageBps = Number(params.slippageBps.trim());

  return {
    chainId: EVMChainId(params.chainId as `0x${string}`),
    to: EVMAccountAddress(getAddress(params.delegateAddress as `0x${string}`)),
    permission: {
      type: LIFI_SWAP_PERIODIC,
      isAdjustmentAllowed: true,
      data: {
        lifiDiamond: getAddress(params.lifiDiamond as `0x${string}`),
        tokenAddress: getAddress(params.inputToken as `0x${string}`),
        outputAssetId: params.outputAssetId,
        outputRecipient: params.outputRecipient,
        destinationChainId: params.destinationChainId.trim(),
        quoteSigner: getAddress(params.quoteSigner as `0x${string}`),
        periodAmount: `0x${periodAmount.toString(16)}`,
        periodDuration: params.periodDuration,
        startDate: params.startDateSeconds,
        slippageBps,
      },
    },
  };
}

export interface ILiFiSwapApproveDelegationParams {
  chainId: string;
  delegateAddress: string;
  tokenAddress: string;
  spender: string;
}

export function buildLiFiSwapApproveRequest(
  params: ILiFiSwapApproveDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  return {
    chainId: EVMChainId(params.chainId as `0x${string}`),
    to: EVMAccountAddress(getAddress(params.delegateAddress as `0x${string}`)),
    permission: {
      type: LIFI_SWAP_APPROVE,
      isAdjustmentAllowed: true,
      data: {
        tokenAddress: getAddress(params.tokenAddress as `0x${string}`),
        spender: getAddress(params.spender as `0x${string}`),
      },
    },
  };
}

export function isLiFiSwapApproveFormValid(params: {
  tokens: readonly IDelegationTokenOption[];
  tokenAddress: string;
  spender: string;
}): boolean {
  if (params.tokens.length === 0) return false;
  if (
    !params.tokens.some(
      (token) =>
        token.address.toLowerCase() === params.tokenAddress.toLowerCase(),
    )
  ) {
    return false;
  }
  return isAddress(params.spender);
}

export function unixToDatetimeLocalValue(unixSeconds: number): string {
  const date = new Date(unixSeconds * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function datetimeLocalValueToUnix(value: string): number | null {
  if (!value.trim()) return null;
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) return null;
  return Math.floor(parsed / 1000);
}

export function defaultStartDateSeconds(): number {
  return Math.floor(Date.now() / 1000);
}

export function buildErc20PeriodicRequest(
  params: IErc20PeriodicDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const amountTrimmed = params.amountPerPeriod.trim();
  const periodAmount = parseUnits(amountTrimmed, params.tokenDecimals);
  const expiry = params.startDateSeconds + params.lifetimeSeconds;
  const memoTrimmed = params.userMemo?.trim();

  return {
    chainId: EVMChainId(params.chainId as `0x${string}`),
    to: EVMAccountAddress(getAddress(params.delegateAddress as `0x${string}`)),
    permission: {
      type: ERC20_TOKEN_PERIODIC,
      isAdjustmentAllowed: true,
      data: {
        tokenAddress: getAddress(params.tokenAddress as `0x${string}`),
        periodAmount: `0x${periodAmount.toString(16)}`,
        periodDuration: params.periodIntervalSeconds,
        startDate: params.startDateSeconds,
        ...(memoTrimmed ? { justification: memoTrimmed } : {}),
      },
    },
    rules: [{ type: "expiry", data: { expiry } }],
  };
}

export function isErc20PeriodicFormValid(params: {
  tokens: readonly IDelegationTokenOption[];
  tokenAddress: string;
  amountPerPeriod: string;
  periodIntervalSeconds: number;
  startDateSeconds: number | null;
  lifetimeSeconds: number;
}): boolean {
  if (params.tokens.length === 0) return false;
  if (
    !params.tokens.some(
      (token) =>
        token.address.toLowerCase() === params.tokenAddress.toLowerCase(),
    )
  ) {
    return false;
  }
  const amount = Number(params.amountPerPeriod.trim());
  if (!Number.isFinite(amount) || amount <= 0) return false;
  if (
    !PERIOD_INTERVAL_OPTIONS.some(
      (option) => option.seconds === params.periodIntervalSeconds,
    )
  ) {
    return false;
  }
  if (params.startDateSeconds === null || params.startDateSeconds < 0) {
    return false;
  }
  if (!Number.isFinite(params.lifetimeSeconds) || params.lifetimeSeconds <= 0) {
    return false;
  }
  return true;
}
