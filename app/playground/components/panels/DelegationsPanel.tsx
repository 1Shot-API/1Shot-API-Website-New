"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import type {
  IExecutionPermissionRequest,
  SupportedExecutionPermissions,
} from "@1shotapi/ows-types";
import { isAddress } from "viem";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  buildErc20PeriodicRequest,
  DEFAULT_AMOUNT_PER_PERIOD,
  DEFAULT_ERC20_PERIODIC_MEMO,
  DEFAULT_LIFETIME_SECONDS,
  DEFAULT_PERIOD_INTERVAL_SECONDS,
  delegationTokensForChain,
  ERC20_TOKEN_PERIODIC,
  isErc20PeriodicFormValid,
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
import { Erc20PeriodicDelegationFields } from "./Erc20PeriodicDelegationFields";

export type IPlaygroundDelegationRequest = Omit<
  IExecutionPermissionRequest,
  "from"
>;

export interface IDelegationsPanelProps {
  ready: boolean;
  busy: boolean;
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
  onRequestDelegation: (request: IPlaygroundDelegationRequest) => void;
  onRequestLiFiDelegation: () => void;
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
  onRequestLiFiDelegation,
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
  const [userMemo, setUserMemo] = useState(DEFAULT_ERC20_PERIODIC_MEMO);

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

  const loadSupported = useCallback(() => {
    const provider = getEthereumProvider();
    if (!ready || !provider) {
      setSupportedState({ kind: "loading" });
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
        setSupportedState({
          kind: "ready",
          supported: result as SupportedExecutionPermissions,
        });
      } catch (error) {
        setSupportedState({
          kind: "error",
          message:
            error instanceof Error
              ? error.message
              : "Failed to load supported permissions.",
        });
      }
    })();
  }, [getEthereumProvider, ready]);

  useEffect(() => {
    loadSupported();
  }, [loadSupported]);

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
  }, [tokens]);

  const delegateTrimmed = delegationDelegateAddress.trim();
  const delegateAddressError =
    delegateTrimmed && !isAddress(delegateTrimmed)
      ? "Enter a valid EVM address."
      : null;

  const selectedToken =
    tokens.find(
      (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
    ) ?? tokens[0];

  const erc20FormValid = isErc20PeriodicFormValid({
    tokens,
    tokenAddress,
    amountPerPeriod,
    periodIntervalSeconds,
    startDateSeconds,
    lifetimeSeconds,
  });

  const requestDisabled =
    !ready ||
    busy ||
    delegationDelegateLoading ||
    supportedState.kind !== "ready" ||
    !chainSupportedForType ||
    !isAddress(delegateTrimmed) ||
    (selectedPermissionType === ERC20_TOKEN_PERIODIC && !erc20FormValid);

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
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        title="Delegations"
        description="Discover supported EIP-7715 permission types, configure a request, then grant via the wallet. The delegate address is the to field — use the 1Shot relayer targetAddress for direct redemption (Path B1)."
      />

      <div className="flex flex-col gap-1.5">
        <SectionLabel>Delegations (EIP-7715)</SectionLabel>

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
              disabled={!ready || busy}
              onClick={loadSupported}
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

                {selectedPermissionType === ERC20_TOKEN_PERIODIC ? (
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
                  </div>
                ) : null}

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
                ) : (
                  <p className="text-muted-foreground m-0 text-xs">
                    Supported by wallet; playground UI not implemented yet for
                    this permission type.
                  </p>
                )}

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
                    disabled={
                      !ready ||
                      busy ||
                      delegationDelegateLoading ||
                      !isAddress(delegateTrimmed)
                    }
                    onClick={onRequestLiFiDelegation}
                  >
                    Request LiFi (Base)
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
                    disabled={!ready || busy}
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
