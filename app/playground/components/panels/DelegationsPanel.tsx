import { Button } from "../ui/button";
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
  onRequestDelegation: () => void;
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
  onRequestDelegation,
  onCancelDelegation,
  onGetSupportedPermissions,
  onGetGrantedPermissions,
}: IDelegationsPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        title="Delegations"
        description="Request a periodic USDC spending permission for the current chain (session key held in memory only). Relayer-enabled chains only."
      />

      <div className="flex flex-col gap-1.5">
        <SectionLabel>Delegations (EIP-7715)</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={!ready || busy}
            onClick={onRequestDelegation}
          >
            Request permission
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
            className="col-span-2 w-full"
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
