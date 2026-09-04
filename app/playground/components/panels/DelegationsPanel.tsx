import { isAddress } from "viem";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  ActionSectionHeading,
  ResponsePanel,
  SectionLabel,
} from "../playgroundUi";

export interface IDelegationsPanelProps {
  ready: boolean;
  busy: boolean;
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
  onDelegationDelegateChange: (address: string) => void;
  onRequestDelegation: () => void;
  onRequestLiFiDelegation: () => void;
  onCancelDelegation: (id: string) => void;
  onGetSupportedPermissions: () => void;
  onGetGrantedPermissions: () => void;
}

export function DelegationsPanel({
  ready,
  busy,
  status,
  statusIsError,
  sessionGrants,
  delegationsOutput,
  delegationDelegateAddress,
  delegationDelegateLoading,
  delegationDelegateError,
  onDelegationDelegateChange,
  onRequestDelegation,
  onRequestLiFiDelegation,
  onCancelDelegation,
  onGetSupportedPermissions,
  onGetGrantedPermissions,
}: IDelegationsPanelProps) {
  const delegateTrimmed = delegationDelegateAddress.trim();
  const delegateAddressError =
    delegateTrimmed && !isAddress(delegateTrimmed)
      ? "Enter a valid EVM address."
      : null;
  const requestDisabled =
    !ready ||
    busy ||
    delegationDelegateLoading ||
    !isAddress(delegateTrimmed);

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        title="Delegations"
        description="Request a periodic stablecoin spending permission for the current chain. The delegate address is the EIP-7715 to field — use the 1Shot relayer targetAddress for direct redemption (Path B1)."
      />

      <div className="flex flex-col gap-1.5">
        <SectionLabel>Delegations (EIP-7715)</SectionLabel>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="delegation-delegate-input">Delegate address</Label>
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
              Defaults to the 1Shot relayer targetAddress for the selected
              chain.
            </p>
          )}
          {delegateAddressError ? (
            <p className="text-destructive m-0 text-xs" role="alert">
              {delegateAddressError}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={requestDisabled}
            onClick={onRequestDelegation}
          >
            Request permission
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={requestDisabled}
            onClick={onRequestLiFiDelegation}
          >
            Request LiFi (Base)
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={!ready || busy}
            onClick={onGetSupportedPermissions}
          >
            Get supported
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
