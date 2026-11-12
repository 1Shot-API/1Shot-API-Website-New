import { getAddress, isAddress, parseUnits } from "viem";

import {
  tokenDecimals,
  type CapabilityToken,
} from "../../../docs/components/relayerBundleUtils";
import { testActionSectionDescription } from "../../constants/testActionSections";
import {
  paymentTokenIconSrc,
  truncateTokenAddress,
} from "../../lib/paymentTokens";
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
import { hostChainMeta } from "../WalletActions";

/** Wallet `wallet_sendCalls` rejects bundles larger than this with error 5740. */
export const MAX_TRANSFER_CALLS = 16;

export interface ITransferDraft {
  id: string;
  destination: string;
  amount: string;
}

export function emptyTransferDraft(id = crypto.randomUUID()): ITransferDraft {
  return {
    id,
    destination: "",
    amount: "",
  };
}

export interface ITransfersPanelProps {
  ready: boolean;
  busy: boolean;
  account: string | null;
  chainId: string;
  transferTokens: CapabilityToken[];
  transferTokenAddress: string;
  transferTokensLoading: boolean;
  transferTokensError: string | null;
  transferBalance: string | null;
  transferBalanceLoading: boolean;
  transferBalanceError: string | null;
  transferRows: readonly ITransferDraft[];
  status: string;
  statusIsError: boolean;
  usdcOutput: string | null;
  txHash: string | null;
  txExplorerUrl: string | null;
  onTransferTokenChange: (address: string) => void;
  onTransferRowsChange: (
    next:
      | ITransferDraft[]
      | ((rows: ITransferDraft[]) => ITransferDraft[]),
  ) => void;
  onSendTransfer: () => void;
}

function TokenSelectItem({ token }: { token: CapabilityToken }) {
  const icon = paymentTokenIconSrc(token.symbol);
  const label = token.symbol ?? truncateTokenAddress(token.address);
  return (
    <span className="flex min-w-0 items-center gap-2">
      {icon ? (
        <img alt="" src={icon} className="h-5 w-5 shrink-0" aria-hidden />
      ) : null}
      <span className="truncate font-medium">{label}</span>
      <span className="truncate font-mono text-[10px] text-muted-foreground">
        {truncateTokenAddress(getAddress(token.address))}
      </span>
    </span>
  );
}

/** Decimal token amount that `parseUnits` accepts and that is greater than zero. */
export function parseTransferAmount(
  amount: string,
  decimals: number,
): bigint | null {
  try {
    const value = parseUnits(amount.trim(), decimals);
    return value > 0n ? value : null;
  } catch {
    return null;
  }
}

export function TransfersPanel({
  ready,
  busy,
  account,
  chainId,
  transferTokens,
  transferTokenAddress,
  transferTokensLoading,
  transferTokensError,
  transferBalance,
  transferBalanceLoading,
  transferBalanceError,
  transferRows,
  status,
  statusIsError,
  usdcOutput,
  txHash,
  txExplorerUrl,
  onTransferTokenChange,
  onTransferRowsChange,
  onSendTransfer,
}: ITransfersPanelProps) {
  const chain = hostChainMeta(chainId);
  const isTestnet = chain?.isTestnet ?? false;
  const selectedToken = transferTokens.find(
    (token) =>
      transferTokenAddress &&
      getAddress(token.address) === getAddress(transferTokenAddress),
  );
  const amountSymbol = selectedToken?.symbol ?? "token";
  const amountDecimals =
    selectedToken != null ? tokenDecimals(selectedToken.decimals) : null;
  const inputsLocked = !ready || !transferTokenAddress;
  const several = transferRows.length > 1;

  const sendInputsValid =
    amountDecimals != null &&
    transferRows.length > 0 &&
    transferRows.length <= MAX_TRANSFER_CALLS &&
    transferRows.every(
      (row) =>
        isAddress(row.destination.trim()) &&
        parseTransferAmount(row.amount, amountDecimals) != null,
    );

  const sendDisabled =
    !ready || busy || transferTokensLoading || !sendInputsValid;
  const addDisabled =
    inputsLocked || busy || transferRows.length >= MAX_TRANSFER_CALLS;

  let balanceLine: string;
  if (!account) {
    balanceLine = "Connect wallet to view balance";
  } else if (transferBalanceLoading) {
    balanceLine = "Loading balance…";
  } else if (transferBalanceError) {
    balanceLine = transferBalanceError;
  } else if (transferBalance) {
    balanceLine = transferBalance;
  } else if (transferTokenAddress) {
    balanceLine = "—";
  } else {
    balanceLine = "Select a token";
  }

  const patchRow = (
    id: string,
    patch: Partial<Pick<ITransferDraft, "destination" | "amount">>,
  ) => {
    onTransferRowsChange((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("transfers")}
      />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="transfer-token-select">Token</Label>
        <Select
          value={transferTokenAddress || undefined}
          disabled={!ready || busy || transferTokensLoading}
          onValueChange={onTransferTokenChange}
        >
          <SelectTrigger
            id="transfer-token-select"
            aria-label="Payment token"
            className="w-full"
          >
            <SelectValue
              placeholder={
                transferTokensLoading
                  ? "Loading tokens…"
                  : "Select payment token"
              }
            />
          </SelectTrigger>
          <SelectContent>
            {transferTokens.map((token) => (
              <SelectItem key={token.address} value={getAddress(token.address)}>
                <TokenSelectItem token={token} />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {transferTokensError ? (
          <p className="text-sm text-destructive">{transferTokensError}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1">
        <SectionLabel>Balance</SectionLabel>
        <p
          className={`text-sm font-medium tabular-nums ${
            transferBalanceError ? "text-destructive" : "text-slate-800"
          }`}
        >
          {balanceLine}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {transferRows.map((row, index) => (
          <div
            key={row.id}
            className={
              several
                ? "border-border flex flex-col gap-3 rounded-lg border p-3"
                : "flex flex-col gap-3"
            }
          >
            {several ? (
              <div className="flex items-center justify-between gap-2">
                <SectionLabel>Transfer {index + 1}</SectionLabel>
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  disabled={busy}
                  onClick={() =>
                    onTransferRowsChange((rows) =>
                      rows.length <= 1
                        ? rows
                        : rows.filter((entry) => entry.id !== row.id),
                    )
                  }
                >
                  Remove
                </Button>
              </div>
            ) : null}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`transfer-destination-${row.id}`}>
                Destination
              </Label>
              <Input
                id={`transfer-destination-${row.id}`}
                className="font-mono text-[0.85rem]"
                spellCheck={false}
                autoComplete="off"
                placeholder="0x…"
                value={row.destination}
                disabled={inputsLocked}
                onChange={(event) =>
                  patchRow(row.id, { destination: event.target.value })
                }
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={`transfer-amount-${row.id}`}>
                Amount ({amountSymbol})
              </Label>
              <Input
                id={`transfer-amount-${row.id}`}
                spellCheck={false}
                autoComplete="off"
                inputMode="decimal"
                placeholder="1.0"
                value={row.amount}
                disabled={inputsLocked}
                onChange={(event) =>
                  patchRow(row.id, { amount: event.target.value })
                }
              />
            </div>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={addDisabled}
          onClick={() =>
            onTransferRowsChange((rows) =>
              rows.length >= MAX_TRANSFER_CALLS
                ? rows
                : [...rows, emptyTransferDraft()],
            )
          }
        >
          Add transfer
        </Button>
        <Button
          type="button"
          className="w-full bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
          disabled={sendDisabled}
          onClick={onSendTransfer}
        >
          {several
            ? `Send ${transferRows.length} transfers`
            : `Send ${amountSymbol}`}
        </Button>
      </div>

      {isTestnet ? (
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" asChild>
            <a
              href="https://faucet.circle.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Testnet USDC
            </a>
          </Button>
        </div>
      ) : null}

      <ResponsePanel
        status={status}
        statusIsError={statusIsError}
        outputText={usdcOutput}
        txHash={txHash}
        txExplorerUrl={txExplorerUrl}
      />
    </div>
  );
}
