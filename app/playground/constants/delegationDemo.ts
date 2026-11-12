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
export const ERC20_TRANSFER_AMOUNT = "erc20-transfer-amount";
export const ERC20_STREAMING = "erc20-streaming";
export const NATIVE_TRANSFER_AMOUNT = "native-transfer-amount";
export const NATIVE_STREAMING = "native-streaming";
export const NATIVE_PERIOD_TRANSFER = "native-period-transfer";
export const ERC721_TRANSFER = "erc721-transfer";
export const OWNERSHIP_TRANSFER = "ownership-transfer";
export const FUNCTION_CALL = "function-call";
export const LIFI_SWAP_PERIODIC = "lifi-swap-periodic";
export const LIFI_SWAP_APPROVE = "lifi-swap-approve";

export const NATIVE_DECIMALS = 18;
export const DEFAULT_MAX_AMOUNT = "1.0";
export const DEFAULT_INITIAL_AMOUNT = "0";
export const DEFAULT_AMOUNT_PER_SECOND = "0.0001";
export const DEFAULT_FUNCTION_CALL_MAX_VALUE = "0";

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
export const DEFAULT_ERC20_PERIODIC_MEMO = "Periodic stablecoin transfer budget.";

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
  const primary = chain.primaryStablecoin;
  if (primary.address) {
    tokens.push({
      address: primary.address,
      symbol: primary.symbol,
      decimals: primary.decimals,
    });
  }
  if (
    chain.usdt &&
    chain.usdt.address.toLowerCase() !== primary.address.toLowerCase()
  ) {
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
  if (type === ERC20_TRANSFER_AMOUNT) {
    return "ERC-20 capped transfer";
  }
  if (type === ERC20_STREAMING) {
    return "ERC-20 streaming";
  }
  if (type === NATIVE_TRANSFER_AMOUNT) {
    return "Native capped transfer";
  }
  if (type === NATIVE_STREAMING) {
    return "Native streaming";
  }
  if (type === NATIVE_PERIOD_TRANSFER) {
    return "Native periodic transfer";
  }
  if (type === ERC721_TRANSFER) {
    return "ERC-721 transfer";
  }
  if (type === OWNERSHIP_TRANSFER) {
    return "Ownership transfer";
  }
  if (type === FUNCTION_CALL) {
    return "Function call";
  }
  return type;
}

const DEFAULT_USER_MEMO_BY_PERMISSION_TYPE: Record<string, string> = {
  [ERC20_TOKEN_PERIODIC]: DEFAULT_ERC20_PERIODIC_MEMO,
  [ERC20_TRANSFER_AMOUNT]:
    "One-time capped ERC-20 transfer allowance for the delegate.",
  [ERC20_STREAMING]:
    "Streaming ERC-20 payment authorization with rate and lifetime limits.",
  [NATIVE_TRANSFER_AMOUNT]:
    "One-time capped native token transfer allowance for the delegate.",
  [NATIVE_STREAMING]:
    "Streaming native token payment authorization with rate and lifetime limits.",
  [NATIVE_PERIOD_TRANSFER]:
    "Periodic native token transfer budget for the delegate.",
  [ERC721_TRANSFER]:
    "Allow the delegate to transfer the specified NFT within the grant window.",
  [OWNERSHIP_TRANSFER]:
    "Allow ownership transfer on the specified contract within the grant window.",
  [FUNCTION_CALL]:
    "Allow the delegate to call approved functions on the listed targets.",
  [LIFI_SWAP_PERIODIC]:
    "Scheduled LiFi swap execution via the 1Shot relayer.",
  [LIFI_SWAP_APPROVE]:
    "ERC-20 approval so LiFi can pull swap input tokens for periodic swaps.",
};

export function defaultUserMemoForPermissionType(type: string): string {
  return DEFAULT_USER_MEMO_BY_PERMISSION_TYPE[type] ?? "";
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

export function isBytes32Hex(value: string): boolean {
  if (!isHex(value)) return false;
  return (value.length - 2) / 2 === 32;
}

export function isSelectorHex(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed.startsWith("0x")) return false;
  return /^0x[0-9a-fA-F]{8}$/.test(trimmed);
}

export function parseTokenId(value: string): bigint | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    if (trimmed.startsWith("0x")) {
      return BigInt(trimmed);
    }
    if (/^\d+$/.test(trimmed)) {
      return BigInt(trimmed);
    }
  } catch {
    return null;
  }
  return null;
}

export interface IAllowedCalldataEntry {
  startIndex: number;
  value: string;
}

export type IFunctionCallCalldataMode = "none" | "allowed" | "exact";

export function buildPermissionLifetimeRules(
  startDateSeconds: number,
  lifetimeSeconds: number,
): IExecutionPermissionRequest["rules"] {
  if (!Number.isFinite(lifetimeSeconds) || lifetimeSeconds <= 0) {
    return undefined;
  }
  return [
    {
      type: "timestamp",
      data: {
        afterThreshold: startDateSeconds,
        beforeThreshold: startDateSeconds + lifetimeSeconds,
      },
    },
  ];
}

function requestBase(
  chainId: string,
  delegateAddress: string,
  permissionType: string,
  data: Record<string, unknown>,
  rules?: IExecutionPermissionRequest["rules"],
): Omit<IExecutionPermissionRequest, "from"> {
  return {
    chainId: EVMChainId(chainId as `0x${string}`),
    to: EVMAccountAddress(getAddress(delegateAddress as `0x${string}`)),
    permission: {
      type: permissionType,
      isAdjustmentAllowed: true,
      data,
    },
    ...(rules && rules.length > 0 ? { rules } : {}),
  };
}

function tokenInList(
  tokens: readonly IDelegationTokenOption[],
  tokenAddress: string,
): boolean {
  return tokens.some(
    (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
  );
}

export function isValidDecimal(
  value: string,
  options: { allowZero: boolean },
): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const amount = Number(trimmed);
  if (!Number.isFinite(amount)) return false;
  if (options.allowZero) return amount >= 0;
  return amount > 0;
}

function positiveDecimal(value: string): boolean {
  return isValidDecimal(value, { allowZero: false });
}

function nonNegativeDecimal(value: string): boolean {
  return isValidDecimal(value, { allowZero: true });
}

function validLifetime(lifetimeSeconds: number): boolean {
  return Number.isFinite(lifetimeSeconds) && lifetimeSeconds > 0;
}

function validPeriodDuration(periodDuration: number): boolean {
  return PERIOD_INTERVAL_OPTIONS.some(
    (option) => option.seconds === periodDuration,
  );
}

export interface IErc20TransferAmountFormValues {
  tokenAddress: string;
  maxAmount: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultErc20TransferAmountValues(
  chainId: string,
): IErc20TransferAmountFormValues {
  const tokens = delegationTokensForChain(chainId);
  return {
    tokenAddress: tokens[0]?.address ?? "",
    maxAmount: DEFAULT_MAX_AMOUNT,
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

export function isErc20TransferAmountFormValid(params: {
  tokens: readonly IDelegationTokenOption[];
  tokenAddress: string;
  maxAmount: string;
  lifetimeSeconds: number;
}): boolean {
  if (params.tokens.length === 0) return false;
  if (!tokenInList(params.tokens, params.tokenAddress)) return false;
  if (!positiveDecimal(params.maxAmount)) return false;
  return validLifetime(params.lifetimeSeconds);
}

export interface IErc20TransferAmountDelegationParams {
  chainId: string;
  delegateAddress: string;
  tokenAddress: string;
  tokenDecimals: number;
  maxAmount: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildErc20TransferAmountRequest(
  params: IErc20TransferAmountDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const maxAmount = parseUnits(params.maxAmount.trim(), params.tokenDecimals);
  return requestBase(
    params.chainId,
    params.delegateAddress,
    ERC20_TRANSFER_AMOUNT,
    {
      tokenAddress: getAddress(params.tokenAddress as `0x${string}`),
      maxAmount: `0x${maxAmount.toString(16)}`,
    },
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export interface IErc20StreamingFormValues {
  tokenAddress: string;
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultErc20StreamingValues(
  chainId: string,
): IErc20StreamingFormValues {
  const tokens = delegationTokensForChain(chainId);
  return {
    tokenAddress: tokens[0]?.address ?? "",
    initialAmount: DEFAULT_INITIAL_AMOUNT,
    maxAmount: DEFAULT_MAX_AMOUNT,
    amountPerSecond: DEFAULT_AMOUNT_PER_SECOND,
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

export function isErc20StreamingFormValid(params: {
  tokens: readonly IDelegationTokenOption[];
  tokenAddress: string;
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}): boolean {
  if (params.tokens.length === 0) return false;
  if (!tokenInList(params.tokens, params.tokenAddress)) return false;
  if (!nonNegativeDecimal(params.initialAmount)) return false;
  if (!positiveDecimal(params.maxAmount)) return false;
  if (!positiveDecimal(params.amountPerSecond)) return false;
  if (params.startDateSeconds < 0) return false;
  return validLifetime(params.lifetimeSeconds);
}

export interface IErc20StreamingDelegationParams {
  chainId: string;
  delegateAddress: string;
  tokenAddress: string;
  tokenDecimals: number;
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildErc20StreamingRequest(
  params: IErc20StreamingDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const initialAmount = parseUnits(
    params.initialAmount.trim(),
    params.tokenDecimals,
  );
  const maxAmount = parseUnits(params.maxAmount.trim(), params.tokenDecimals);
  const amountPerSecond = parseUnits(
    params.amountPerSecond.trim(),
    params.tokenDecimals,
  );
  return requestBase(
    params.chainId,
    params.delegateAddress,
    ERC20_STREAMING,
    {
      tokenAddress: getAddress(params.tokenAddress as `0x${string}`),
      initialAmount: `0x${initialAmount.toString(16)}`,
      maxAmount: `0x${maxAmount.toString(16)}`,
      amountPerSecond: `0x${amountPerSecond.toString(16)}`,
      startTime: params.startDateSeconds,
    },
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export interface INativeTransferAmountFormValues {
  maxAmount: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultNativeTransferAmountValues(): INativeTransferAmountFormValues {
  return {
    maxAmount: DEFAULT_MAX_AMOUNT,
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

export function isNativeTransferAmountFormValid(params: {
  maxAmount: string;
  lifetimeSeconds: number;
}): boolean {
  if (!positiveDecimal(params.maxAmount)) return false;
  return validLifetime(params.lifetimeSeconds);
}

export interface INativeTransferAmountDelegationParams {
  chainId: string;
  delegateAddress: string;
  maxAmount: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildNativeTransferAmountRequest(
  params: INativeTransferAmountDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const maxAmount = parseUnits(params.maxAmount.trim(), NATIVE_DECIMALS);
  return requestBase(
    params.chainId,
    params.delegateAddress,
    NATIVE_TRANSFER_AMOUNT,
    {
      maxAmount: `0x${maxAmount.toString(16)}`,
    },
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export interface INativeStreamingFormValues {
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultNativeStreamingValues(): INativeStreamingFormValues {
  return {
    initialAmount: DEFAULT_INITIAL_AMOUNT,
    maxAmount: DEFAULT_MAX_AMOUNT,
    amountPerSecond: DEFAULT_AMOUNT_PER_SECOND,
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

export function isNativeStreamingFormValid(params: {
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}): boolean {
  if (!nonNegativeDecimal(params.initialAmount)) return false;
  if (!positiveDecimal(params.maxAmount)) return false;
  if (!positiveDecimal(params.amountPerSecond)) return false;
  if (params.startDateSeconds < 0) return false;
  return validLifetime(params.lifetimeSeconds);
}

export interface INativeStreamingDelegationParams {
  chainId: string;
  delegateAddress: string;
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildNativeStreamingRequest(
  params: INativeStreamingDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const initialAmount = parseUnits(params.initialAmount.trim(), NATIVE_DECIMALS);
  const maxAmount = parseUnits(params.maxAmount.trim(), NATIVE_DECIMALS);
  const amountPerSecond = parseUnits(
    params.amountPerSecond.trim(),
    NATIVE_DECIMALS,
  );
  return requestBase(
    params.chainId,
    params.delegateAddress,
    NATIVE_STREAMING,
    {
      initialAmount: `0x${initialAmount.toString(16)}`,
      maxAmount: `0x${maxAmount.toString(16)}`,
      amountPerSecond: `0x${amountPerSecond.toString(16)}`,
      startTime: params.startDateSeconds,
    },
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export interface INativePeriodTransferFormValues {
  periodAmount: string;
  periodDuration: number;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultNativePeriodTransferValues(): INativePeriodTransferFormValues {
  return {
    periodAmount: DEFAULT_AMOUNT_PER_PERIOD,
    periodDuration: DEFAULT_PERIOD_INTERVAL_SECONDS,
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

export function isNativePeriodTransferFormValid(params: {
  periodAmount: string;
  periodDuration: number;
  startDateSeconds: number;
  lifetimeSeconds: number;
}): boolean {
  if (!positiveDecimal(params.periodAmount)) return false;
  if (!validPeriodDuration(params.periodDuration)) return false;
  if (params.startDateSeconds < 0) return false;
  return validLifetime(params.lifetimeSeconds);
}

export interface INativePeriodTransferDelegationParams {
  chainId: string;
  delegateAddress: string;
  periodAmount: string;
  periodDuration: number;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildNativePeriodTransferRequest(
  params: INativePeriodTransferDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const periodAmount = parseUnits(params.periodAmount.trim(), NATIVE_DECIMALS);
  return requestBase(
    params.chainId,
    params.delegateAddress,
    NATIVE_PERIOD_TRANSFER,
    {
      periodAmount: `0x${periodAmount.toString(16)}`,
      periodDuration: params.periodDuration,
      startDate: params.startDateSeconds,
    },
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export interface IErc721TransferFormValues {
  tokenAddress: string;
  tokenId: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultErc721TransferValues(): IErc721TransferFormValues {
  return {
    tokenAddress: "",
    tokenId: "1",
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

export function isErc721TransferFormValid(params: {
  tokenAddress: string;
  tokenId: string;
  lifetimeSeconds: number;
}): boolean {
  if (!isAddress(params.tokenAddress.trim())) return false;
  if (parseTokenId(params.tokenId) === null) return false;
  return validLifetime(params.lifetimeSeconds);
}

export interface IErc721TransferDelegationParams {
  chainId: string;
  delegateAddress: string;
  tokenAddress: string;
  tokenId: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildErc721TransferRequest(
  params: IErc721TransferDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const tokenId = parseTokenId(params.tokenId);
  if (tokenId === null) {
    throw new Error("Invalid token ID");
  }
  return requestBase(
    params.chainId,
    params.delegateAddress,
    ERC721_TRANSFER,
    {
      tokenAddress: getAddress(params.tokenAddress as `0x${string}`),
      tokenId: `0x${tokenId.toString(16)}`,
    },
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export interface IOwnershipTransferFormValues {
  contractAddress: string;
  newOwner: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultOwnershipTransferValues(
  account: string | null,
): IOwnershipTransferFormValues {
  const newOwner =
    account != null && isAddress(account)
      ? getAddress(account as `0x${string}`)
      : "";
  return {
    contractAddress: "",
    newOwner,
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

export function isOwnershipTransferFormValid(params: {
  contractAddress: string;
  newOwner: string;
  lifetimeSeconds: number;
}): boolean {
  if (!isAddress(params.contractAddress.trim())) return false;
  const newOwnerTrimmed = params.newOwner.trim();
  if (newOwnerTrimmed && !isAddress(newOwnerTrimmed)) return false;
  return validLifetime(params.lifetimeSeconds);
}

export interface IOwnershipTransferDelegationParams {
  chainId: string;
  delegateAddress: string;
  contractAddress: string;
  newOwner?: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildOwnershipTransferRequest(
  params: IOwnershipTransferDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const newOwnerTrimmed = params.newOwner?.trim();
  return requestBase(
    params.chainId,
    params.delegateAddress,
    OWNERSHIP_TRANSFER,
    {
      contractAddress: getAddress(params.contractAddress as `0x${string}`),
      ...(newOwnerTrimmed
        ? { newOwner: getAddress(newOwnerTrimmed as `0x${string}`) }
        : {}),
    },
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export interface IFunctionCallFormValues {
  targets: string[];
  selectors: string[];
  maxValue: string;
  calldataMode: IFunctionCallCalldataMode;
  allowedCalldata: IAllowedCalldataEntry[];
  exactCalldata: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function defaultFunctionCallValues(): IFunctionCallFormValues {
  return {
    targets: [""],
    selectors: [""],
    maxValue: DEFAULT_FUNCTION_CALL_MAX_VALUE,
    calldataMode: "none",
    allowedCalldata: [{ startIndex: 4, value: "" }],
    exactCalldata: "",
    startDateSeconds: defaultStartDateSeconds(),
    lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
  };
}

function validAllowedCalldataEntries(
  entries: readonly IAllowedCalldataEntry[],
): boolean {
  if (entries.length === 0) return false;
  return entries.every((entry) => {
    if (!Number.isFinite(entry.startIndex) || entry.startIndex < 0) {
      return false;
    }
    return isBytes32Hex(entry.value.trim());
  });
}

export function isFunctionCallFormValid(params: {
  targets: readonly string[];
  selectors: readonly string[];
  maxValue: string;
  calldataMode: IFunctionCallCalldataMode;
  allowedCalldata: readonly IAllowedCalldataEntry[];
  exactCalldata: string;
  lifetimeSeconds: number;
}): boolean {
  const targets = params.targets.map((t) => t.trim()).filter(Boolean);
  const selectors = params.selectors.map((s) => s.trim()).filter(Boolean);
  if (targets.length === 0 || selectors.length === 0) return false;
  if (!targets.every((target) => isAddress(target))) return false;
  if (!selectors.every((selector) => isSelectorHex(selector))) return false;
  if (!nonNegativeDecimal(params.maxValue)) return false;
  if (params.calldataMode === "allowed") {
    if (!validAllowedCalldataEntries(params.allowedCalldata)) return false;
  } else if (params.calldataMode === "exact") {
    const exact = params.exactCalldata.trim();
    if (!exact.startsWith("0x") || !isHex(exact)) return false;
  }
  return validLifetime(params.lifetimeSeconds);
}

export interface IFunctionCallDelegationParams {
  chainId: string;
  delegateAddress: string;
  targets: string[];
  selectors: string[];
  maxValue: string;
  calldataMode: IFunctionCallCalldataMode;
  allowedCalldata: IAllowedCalldataEntry[];
  exactCalldata: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
}

export function buildFunctionCallRequest(
  params: IFunctionCallDelegationParams,
): Omit<IExecutionPermissionRequest, "from"> {
  const targets = params.targets
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => getAddress(t as `0x${string}`));
  const selectors = params.selectors.map((s) => s.trim()).filter(Boolean);
  const maxValueWei = parseUnits(params.maxValue.trim(), NATIVE_DECIMALS);
  const data: Record<string, unknown> = {
    targets,
    selectors,
    maxValue: `0x${maxValueWei.toString(16)}`,
  };
  if (params.calldataMode === "allowed") {
    data.allowedCalldata = params.allowedCalldata.map((entry) => ({
      startIndex: entry.startIndex,
      value: entry.value.trim(),
    }));
  } else if (params.calldataMode === "exact") {
    data.exactCalldata = params.exactCalldata.trim();
  }
  return requestBase(
    params.chainId,
    params.delegateAddress,
    FUNCTION_CALL,
    data,
    buildPermissionLifetimeRules(params.startDateSeconds, params.lifetimeSeconds),
  );
}

export function nativeSymbolForChain(chainId: string): string {
  return findPlaygroundChain(chainId)?.nativeSymbol ?? "ETH";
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
  const memoTrimmed = params.userMemo?.trim();
  const rules = buildPermissionLifetimeRules(
    params.startDateSeconds,
    params.lifetimeSeconds,
  );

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
    ...(rules && rules.length > 0 ? { rules } : {}),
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
