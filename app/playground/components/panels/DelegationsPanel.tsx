"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import {
  ChainUtils,
  type IExecutionPermissionRequest,
  type SupportedExecutionPermissions,
} from "@1shotapi/ows-types";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { isAddress } from "viem";

import {
  DEFAULT_AMOUNT_PER_PERIOD,
  defaultUserMemoForPermissionType,
  DEFAULT_LIFETIME_SECONDS,
  DEFAULT_PERIOD_INTERVAL_SECONDS,
  defaultErc20StreamingValues,
  defaultErc20TransferAmountValues,
  defaultErc721TransferValues,
  defaultFunctionCallValues,
  defaultLiFiSwapPeriodicValues,
  defaultNativePeriodTransferValues,
  defaultNativeStreamingValues,
  defaultNativeTransferAmountValues,
  defaultOwnershipTransferValues,
  delegationTokensForChain,
  ERC20_STREAMING,
  ERC20_TOKEN_PERIODIC,
  ERC20_TRANSFER_AMOUNT,
  ERC721_TRANSFER,
  FUNCTION_CALL,
  LIFI_SWAP_APPROVE,
  LIFI_SWAP_PERIODIC,
  NATIVE_PERIOD_TRANSFER,
  NATIVE_STREAMING,
  NATIVE_TRANSFER_AMOUNT,
  nativeSymbolForChain,
  OWNERSHIP_TRANSFER,
  permissionTypeLabel,
  supportedTypesForChain,
  defaultStartDateSeconds,
  type IAllowedCalldataEntry,
  type IFunctionCallCalldataMode,
} from "../../constants/delegationDemo";
import {
  buildPlaygroundPermissionRequest,
  PLAYGROUND_IMPLEMENTED_PERMISSION_TYPES,
  validatePlaygroundPermissionForm,
  type IPlaygroundDelegationFormState,
} from "../../constants/delegationFormHandlers";
import { testActionSectionDescription } from "../../constants/testActionSections";
import {
  ActionSectionHeading,
  ResponsePanel,
  SectionLabel,
} from "../playgroundUi";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";

import { Erc20PeriodicDelegationFields } from "./Erc20PeriodicDelegationFields";
import { Erc20StreamingDelegationFields } from "./Erc20StreamingDelegationFields";
import { Erc20TransferAmountDelegationFields } from "./Erc20TransferAmountDelegationFields";
import { Erc721TransferDelegationFields } from "./Erc721TransferDelegationFields";
import { FunctionCallDelegationFields } from "./FunctionCallDelegationFields";
import { LiFiSwapPeriodicDelegationFields } from "./LiFiSwapPeriodicDelegationFields";
import { NativePeriodTransferDelegationFields } from "./NativePeriodTransferDelegationFields";
import { NativeStreamingDelegationFields } from "./NativeStreamingDelegationFields";
import { NativeTransferAmountDelegationFields } from "./NativeTransferAmountDelegationFields";
import { OwnershipTransferDelegationFields } from "./OwnershipTransferDelegationFields";

export type IPlaygroundDelegationRequest = Omit<
  IExecutionPermissionRequest,
  "from"
>;

export interface IDelegationsPanelProps {
  ready: boolean;
  busy: boolean;
  account: string | null;
  chainId: string;
  status: string;
  statusIsError: boolean;
  sessionGrants: ReadonlyArray<{
    id: string;
    summary: string;
    json: string;
  }>;
  delegationsOutput: string | null;
  delegationDelegateAddress: string;
  delegationDelegateLoading: boolean;
  delegationDelegateError: string | null;
  getEthereumProvider: () => EIP1193Provider | null;
  onDelegationDelegateChange: (address: string) => void;
  onRequestDelegation: (
    request:
      | IPlaygroundDelegationRequest
      | readonly IPlaygroundDelegationRequest[],
  ) => void;
  onCancelDelegation: (id: string) => void;
  onGetGrantedPermissions: () => void;
}

type SupportedLoadState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; supported: SupportedExecutionPermissions };

export function DelegationsPanel({
  ready,
  busy,
  account,
  chainId,
  status,
  statusIsError,
  sessionGrants,
  delegationsOutput,
  delegationDelegateAddress,
  delegationDelegateLoading,
  delegationDelegateError,
  getEthereumProvider,
  onDelegationDelegateChange,
  onRequestDelegation,
  onCancelDelegation,
  onGetGrantedPermissions,
}: IDelegationsPanelProps) {
  const [supportedState, setSupportedState] = useState<SupportedLoadState>({
    kind: "loading",
  });
  const [selectedPermissionType, setSelectedPermissionType] = useState("");
  const [tokenAddress, setTokenAddress] = useState("");
  const [amountPerPeriod, setAmountPerPeriod] = useState(DEFAULT_AMOUNT_PER_PERIOD);
  const [periodIntervalSeconds, setPeriodIntervalSeconds] = useState(
    DEFAULT_PERIOD_INTERVAL_SECONDS,
  );
  const [startDateSeconds, setStartDateSeconds] = useState(
    defaultStartDateSeconds,
  );
  const [lifetimeSeconds, setLifetimeSeconds] = useState(
    DEFAULT_LIFETIME_SECONDS,
  );
  const [userMemo, setUserMemo] = useState("");
  const [lifiDiamond, setLifiDiamond] = useState("");
  const [lifiInputToken, setLifiInputToken] = useState("");
  const [lifiOutputAssetId, setLifiOutputAssetId] = useState("");
  const [lifiOutputRecipient, setLifiOutputRecipient] = useState("");
  const [lifiDestinationChainId, setLifiDestinationChainId] = useState("");
  const [lifiQuoteSigner, setLifiQuoteSigner] = useState("");
  const [lifiPeriodAmount, setLifiPeriodAmount] = useState("");
  const [lifiPeriodDuration, setLifiPeriodDuration] = useState(
    DEFAULT_PERIOD_INTERVAL_SECONDS,
  );
  const [lifiStartDateSeconds, setLifiStartDateSeconds] = useState(
    defaultStartDateSeconds,
  );
  const [lifiSlippageBps, setLifiSlippageBps] = useState("");
  const [approveSpender, setApproveSpender] = useState("");
  const [approveTokenAddress, setApproveTokenAddress] = useState("");

  const [erc20TransferTokenAddress, setErc20TransferTokenAddress] =
    useState("");
  const [erc20TransferMaxAmount, setErc20TransferMaxAmount] = useState("");
  const [erc20TransferStartDateSeconds, setErc20TransferStartDateSeconds] =
    useState(defaultStartDateSeconds);
  const [erc20TransferLifetimeSeconds, setErc20TransferLifetimeSeconds] =
    useState(DEFAULT_LIFETIME_SECONDS);

  const [erc20StreamingTokenAddress, setErc20StreamingTokenAddress] =
    useState("");
  const [erc20StreamingInitialAmount, setErc20StreamingInitialAmount] =
    useState("");
  const [erc20StreamingMaxAmount, setErc20StreamingMaxAmount] = useState("");
  const [erc20StreamingAmountPerSecond, setErc20StreamingAmountPerSecond] =
    useState("");
  const [erc20StreamingStartDateSeconds, setErc20StreamingStartDateSeconds] =
    useState(defaultStartDateSeconds);
  const [erc20StreamingLifetimeSeconds, setErc20StreamingLifetimeSeconds] =
    useState(DEFAULT_LIFETIME_SECONDS);

  const [nativeTransferMaxAmount, setNativeTransferMaxAmount] = useState("");
  const [nativeTransferStartDateSeconds, setNativeTransferStartDateSeconds] =
    useState(defaultStartDateSeconds);
  const [nativeTransferLifetimeSeconds, setNativeTransferLifetimeSeconds] =
    useState(DEFAULT_LIFETIME_SECONDS);

  const [nativeStreamingInitialAmount, setNativeStreamingInitialAmount] =
    useState("");
  const [nativeStreamingMaxAmount, setNativeStreamingMaxAmount] = useState("");
  const [nativeStreamingAmountPerSecond, setNativeStreamingAmountPerSecond] =
    useState("");
  const [nativeStreamingStartDateSeconds, setNativeStreamingStartDateSeconds] =
    useState(defaultStartDateSeconds);
  const [nativeStreamingLifetimeSeconds, setNativeStreamingLifetimeSeconds] =
    useState(DEFAULT_LIFETIME_SECONDS);

  const [nativePeriodAmount, setNativePeriodAmount] = useState("");
  const [nativePeriodDuration, setNativePeriodDuration] = useState(
    DEFAULT_PERIOD_INTERVAL_SECONDS,
  );
  const [nativePeriodStartDateSeconds, setNativePeriodStartDateSeconds] =
    useState(defaultStartDateSeconds);
  const [nativePeriodLifetimeSeconds, setNativePeriodLifetimeSeconds] =
    useState(DEFAULT_LIFETIME_SECONDS);

  const [erc721TokenAddress, setErc721TokenAddress] = useState("");
  const [erc721TokenId, setErc721TokenId] = useState("");
  const [erc721StartDateSeconds, setErc721StartDateSeconds] = useState(
    defaultStartDateSeconds,
  );
  const [erc721LifetimeSeconds, setErc721LifetimeSeconds] = useState(
    DEFAULT_LIFETIME_SECONDS,
  );

  const [ownershipContractAddress, setOwnershipContractAddress] = useState("");
  const [ownershipNewOwner, setOwnershipNewOwner] = useState("");
  const [ownershipStartDateSeconds, setOwnershipStartDateSeconds] = useState(
    defaultStartDateSeconds,
  );
  const [ownershipLifetimeSeconds, setOwnershipLifetimeSeconds] = useState(
    DEFAULT_LIFETIME_SECONDS,
  );

  const [functionCallTargets, setFunctionCallTargets] = useState<string[]>([
    "",
  ]);
  const [functionCallSelectors, setFunctionCallSelectors] = useState<string[]>([
    "",
  ]);
  const [functionCallMaxValue, setFunctionCallMaxValue] = useState("");
  const [functionCallCalldataMode, setFunctionCallCalldataMode] =
    useState<IFunctionCallCalldataMode>("none");
  const [functionCallAllowedCalldata, setFunctionCallAllowedCalldata] =
    useState<IAllowedCalldataEntry[]>([{ startIndex: 4, value: "" }]);
  const [functionCallExactCalldata, setFunctionCallExactCalldata] = useState("");
  const [functionCallStartDateSeconds, setFunctionCallStartDateSeconds] =
    useState(defaultStartDateSeconds);
  const [functionCallLifetimeSeconds, setFunctionCallLifetimeSeconds] =
    useState(DEFAULT_LIFETIME_SECONDS);

  const tokens = useMemo(
    () => delegationTokensForChain(chainId),
    [chainId],
  );

  const nativeSymbol = useMemo(
    () => nativeSymbolForChain(chainId),
    [chainId],
  );

  const availableTypes = useMemo(() => {
    if (supportedState.kind !== "ready") return [];
    return supportedTypesForChain(supportedState.supported, chainId);
  }, [chainId, supportedState]);

  const chainSupportedForType =
    selectedPermissionType !== "" &&
    availableTypes.includes(selectedPermissionType);

  const hasLoadedSupportedRef = useRef(false);
  // EIP-7715 is EVM-only; on Solana / Bitcoin the panel shows a note and makes no requests.
  const evmChain = ChainUtils.isEVMChainId(chainId);

  const loadSupported = useCallback(
    (force = false) => {
      const provider = getEthereumProvider();
      if (!evmChain || !ready || !provider) {
        hasLoadedSupportedRef.current = false;
        setSupportedState({ kind: "loading" });
        return;
      }

      if (!force && hasLoadedSupportedRef.current) {
        return;
      }

      setSupportedState({ kind: "loading" });
      void (async () => {
        try {
          const result = await provider.request({
            method: "wallet_getSupportedExecutionPermissions",
          });
          if (
            result == null ||
            typeof result !== "object" ||
            Array.isArray(result)
          ) {
            throw new Error("Invalid supported permissions response.");
          }
          hasLoadedSupportedRef.current = true;
          setSupportedState({
            kind: "ready",
            supported: result as SupportedExecutionPermissions,
          });
        } catch (error) {
          hasLoadedSupportedRef.current = false;
          setSupportedState({
            kind: "error",
            message:
              error instanceof Error
                ? error.message
                : "Failed to load supported permissions.",
          });
        }
      })();
    },
    [evmChain, getEthereumProvider, ready],
  );

  useEffect(() => {
    hasLoadedSupportedRef.current = false;
    loadSupported(true);
  }, [chainId, loadSupported]);

  useEffect(() => {
    if (availableTypes.length === 0) {
      setSelectedPermissionType("");
      return;
    }
    setSelectedPermissionType((current) =>
      current && availableTypes.includes(current)
        ? current
        : availableTypes[0]!,
    );
  }, [availableTypes]);

  useEffect(() => {
    if (!selectedPermissionType) return;
    setUserMemo(defaultUserMemoForPermissionType(selectedPermissionType));
  }, [selectedPermissionType]);

  useEffect(() => {
    if (tokens.length === 0) {
      setTokenAddress("");
      setApproveTokenAddress("");
      return;
    }
    setTokenAddress((current) => {
      if (
        current &&
        tokens.some((token) => token.address.toLowerCase() === current.toLowerCase())
      ) {
        return current;
      }
      return tokens[0]!.address;
    });
    setApproveTokenAddress((current) => {
      if (
        current &&
        tokens.some((token) => token.address.toLowerCase() === current.toLowerCase())
      ) {
        return current;
      }
      return tokens[0]!.address;
    });
  }, [tokens]);

  useEffect(() => {
    if (
      selectedPermissionType !== LIFI_SWAP_PERIODIC &&
      selectedPermissionType !== LIFI_SWAP_APPROVE
    ) {
      return;
    }
    const defaults = defaultLiFiSwapPeriodicValues(chainId, account);
    setLifiDiamond(defaults.lifiDiamond);
    setLifiInputToken(defaults.inputToken);
    setLifiOutputAssetId(defaults.outputAssetId);
    setLifiOutputRecipient(defaults.outputRecipient);
    setLifiDestinationChainId(defaults.destinationChainId);
    setLifiQuoteSigner(defaults.quoteSigner);
    setLifiPeriodAmount(defaults.periodAmount);
    setLifiPeriodDuration(defaults.periodDuration);
    setLifiStartDateSeconds(defaults.startDateSeconds);
    setLifiSlippageBps(defaults.slippageBps);
    setApproveSpender(defaults.lifiDiamond);
  }, [account, chainId, selectedPermissionType]);

  useEffect(() => {
    if (selectedPermissionType === ERC20_TRANSFER_AMOUNT) {
      const defaults = defaultErc20TransferAmountValues(chainId);
      setErc20TransferTokenAddress(defaults.tokenAddress);
      setErc20TransferMaxAmount(defaults.maxAmount);
      setErc20TransferStartDateSeconds(defaults.startDateSeconds);
      setErc20TransferLifetimeSeconds(defaults.lifetimeSeconds);
      return;
    }
    if (selectedPermissionType === ERC20_STREAMING) {
      const defaults = defaultErc20StreamingValues(chainId);
      setErc20StreamingTokenAddress(defaults.tokenAddress);
      setErc20StreamingInitialAmount(defaults.initialAmount);
      setErc20StreamingMaxAmount(defaults.maxAmount);
      setErc20StreamingAmountPerSecond(defaults.amountPerSecond);
      setErc20StreamingStartDateSeconds(defaults.startDateSeconds);
      setErc20StreamingLifetimeSeconds(defaults.lifetimeSeconds);
      return;
    }
    if (selectedPermissionType === NATIVE_TRANSFER_AMOUNT) {
      const defaults = defaultNativeTransferAmountValues();
      setNativeTransferMaxAmount(defaults.maxAmount);
      setNativeTransferStartDateSeconds(defaults.startDateSeconds);
      setNativeTransferLifetimeSeconds(defaults.lifetimeSeconds);
      return;
    }
    if (selectedPermissionType === NATIVE_STREAMING) {
      const defaults = defaultNativeStreamingValues();
      setNativeStreamingInitialAmount(defaults.initialAmount);
      setNativeStreamingMaxAmount(defaults.maxAmount);
      setNativeStreamingAmountPerSecond(defaults.amountPerSecond);
      setNativeStreamingStartDateSeconds(defaults.startDateSeconds);
      setNativeStreamingLifetimeSeconds(defaults.lifetimeSeconds);
      return;
    }
    if (selectedPermissionType === NATIVE_PERIOD_TRANSFER) {
      const defaults = defaultNativePeriodTransferValues();
      setNativePeriodAmount(defaults.periodAmount);
      setNativePeriodDuration(defaults.periodDuration);
      setNativePeriodStartDateSeconds(defaults.startDateSeconds);
      setNativePeriodLifetimeSeconds(defaults.lifetimeSeconds);
      return;
    }
    if (selectedPermissionType === ERC721_TRANSFER) {
      const defaults = defaultErc721TransferValues();
      setErc721TokenAddress(defaults.tokenAddress);
      setErc721TokenId(defaults.tokenId);
      setErc721StartDateSeconds(defaults.startDateSeconds);
      setErc721LifetimeSeconds(defaults.lifetimeSeconds);
      return;
    }
    if (selectedPermissionType === OWNERSHIP_TRANSFER) {
      const defaults = defaultOwnershipTransferValues(account);
      setOwnershipContractAddress(defaults.contractAddress);
      setOwnershipNewOwner(defaults.newOwner);
      setOwnershipStartDateSeconds(defaults.startDateSeconds);
      setOwnershipLifetimeSeconds(defaults.lifetimeSeconds);
      return;
    }
    if (selectedPermissionType === FUNCTION_CALL) {
      const defaults = defaultFunctionCallValues();
      setFunctionCallTargets(defaults.targets);
      setFunctionCallSelectors(defaults.selectors);
      setFunctionCallMaxValue(defaults.maxValue);
      setFunctionCallCalldataMode(defaults.calldataMode);
      setFunctionCallAllowedCalldata(defaults.allowedCalldata);
      setFunctionCallExactCalldata(defaults.exactCalldata);
      setFunctionCallStartDateSeconds(defaults.startDateSeconds);
      setFunctionCallLifetimeSeconds(defaults.lifetimeSeconds);
    }
  }, [account, chainId, selectedPermissionType]);

  const delegateTrimmed = delegationDelegateAddress.trim();
  const delegateAddressError =
    delegateTrimmed && !isAddress(delegateTrimmed)
      ? "Enter a valid EVM address."
      : null;


  const selectedApproveToken =
    tokens.find(
      (token) =>
        token.address.toLowerCase() === approveTokenAddress.toLowerCase(),
    ) ?? tokens[0];

  const playgroundFormState = useMemo<IPlaygroundDelegationFormState>(
    () => ({
      tokenAddress,
      amountPerPeriod,
      periodIntervalSeconds,
      startDateSeconds,
      lifetimeSeconds,
      userMemo,
      lifiDiamond,
      lifiInputToken,
      lifiOutputAssetId,
      lifiOutputRecipient,
      lifiDestinationChainId,
      lifiQuoteSigner,
      lifiPeriodAmount,
      lifiPeriodDuration,
      lifiStartDateSeconds,
      lifiSlippageBps,
      approveSpender,
      approveTokenAddress,
      erc20TransferTokenAddress,
      erc20TransferMaxAmount,
      erc20TransferStartDateSeconds,
      erc20TransferLifetimeSeconds,
      erc20StreamingTokenAddress,
      erc20StreamingInitialAmount,
      erc20StreamingMaxAmount,
      erc20StreamingAmountPerSecond,
      erc20StreamingStartDateSeconds,
      erc20StreamingLifetimeSeconds,
      nativeTransferMaxAmount,
      nativeTransferStartDateSeconds,
      nativeTransferLifetimeSeconds,
      nativeStreamingInitialAmount,
      nativeStreamingMaxAmount,
      nativeStreamingAmountPerSecond,
      nativeStreamingStartDateSeconds,
      nativeStreamingLifetimeSeconds,
      nativePeriodAmount,
      nativePeriodDuration,
      nativePeriodStartDateSeconds,
      nativePeriodLifetimeSeconds,
      erc721TokenAddress,
      erc721TokenId,
      erc721StartDateSeconds,
      erc721LifetimeSeconds,
      ownershipContractAddress,
      ownershipNewOwner,
      ownershipStartDateSeconds,
      ownershipLifetimeSeconds,
      functionCallTargets,
      functionCallSelectors,
      functionCallMaxValue,
      functionCallCalldataMode,
      functionCallAllowedCalldata,
      functionCallExactCalldata,
      functionCallStartDateSeconds,
      functionCallLifetimeSeconds,
    }),
    [
      tokenAddress,
      amountPerPeriod,
      periodIntervalSeconds,
      startDateSeconds,
      lifetimeSeconds,
      userMemo,
      lifiDiamond,
      lifiInputToken,
      lifiOutputAssetId,
      lifiOutputRecipient,
      lifiDestinationChainId,
      lifiQuoteSigner,
      lifiPeriodAmount,
      lifiPeriodDuration,
      lifiStartDateSeconds,
      lifiSlippageBps,
      approveSpender,
      approveTokenAddress,
      erc20TransferTokenAddress,
      erc20TransferMaxAmount,
      erc20TransferStartDateSeconds,
      erc20TransferLifetimeSeconds,
      erc20StreamingTokenAddress,
      erc20StreamingInitialAmount,
      erc20StreamingMaxAmount,
      erc20StreamingAmountPerSecond,
      erc20StreamingStartDateSeconds,
      erc20StreamingLifetimeSeconds,
      nativeTransferMaxAmount,
      nativeTransferStartDateSeconds,
      nativeTransferLifetimeSeconds,
      nativeStreamingInitialAmount,
      nativeStreamingMaxAmount,
      nativeStreamingAmountPerSecond,
      nativeStreamingStartDateSeconds,
      nativeStreamingLifetimeSeconds,
      nativePeriodAmount,
      nativePeriodDuration,
      nativePeriodStartDateSeconds,
      nativePeriodLifetimeSeconds,
      erc721TokenAddress,
      erc721TokenId,
      erc721StartDateSeconds,
      erc721LifetimeSeconds,
      ownershipContractAddress,
      ownershipNewOwner,
      ownershipStartDateSeconds,
      ownershipLifetimeSeconds,
      functionCallTargets,
      functionCallSelectors,
      functionCallMaxValue,
      functionCallCalldataMode,
      functionCallAllowedCalldata,
      functionCallExactCalldata,
      functionCallStartDateSeconds,
      functionCallLifetimeSeconds,
    ],
  );

  const playgroundFormCtx = useMemo(
    () => ({
      chainId,
      delegateAddress: delegateTrimmed,
      tokens,
    }),
    [chainId, delegateTrimmed, tokens],
  );

  const playgroundFormUiImplemented =
    PLAYGROUND_IMPLEMENTED_PERMISSION_TYPES.has(selectedPermissionType);

  const typeFormValid =
    chainSupportedForType && playgroundFormUiImplemented
      ? validatePlaygroundPermissionForm(
          selectedPermissionType,
          playgroundFormState,
          playgroundFormCtx,
        )
      : false;

  const requestDisabled =
    !ready ||
    busy ||
    delegationDelegateLoading ||
    supportedState.kind !== "ready" ||
    !chainSupportedForType ||
    !isAddress(delegateTrimmed) ||
    !typeFormValid;

  const showFormHint =
    supportedState.kind === "ready" &&
    ready &&
    !busy &&
    !delegationDelegateLoading &&
    chainSupportedForType &&
    isAddress(delegateTrimmed) &&
    !typeFormValid;

  function handleRequestPermission(): void {
    if (!isAddress(delegateTrimmed) || !chainSupportedForType || !typeFormValid) {
      return;
    }
    const built = buildPlaygroundPermissionRequest(
      selectedPermissionType,
      playgroundFormState,
      playgroundFormCtx,
    );
    if (!built) return;
    onRequestDelegation(built);
  }

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("delegations")}
      />

      <p className="text-muted-foreground text-xs">
        See{" "}
        <Link
          href="/docs/embedded-wallet/delegations"
          className="text-primary underline underline-offset-2"
        >
          Embedded Wallet: Delegations
        </Link>{" "}
        for every supported permission type, how to append MetaMask Smart
        Accounts Kit caveats, and the 1Shot-only LI.FI and Chainlink enforcers.
      </p>

      <div className="flex flex-col gap-1.5">
        <SectionLabel>Delegations (EIP-7715)</SectionLabel>

        {!evmChain ? (
          <p className="text-muted-foreground m-0 text-sm">
            EIP-7715 delegations are EVM-only. Switch to an EVM chain using the
            connection bar to request permissions.
          </p>
        ) : null}

        {evmChain && supportedState.kind === "loading" ? (
          <p className="text-muted-foreground m-0 text-sm">
            Loading supported permissions…
          </p>
        ) : null}

        {evmChain && supportedState.kind === "error" ? (
          <div className="flex flex-col gap-2">
            <p className="text-destructive m-0 text-sm" role="alert">
              {supportedState.message}
            </p>
            <Button
              type="button"
              variant="outline"
              className="w-fit"
              disabled={!ready || busy}
              onClick={() => loadSupported(true)}
            >
              Retry
            </Button>
          </div>
        ) : null}

        {evmChain && supportedState.kind === "ready" ? (
          <>
            {availableTypes.length === 0 ? (
              <p className="text-muted-foreground m-0 text-sm">
                No execution permission types are supported on the selected
                chain. Switch chain using the connection bar.
              </p>
            ) : (
              <>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="delegation-permission-type">
                    Permission type
                  </Label>
                  <Select
                    value={selectedPermissionType}
                    disabled={!ready || busy}
                    onValueChange={setSelectedPermissionType}
                  >
                    <SelectTrigger
                      id="delegation-permission-type"
                      className="w-full"
                    >
                      <SelectValue placeholder="Select permission type" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {permissionTypeLabel(type)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="delegation-delegate-input">
                    Delegate address
                  </Label>
                  <Input
                    id="delegation-delegate-input"
                    className="font-mono text-[0.85rem]"
                    spellCheck={false}
                    autoComplete="off"
                    placeholder="0x…"
                    value={delegationDelegateAddress}
                    disabled={!ready || delegationDelegateLoading}
                    onChange={(event) =>
                      onDelegationDelegateChange(event.target.value)
                    }
                    aria-invalid={Boolean(delegateAddressError)}
                  />
                  {delegationDelegateLoading ? (
                    <p className="text-muted-foreground m-0 text-xs">
                      Loading relayer targetAddress for this chain…
                    </p>
                  ) : delegationDelegateError ? (
                    <p className="text-destructive m-0 text-xs" role="alert">
                      {delegationDelegateError}
                    </p>
                  ) : (
                    <p className="text-muted-foreground m-0 text-xs">
                      Defaults to the 1Shot relayer targetAddress for the
                      selected chain.
                    </p>
                  )}
                  {delegateAddressError ? (
                    <p className="text-destructive m-0 text-xs" role="alert">
                      {delegateAddressError}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="delegation-user-memo">User memo</Label>
                  <Textarea
                    id="delegation-user-memo"
                    rows={2}
                    spellCheck={false}
                    value={userMemo}
                    disabled={!ready || busy}
                    onChange={(event) => setUserMemo(event.target.value)}
                  />
                  <p className="text-muted-foreground m-0 text-xs">
                    Optional note shown in the wallet when the permission type
                    supports it (e.g. ERC-20 periodic).
                  </p>
                </div>

                {selectedPermissionType === ERC20_TOKEN_PERIODIC ? (
                  <Erc20PeriodicDelegationFields
                    disabled={!ready || busy}
                    tokens={tokens}
                    tokenAddress={tokenAddress}
                    amountPerPeriod={amountPerPeriod}
                    periodIntervalSeconds={periodIntervalSeconds}
                    startDateSeconds={startDateSeconds}
                    lifetimeSeconds={lifetimeSeconds}
                    onTokenAddressChange={setTokenAddress}
                    onAmountPerPeriodChange={setAmountPerPeriod}
                    onPeriodIntervalSecondsChange={setPeriodIntervalSeconds}
                    onStartDateSecondsChange={setStartDateSeconds}
                    onLifetimeSecondsChange={setLifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === LIFI_SWAP_PERIODIC ? (
                  <LiFiSwapPeriodicDelegationFields
                    disabled={!ready || busy}
                    tokens={tokens}
                    lifiDiamond={lifiDiamond}
                    inputToken={lifiInputToken}
                    outputAssetId={lifiOutputAssetId}
                    outputRecipient={lifiOutputRecipient}
                    destinationChainId={lifiDestinationChainId}
                    quoteSigner={lifiQuoteSigner}
                    periodAmount={lifiPeriodAmount}
                    periodDuration={lifiPeriodDuration}
                    startDateSeconds={lifiStartDateSeconds}
                    slippageBps={lifiSlippageBps}
                    onLifiDiamondChange={setLifiDiamond}
                    onInputTokenChange={setLifiInputToken}
                    onOutputAssetIdChange={setLifiOutputAssetId}
                    onOutputRecipientChange={setLifiOutputRecipient}
                    onDestinationChainIdChange={setLifiDestinationChainId}
                    onQuoteSignerChange={setLifiQuoteSigner}
                    onPeriodAmountChange={setLifiPeriodAmount}
                    onPeriodDurationChange={setLifiPeriodDuration}
                    onStartDateSecondsChange={setLifiStartDateSeconds}
                    onSlippageBpsChange={setLifiSlippageBps}
                  />
                ) : null}

                {selectedPermissionType === LIFI_SWAP_APPROVE ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="lifi-approve-token">Input token</Label>
                      <Select
                        value={approveTokenAddress || selectedApproveToken?.address}
                        disabled={!ready || busy}
                        onValueChange={setApproveTokenAddress}
                      >
                        <SelectTrigger id="lifi-approve-token" className="w-full">
                          <SelectValue placeholder="Select token" />
                        </SelectTrigger>
                        <SelectContent>
                          {tokens.map((token) => (
                            <SelectItem key={token.address} value={token.address}>
                              {token.symbol}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="lifi-approve-spender">Spender</Label>
                      <Input
                        id="lifi-approve-spender"
                        className="font-mono text-[0.85rem]"
                        spellCheck={false}
                        autoComplete="off"
                        placeholder="0x…"
                        value={approveSpender}
                        disabled={!ready || busy}
                        onChange={(event) =>
                          setApproveSpender(event.target.value)
                        }
                      />
                      <p className="text-muted-foreground m-0 text-xs">
                        Defaults to the LiFi Diamond contract address.
                      </p>
                    </div>
                  </div>
                ) : null}

                {selectedPermissionType === ERC20_TRANSFER_AMOUNT ? (
                  <Erc20TransferAmountDelegationFields
                    disabled={!ready || busy}
                    tokens={tokens}
                    tokenAddress={erc20TransferTokenAddress}
                    maxAmount={erc20TransferMaxAmount}
                    startDateSeconds={erc20TransferStartDateSeconds}
                    lifetimeSeconds={erc20TransferLifetimeSeconds}
                    onTokenAddressChange={setErc20TransferTokenAddress}
                    onMaxAmountChange={setErc20TransferMaxAmount}
                    onStartDateSecondsChange={setErc20TransferStartDateSeconds}
                    onLifetimeSecondsChange={setErc20TransferLifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === ERC20_STREAMING ? (
                  <Erc20StreamingDelegationFields
                    disabled={!ready || busy}
                    tokens={tokens}
                    tokenAddress={erc20StreamingTokenAddress}
                    initialAmount={erc20StreamingInitialAmount}
                    maxAmount={erc20StreamingMaxAmount}
                    amountPerSecond={erc20StreamingAmountPerSecond}
                    startDateSeconds={erc20StreamingStartDateSeconds}
                    lifetimeSeconds={erc20StreamingLifetimeSeconds}
                    onTokenAddressChange={setErc20StreamingTokenAddress}
                    onInitialAmountChange={setErc20StreamingInitialAmount}
                    onMaxAmountChange={setErc20StreamingMaxAmount}
                    onAmountPerSecondChange={setErc20StreamingAmountPerSecond}
                    onStartDateSecondsChange={setErc20StreamingStartDateSeconds}
                    onLifetimeSecondsChange={setErc20StreamingLifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === NATIVE_TRANSFER_AMOUNT ? (
                  <NativeTransferAmountDelegationFields
                    disabled={!ready || busy}
                    nativeSymbol={nativeSymbol}
                    maxAmount={nativeTransferMaxAmount}
                    lifetimeSeconds={nativeTransferLifetimeSeconds}
                    onMaxAmountChange={setNativeTransferMaxAmount}
                    onLifetimeSecondsChange={setNativeTransferLifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === NATIVE_STREAMING ? (
                  <NativeStreamingDelegationFields
                    disabled={!ready || busy}
                    nativeSymbol={nativeSymbol}
                    initialAmount={nativeStreamingInitialAmount}
                    maxAmount={nativeStreamingMaxAmount}
                    amountPerSecond={nativeStreamingAmountPerSecond}
                    startDateSeconds={nativeStreamingStartDateSeconds}
                    lifetimeSeconds={nativeStreamingLifetimeSeconds}
                    onInitialAmountChange={setNativeStreamingInitialAmount}
                    onMaxAmountChange={setNativeStreamingMaxAmount}
                    onAmountPerSecondChange={setNativeStreamingAmountPerSecond}
                    onStartDateSecondsChange={setNativeStreamingStartDateSeconds}
                    onLifetimeSecondsChange={setNativeStreamingLifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === NATIVE_PERIOD_TRANSFER ? (
                  <NativePeriodTransferDelegationFields
                    disabled={!ready || busy}
                    nativeSymbol={nativeSymbol}
                    periodAmount={nativePeriodAmount}
                    periodDuration={nativePeriodDuration}
                    startDateSeconds={nativePeriodStartDateSeconds}
                    lifetimeSeconds={nativePeriodLifetimeSeconds}
                    onPeriodAmountChange={setNativePeriodAmount}
                    onPeriodDurationChange={setNativePeriodDuration}
                    onStartDateSecondsChange={setNativePeriodStartDateSeconds}
                    onLifetimeSecondsChange={setNativePeriodLifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === ERC721_TRANSFER ? (
                  <Erc721TransferDelegationFields
                    disabled={!ready || busy}
                    tokenAddress={erc721TokenAddress}
                    tokenId={erc721TokenId}
                    startDateSeconds={erc721StartDateSeconds}
                    lifetimeSeconds={erc721LifetimeSeconds}
                    onTokenAddressChange={setErc721TokenAddress}
                    onTokenIdChange={setErc721TokenId}
                    onStartDateSecondsChange={setErc721StartDateSeconds}
                    onLifetimeSecondsChange={setErc721LifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === OWNERSHIP_TRANSFER ? (
                  <OwnershipTransferDelegationFields
                    disabled={!ready || busy}
                    contractAddress={ownershipContractAddress}
                    newOwner={ownershipNewOwner}
                    lifetimeSeconds={ownershipLifetimeSeconds}
                    onContractAddressChange={setOwnershipContractAddress}
                    onNewOwnerChange={setOwnershipNewOwner}
                    onLifetimeSecondsChange={setOwnershipLifetimeSeconds}
                  />
                ) : null}

                {selectedPermissionType === FUNCTION_CALL ? (
                  <FunctionCallDelegationFields
                    disabled={!ready || busy}
                    nativeSymbol={nativeSymbol}
                    targets={functionCallTargets}
                    selectors={functionCallSelectors}
                    maxValue={functionCallMaxValue}
                    calldataMode={functionCallCalldataMode}
                    allowedCalldata={functionCallAllowedCalldata}
                    exactCalldata={functionCallExactCalldata}
                    lifetimeSeconds={functionCallLifetimeSeconds}
                    onTargetsChange={setFunctionCallTargets}
                    onSelectorsChange={setFunctionCallSelectors}
                    onMaxValueChange={setFunctionCallMaxValue}
                    onCalldataModeChange={setFunctionCallCalldataMode}
                    onAllowedCalldataChange={setFunctionCallAllowedCalldata}
                    onExactCalldataChange={setFunctionCallExactCalldata}
                    onLifetimeSecondsChange={setFunctionCallLifetimeSeconds}
                  />
                ) : null}

                {chainSupportedForType && !playgroundFormUiImplemented ? (
                  <p className="text-muted-foreground m-0 text-sm">
                    Supported by wallet; playground UI not implemented yet for
                    this permission type.
                  </p>
                ) : null}

                {showFormHint ? (
                  <p className="text-muted-foreground m-0 text-xs">
                    Complete or fix the fields above to enable request.
                  </p>
                ) : null}

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    disabled={requestDisabled}
                    onClick={handleRequestPermission}
                  >
                    Request permission
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    disabled={!ready || busy}
                    onClick={onGetGrantedPermissions}
                  >
                    Get granted
                  </Button>
                </div>
              </>
            )}
          </>
        ) : null}

        {sessionGrants.length > 0 ? (
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {sessionGrants.map((grant) => (
              <li
                key={grant.id}
                className="border-border flex flex-col gap-2 rounded-md border p-2"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <p className="text-foreground m-0 text-xs font-medium">
                    {grant.summary}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="self-start sm:shrink-0"
                    disabled={!evmChain || !ready || busy}
                    onClick={() => onCancelDelegation(grant.id)}
                  >
                    Cancel
                  </Button>
                </div>
                <pre className="border-border bg-muted/40 m-0 max-h-40 overflow-auto rounded-md border p-2 font-mono text-[0.65rem] break-all whitespace-pre-wrap">
                  {grant.json}
                </pre>
              </li>
            ))}
          </ul>
        ) : null}

        {delegationsOutput ? (
          <pre className="border-border bg-muted/40 overflow-x-auto rounded-md border p-3 font-mono text-xs break-all whitespace-pre-wrap">
            {delegationsOutput}
          </pre>
        ) : null}
      </div>

      <ResponsePanel
        status={status}
        statusIsError={statusIsError}
        outputText={null}
      />
    </div>
  );
}
