import type { IExecutionPermissionRequest } from "@1shotapi/ows-types";

import {
  buildErc20PeriodicRequest,
  buildErc20StreamingRequest,
  buildErc20TransferAmountRequest,
  buildErc721TransferRequest,
  buildFunctionCallRequest,
  buildLiFiSwapApproveRequest,
  buildLiFiSwapPeriodicRequest,
  buildNativePeriodTransferRequest,
  buildNativeStreamingRequest,
  buildNativeTransferAmountRequest,
  buildOwnershipTransferRequest,
  ERC20_STREAMING,
  ERC20_TOKEN_PERIODIC,
  ERC20_TRANSFER_AMOUNT,
  ERC721_TRANSFER,
  FUNCTION_CALL,
  isErc20PeriodicFormValid,
  isErc20StreamingFormValid,
  isErc20TransferAmountFormValid,
  isErc721TransferFormValid,
  isFunctionCallFormValid,
  isLiFiSwapApproveFormValid,
  isLiFiSwapPeriodicFormValid,
  isNativePeriodTransferFormValid,
  isNativeStreamingFormValid,
  isNativeTransferAmountFormValid,
  isOwnershipTransferFormValid,
  LIFI_SWAP_APPROVE,
  LIFI_SWAP_PERIODIC,
  NATIVE_PERIOD_TRANSFER,
  NATIVE_STREAMING,
  NATIVE_TRANSFER_AMOUNT,
  OWNERSHIP_TRANSFER,
  type IAllowedCalldataEntry,
  type IDelegationTokenOption,
  type IFunctionCallCalldataMode,
} from "./delegationDemo";

export type PlaygroundPermissionBuildResult =
  | Omit<IExecutionPermissionRequest, "from">
  | readonly Omit<IExecutionPermissionRequest, "from">[];

export interface IPlaygroundDelegationFormContext {
  chainId: string;
  delegateAddress: string;
  tokens: readonly IDelegationTokenOption[];
}

export interface IPlaygroundDelegationFormState {
  tokenAddress: string;
  amountPerPeriod: string;
  periodIntervalSeconds: number;
  startDateSeconds: number;
  lifetimeSeconds: number;
  userMemo: string;
  lifiDiamond: string;
  lifiInputToken: string;
  lifiOutputAssetId: string;
  lifiOutputRecipient: string;
  lifiDestinationChainId: string;
  lifiQuoteSigner: string;
  lifiPeriodAmount: string;
  lifiPeriodDuration: number;
  lifiStartDateSeconds: number;
  lifiSlippageBps: string;
  approveSpender: string;
  approveTokenAddress: string;
  erc20TransferTokenAddress: string;
  erc20TransferMaxAmount: string;
  erc20TransferStartDateSeconds: number;
  erc20TransferLifetimeSeconds: number;
  erc20StreamingTokenAddress: string;
  erc20StreamingInitialAmount: string;
  erc20StreamingMaxAmount: string;
  erc20StreamingAmountPerSecond: string;
  erc20StreamingStartDateSeconds: number;
  erc20StreamingLifetimeSeconds: number;
  nativeTransferMaxAmount: string;
  nativeTransferStartDateSeconds: number;
  nativeTransferLifetimeSeconds: number;
  nativeStreamingInitialAmount: string;
  nativeStreamingMaxAmount: string;
  nativeStreamingAmountPerSecond: string;
  nativeStreamingStartDateSeconds: number;
  nativeStreamingLifetimeSeconds: number;
  nativePeriodAmount: string;
  nativePeriodDuration: number;
  nativePeriodStartDateSeconds: number;
  nativePeriodLifetimeSeconds: number;
  erc721TokenAddress: string;
  erc721TokenId: string;
  erc721StartDateSeconds: number;
  erc721LifetimeSeconds: number;
  ownershipContractAddress: string;
  ownershipNewOwner: string;
  ownershipStartDateSeconds: number;
  ownershipLifetimeSeconds: number;
  functionCallTargets: string[];
  functionCallSelectors: string[];
  functionCallMaxValue: string;
  functionCallCalldataMode: IFunctionCallCalldataMode;
  functionCallAllowedCalldata: IAllowedCalldataEntry[];
  functionCallExactCalldata: string;
  functionCallStartDateSeconds: number;
  functionCallLifetimeSeconds: number;
}

function tokenFromList(
  tokens: readonly IDelegationTokenOption[],
  address: string,
): IDelegationTokenOption | undefined {
  return (
    tokens.find(
      (token) => token.address.toLowerCase() === address.toLowerCase(),
    ) ?? tokens[0]
  );
}

export interface IPermissionFormHandler {
  validate: (
    form: IPlaygroundDelegationFormState,
    ctx: IPlaygroundDelegationFormContext,
  ) => boolean;
  build: (
    form: IPlaygroundDelegationFormState,
    ctx: IPlaygroundDelegationFormContext,
  ) => PlaygroundPermissionBuildResult;
}

export const PERMISSION_FORM_HANDLERS: Record<string, IPermissionFormHandler> =
  {
    [ERC20_TOKEN_PERIODIC]: {
      validate: (form, ctx) =>
        isErc20PeriodicFormValid({
          tokens: ctx.tokens,
          tokenAddress: form.tokenAddress,
          amountPerPeriod: form.amountPerPeriod,
          periodIntervalSeconds: form.periodIntervalSeconds,
          startDateSeconds: form.startDateSeconds,
          lifetimeSeconds: form.lifetimeSeconds,
        }),
      build: (form, ctx) => {
        const token = tokenFromList(ctx.tokens, form.tokenAddress);
        if (!token) {
          throw new Error("Token required");
        }
        return buildErc20PeriodicRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          tokenAddress: token.address,
          tokenDecimals: token.decimals,
          amountPerPeriod: form.amountPerPeriod,
          periodIntervalSeconds: form.periodIntervalSeconds,
          startDateSeconds: form.startDateSeconds,
          lifetimeSeconds: form.lifetimeSeconds,
          userMemo: form.userMemo,
        });
      },
    },
    [ERC20_TRANSFER_AMOUNT]: {
      validate: (form, ctx) =>
        isErc20TransferAmountFormValid({
          tokens: ctx.tokens,
          tokenAddress: form.erc20TransferTokenAddress,
          maxAmount: form.erc20TransferMaxAmount,
          lifetimeSeconds: form.erc20TransferLifetimeSeconds,
        }),
      build: (form, ctx) => {
        const token = tokenFromList(
          ctx.tokens,
          form.erc20TransferTokenAddress,
        );
        if (!token) {
          throw new Error("Token required");
        }
        return buildErc20TransferAmountRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          tokenAddress: token.address,
          tokenDecimals: token.decimals,
          maxAmount: form.erc20TransferMaxAmount,
          startDateSeconds: form.erc20TransferStartDateSeconds,
          lifetimeSeconds: form.erc20TransferLifetimeSeconds,
        });
      },
    },
    [ERC20_STREAMING]: {
      validate: (form, ctx) =>
        isErc20StreamingFormValid({
          tokens: ctx.tokens,
          tokenAddress: form.erc20StreamingTokenAddress,
          initialAmount: form.erc20StreamingInitialAmount,
          maxAmount: form.erc20StreamingMaxAmount,
          amountPerSecond: form.erc20StreamingAmountPerSecond,
          startDateSeconds: form.erc20StreamingStartDateSeconds,
          lifetimeSeconds: form.erc20StreamingLifetimeSeconds,
        }),
      build: (form, ctx) => {
        const token = tokenFromList(
          ctx.tokens,
          form.erc20StreamingTokenAddress,
        );
        if (!token) {
          throw new Error("Token required");
        }
        return buildErc20StreamingRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          tokenAddress: token.address,
          tokenDecimals: token.decimals,
          initialAmount: form.erc20StreamingInitialAmount,
          maxAmount: form.erc20StreamingMaxAmount,
          amountPerSecond: form.erc20StreamingAmountPerSecond,
          startDateSeconds: form.erc20StreamingStartDateSeconds,
          lifetimeSeconds: form.erc20StreamingLifetimeSeconds,
        });
      },
    },
    [NATIVE_TRANSFER_AMOUNT]: {
      validate: (form) =>
        isNativeTransferAmountFormValid({
          maxAmount: form.nativeTransferMaxAmount,
          lifetimeSeconds: form.nativeTransferLifetimeSeconds,
        }),
      build: (form, ctx) =>
        buildNativeTransferAmountRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          maxAmount: form.nativeTransferMaxAmount,
          startDateSeconds: form.nativeTransferStartDateSeconds,
          lifetimeSeconds: form.nativeTransferLifetimeSeconds,
        }),
    },
    [NATIVE_STREAMING]: {
      validate: (form) =>
        isNativeStreamingFormValid({
          initialAmount: form.nativeStreamingInitialAmount,
          maxAmount: form.nativeStreamingMaxAmount,
          amountPerSecond: form.nativeStreamingAmountPerSecond,
          startDateSeconds: form.nativeStreamingStartDateSeconds,
          lifetimeSeconds: form.nativeStreamingLifetimeSeconds,
        }),
      build: (form, ctx) =>
        buildNativeStreamingRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          initialAmount: form.nativeStreamingInitialAmount,
          maxAmount: form.nativeStreamingMaxAmount,
          amountPerSecond: form.nativeStreamingAmountPerSecond,
          startDateSeconds: form.nativeStreamingStartDateSeconds,
          lifetimeSeconds: form.nativeStreamingLifetimeSeconds,
        }),
    },
    [NATIVE_PERIOD_TRANSFER]: {
      validate: (form) =>
        isNativePeriodTransferFormValid({
          periodAmount: form.nativePeriodAmount,
          periodDuration: form.nativePeriodDuration,
          startDateSeconds: form.nativePeriodStartDateSeconds,
          lifetimeSeconds: form.nativePeriodLifetimeSeconds,
        }),
      build: (form, ctx) =>
        buildNativePeriodTransferRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          periodAmount: form.nativePeriodAmount,
          periodDuration: form.nativePeriodDuration,
          startDateSeconds: form.nativePeriodStartDateSeconds,
          lifetimeSeconds: form.nativePeriodLifetimeSeconds,
        }),
    },
    [ERC721_TRANSFER]: {
      validate: (form) =>
        isErc721TransferFormValid({
          tokenAddress: form.erc721TokenAddress,
          tokenId: form.erc721TokenId,
          lifetimeSeconds: form.erc721LifetimeSeconds,
        }),
      build: (form, ctx) =>
        buildErc721TransferRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          tokenAddress: form.erc721TokenAddress.trim(),
          tokenId: form.erc721TokenId,
          startDateSeconds: form.erc721StartDateSeconds,
          lifetimeSeconds: form.erc721LifetimeSeconds,
        }),
    },
    [OWNERSHIP_TRANSFER]: {
      validate: (form) =>
        isOwnershipTransferFormValid({
          contractAddress: form.ownershipContractAddress,
          newOwner: form.ownershipNewOwner,
          lifetimeSeconds: form.ownershipLifetimeSeconds,
        }),
      build: (form, ctx) =>
        buildOwnershipTransferRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          contractAddress: form.ownershipContractAddress.trim(),
          newOwner: form.ownershipNewOwner.trim() || undefined,
          startDateSeconds: form.ownershipStartDateSeconds,
          lifetimeSeconds: form.ownershipLifetimeSeconds,
        }),
    },
    [FUNCTION_CALL]: {
      validate: (form) =>
        isFunctionCallFormValid({
          targets: form.functionCallTargets,
          selectors: form.functionCallSelectors,
          maxValue: form.functionCallMaxValue,
          calldataMode: form.functionCallCalldataMode,
          allowedCalldata: form.functionCallAllowedCalldata,
          exactCalldata: form.functionCallExactCalldata,
          lifetimeSeconds: form.functionCallLifetimeSeconds,
        }),
      build: (form, ctx) =>
        buildFunctionCallRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          targets: form.functionCallTargets,
          selectors: form.functionCallSelectors,
          maxValue: form.functionCallMaxValue,
          calldataMode: form.functionCallCalldataMode,
          allowedCalldata: form.functionCallAllowedCalldata,
          exactCalldata: form.functionCallExactCalldata,
          startDateSeconds: form.functionCallStartDateSeconds,
          lifetimeSeconds: form.functionCallLifetimeSeconds,
        }),
    },
    [LIFI_SWAP_APPROVE]: {
      validate: (form, ctx) =>
        isLiFiSwapApproveFormValid({
          tokens: ctx.tokens,
          tokenAddress: form.approveTokenAddress,
          spender: form.approveSpender,
        }),
      build: (form, ctx) => {
        const token = tokenFromList(ctx.tokens, form.approveTokenAddress);
        if (!token) {
          throw new Error("Token required");
        }
        return buildLiFiSwapApproveRequest({
          chainId: ctx.chainId,
          delegateAddress: ctx.delegateAddress,
          tokenAddress: token.address,
          spender: form.approveSpender.trim(),
        });
      },
    },
    [LIFI_SWAP_PERIODIC]: {
      validate: (form, ctx) =>
        isLiFiSwapPeriodicFormValid({
          tokens: ctx.tokens,
          lifiDiamond: form.lifiDiamond,
          inputToken: form.lifiInputToken,
          outputAssetId: form.lifiOutputAssetId,
          outputRecipient: form.lifiOutputRecipient,
          destinationChainId: form.lifiDestinationChainId,
          quoteSigner: form.lifiQuoteSigner,
          periodAmount: form.lifiPeriodAmount,
          periodDuration: form.lifiPeriodDuration,
          startDateSeconds: form.lifiStartDateSeconds,
          slippageBps: form.lifiSlippageBps,
        }),
      build: (form, ctx) => {
        const token = tokenFromList(ctx.tokens, form.lifiInputToken);
        if (!token) {
          throw new Error("Token required");
        }
        return [
          buildLiFiSwapApproveRequest({
            chainId: ctx.chainId,
            delegateAddress: ctx.delegateAddress,
            tokenAddress: token.address,
            spender: form.lifiDiamond.trim(),
          }),
          buildLiFiSwapPeriodicRequest({
            chainId: ctx.chainId,
            delegateAddress: ctx.delegateAddress,
            lifiDiamond: form.lifiDiamond.trim(),
            inputToken: token.address,
            tokenDecimals: token.decimals,
            outputAssetId: form.lifiOutputAssetId.trim(),
            outputRecipient: form.lifiOutputRecipient.trim(),
            destinationChainId: form.lifiDestinationChainId.trim(),
            quoteSigner: form.lifiQuoteSigner.trim(),
            periodAmount: form.lifiPeriodAmount,
            periodDuration: form.lifiPeriodDuration,
            startDateSeconds: form.lifiStartDateSeconds,
            slippageBps: form.lifiSlippageBps,
          }),
        ];
      },
    },
  };

export const PLAYGROUND_IMPLEMENTED_PERMISSION_TYPES = new Set(
  Object.keys(PERMISSION_FORM_HANDLERS),
);

export function validatePlaygroundPermissionForm(
  permissionType: string,
  form: IPlaygroundDelegationFormState,
  ctx: IPlaygroundDelegationFormContext,
): boolean {
  const handler = PERMISSION_FORM_HANDLERS[permissionType];
  if (!handler) return false;
  return handler.validate(form, ctx);
}

export function buildPlaygroundPermissionRequest(
  permissionType: string,
  form: IPlaygroundDelegationFormState,
  ctx: IPlaygroundDelegationFormContext,
): PlaygroundPermissionBuildResult | null {
  const handler = PERMISSION_FORM_HANDLERS[permissionType];
  if (!handler) return null;
  return handler.build(form, ctx);
}
