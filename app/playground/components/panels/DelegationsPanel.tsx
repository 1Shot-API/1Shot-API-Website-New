"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import {
  ChainUtils,
  type IExecutionPermissionRequest,
  type SupportedExecutionPermissions,
} from "@1shotapi/ows-types";
import { isAddress } from "viem";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  buildErc20PeriodicRequest,
  buildLiFiSwapApproveRequest,
  buildLiFiSwapPeriodicRequest,
  DEFAULT_AMOUNT_PER_PERIOD,
  DEFAULT_ERC20_PERIODIC_MEMO,
  DEFAULT_LIFETIME_SECONDS,
  DEFAULT_PERIOD_INTERVAL_SECONDS,
  defaultLiFiSwapPeriodicValues,
  delegationTokensForChain,
  ERC20_TOKEN_PERIODIC,
  isErc20PeriodicFormValid,
  isLiFiSwapApproveFormValid,
  isLiFiSwapPeriodicFormValid,
  LIFI_SWAP_APPROVE,
  LIFI_SWAP_PERIODIC,
  permissionTypeLabel,
  supportedTypesForChain,
  defaultStartDateSeconds,
} from "../../constants/delegationDemo";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  ActionSectionHeading,
  ResponsePanel,
  SectionLabel,
} from "../playgroundUi";
import { testActionSectionDescription } from "../../constants/testActionSections";
import { Erc20PeriodicDelegationFields } from "./Erc20PeriodicDelegationFields";
import { LiFiSwapPeriodicDelegationFields } from "./LiFiSwapPeriodicDelegationFields";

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
  const isSolana = ChainUtils.isSolanaChainId(chainId);
  const actionsDisabled = !ready || busy || isSolana;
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
  const [userMemo, setUserMemo] = useState(DEFAULT_ERC20_PERIODIC_MEMO);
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

  const tokens = useMemo(
    () => delegationTokensForChain(chainId),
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

  const loadSupported = useCallback(
    (force = false) => {
      const provider = getEthereumProvider();
      if (!ready || !provider) {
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
    [getEthereumProvider, ready],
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
    if (selectedPermissionType === ERC20_TOKEN_PERIODIC) {
      setUserMemo(DEFAULT_ERC20_PERIODIC_MEMO);
    }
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

  const delegateTrimmed = delegationDelegateAddress.trim();
  const delegateAddressError =
    delegateTrimmed && !isAddress(delegateTrimmed)
      ? "Enter a valid EVM address."
      : null;

  const selectedToken =
    tokens.find(
      (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
    ) ?? tokens[0];

  const selectedLiFiInputToken =
    tokens.find(
      (token) => token.address.toLowerCase() === lifiInputToken.toLowerCase(),
    ) ?? tokens[0];

  const selectedApproveToken =
    tokens.find(
      (token) =>
        token.address.toLowerCase() === approveTokenAddress.toLowerCase(),
    ) ?? tokens[0];

  const erc20FormValid = isErc20PeriodicFormValid({
    tokens,
    tokenAddress,
    amountPerPeriod,
    periodIntervalSeconds,
    startDateSeconds,
    lifetimeSeconds,
  });

  const lifiPeriodicFormValid = isLiFiSwapPeriodicFormValid({
    tokens,
    lifiDiamond,
    inputToken: lifiInputToken,
    outputAssetId: lifiOutputAssetId,
    outputRecipient: lifiOutputRecipient,
    destinationChainId: lifiDestinationChainId,
    quoteSigner: lifiQuoteSigner,
    periodAmount: lifiPeriodAmount,
    periodDuration: lifiPeriodDuration,
    startDateSeconds: lifiStartDateSeconds,
    slippageBps: lifiSlippageBps,
  });

  const lifiApproveFormValid = isLiFiSwapApproveFormValid({
    tokens,
    tokenAddress: approveTokenAddress,
    spender: approveSpender,
  });

  const typeFormValid =
    selectedPermissionType === ERC20_TOKEN_PERIODIC
      ? erc20FormValid
      : selectedPermissionType === LIFI_SWAP_PERIODIC
        ? lifiPeriodicFormValid
        : selectedPermissionType === LIFI_SWAP_APPROVE
          ? lifiApproveFormValid
          : false;

  const requestDisabled =
    !ready ||
    busy ||
    isSolana ||
    delegationDelegateLoading ||
    supportedState.kind !== "ready" ||
    !chainSupportedForType ||
    !isAddress(delegateTrimmed) ||
    !typeFormValid;

  const showLiFiFormHint =
    supportedState.kind === "ready" &&
    (selectedPermissionType === LIFI_SWAP_PERIODIC ||
      selectedPermissionType === LIFI_SWAP_APPROVE) &&
    ready &&
    !busy &&
    !delegationDelegateLoading &&
    chainSupportedForType &&
    isAddress(delegateTrimmed) &&
    !typeFormValid;

  function handleRequestPermission(): void {
    if (!isAddress(delegateTrimmed) || !chainSupportedForType) return;

    if (selectedPermissionType === ERC20_TOKEN_PERIODIC) {
      if (!selectedToken || !erc20FormValid) return;
      onRequestDelegation(
        buildErc20PeriodicRequest({
          chainId,
          delegateAddress: delegateTrimmed,
          tokenAddress: selectedToken.address,
          tokenDecimals: selectedToken.decimals,
          amountPerPeriod,
          periodIntervalSeconds,
          startDateSeconds,
          lifetimeSeconds,
          userMemo,
        }),
      );
      return;
    }

    if (selectedPermissionType === LIFI_SWAP_APPROVE) {
      if (!selectedApproveToken || !lifiApproveFormValid) return;
      onRequestDelegation(
        buildLiFiSwapApproveRequest({
          chainId,
          delegateAddress: delegateTrimmed,
          tokenAddress: selectedApproveToken.address,
          spender: approveSpender.trim(),
        }),
      );
      return;
    }

    if (selectedPermissionType === LIFI_SWAP_PERIODIC) {
      if (!selectedLiFiInputToken || !lifiPeriodicFormValid) return;
      onRequestDelegation([
        buildLiFiSwapApproveRequest({
          chainId,
          delegateAddress: delegateTrimmed,
          tokenAddress: selectedLiFiInputToken.address,
          spender: lifiDiamond.trim(),
        }),
        buildLiFiSwapPeriodicRequest({
          chainId,
          delegateAddress: delegateTrimmed,
          lifiDiamond: lifiDiamond.trim(),
          inputToken: selectedLiFiInputToken.address,
          tokenDecimals: selectedLiFiInputToken.decimals,
          outputAssetId: lifiOutputAssetId.trim(),
          outputRecipient: lifiOutputRecipient.trim(),
          destinationChainId: lifiDestinationChainId.trim(),
          quoteSigner: lifiQuoteSigner.trim(),
          periodAmount: lifiPeriodAmount,
          periodDuration: lifiPeriodDuration,
          startDateSeconds: lifiStartDateSeconds,
          slippageBps: lifiSlippageBps,
        }),
      ]);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("delegations")}
      />

      <div className="flex flex-col gap-1.5">
        <SectionLabel>Delegations (EIP-7715)</SectionLabel>
        {isSolana ? (
          <p className="text-muted-foreground m-0 text-sm">
            EIP-7715 delegations are EVM-only. Switch to an EVM chain to request
            permissions.
          </p>
        ) : null}

        {supportedState.kind === "loading" ? (
          <p className="text-muted-foreground m-0 text-sm">
            Loading supported permissions…
          </p>
        ) : null}

        {supportedState.kind === "error" ? (
          <div className="flex flex-col gap-2">
            <p className="text-destructive m-0 text-sm" role="alert">
              {supportedState.message}
            </p>
            <Button
              type="button"
              variant="outline"
              className="w-fit"
              disabled={actionsDisabled}
              onClick={() => loadSupported(true)}
            >
              Retry
            </Button>
          </div>
        ) : null}

        {supportedState.kind === "ready" ? (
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
                    disabled={actionsDisabled}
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

                {selectedPermissionType === ERC20_TOKEN_PERIODIC ? (
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="delegation-user-memo">User memo</Label>
                    <Textarea
                      id="delegation-user-memo"
                      rows={2}
                      spellCheck={false}
                      value={userMemo}
                      disabled={actionsDisabled}
                      onChange={(event) => setUserMemo(event.target.value)}
                    />
                  </div>
                ) : null}

                {selectedPermissionType === ERC20_TOKEN_PERIODIC ? (
                  <Erc20PeriodicDelegationFields
                    disabled={actionsDisabled}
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
                    disabled={actionsDisabled}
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
                        disabled={actionsDisabled}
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
                        disabled={actionsDisabled}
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

                {selectedPermissionType !== ERC20_TOKEN_PERIODIC &&
                selectedPermissionType !== LIFI_SWAP_PERIODIC &&
                selectedPermissionType !== LIFI_SWAP_APPROVE ? (
                  <p className="text-muted-foreground m-0 text-xs">
                    Supported by wallet; playground UI not implemented yet for
                    this permission type.
                  </p>
                ) : null}

                {showLiFiFormHint ? (
                  <p className="text-muted-foreground m-0 text-xs">
                    Complete or fix the LiFi fields above to enable request.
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
                    disabled={actionsDisabled}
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
                    disabled={actionsDisabled}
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
