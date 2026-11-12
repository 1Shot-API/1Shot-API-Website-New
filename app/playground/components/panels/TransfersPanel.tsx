import { getAddress, isAddress } from "viem";

import type { CapabilityToken } from "../../../docs/components/relayerBundleUtils";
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
  usdcDestination: string;
  usdcAmount: string;
  status: string;
  statusIsError: boolean;
  usdcOutput: string | null;
  txHash: string | null;
  txExplorerUrl: string | null;
  onTransferTokenChange: (address: string) => void;
  onUsdcDestinationChange: (address: string) => void;
  onUsdcAmountChange: (amount: string) => void;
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
  usdcDestination,
  usdcAmount,
  status,
  statusIsError,
  usdcOutput,
  txHash,
  txExplorerUrl,
  onTransferTokenChange,
  onUsdcDestinationChange,
  onUsdcAmountChange,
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

  const sendInputsValid = (() => {
    if (!transferTokenAddress) return false;
    if (!isAddress(usdcDestination.trim())) return false;
    const amount = Number(usdcAmount.trim());
    return Number.isFinite(amount) && amount > 0;
  })();

  const sendDisabled =
    !ready || busy || transferTokensLoading || !sendInputsValid;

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
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="usdc-destination-input">Destination</Label>
          <Input
            id="usdc-destination-input"
            className="font-mono text-[0.85rem]"
            spellCheck={false}
            autoComplete="off"
            placeholder="0x…"
            value={usdcDestination}
            disabled={!ready || !transferTokenAddress}
            onChange={(event) => onUsdcDestinationChange(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="usdc-amount-input">Amount ({amountSymbol})</Label>
          <Input
            id="usdc-amount-input"
            spellCheck={false}
            autoComplete="off"
            inputMode="decimal"
            placeholder="1.0"
            value={usdcAmount}
            disabled={!ready || !transferTokenAddress}
            onChange={(event) => onUsdcAmountChange(event.target.value)}
          />
        </div>
        <Button
          type="button"
          className="w-full bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
          disabled={sendDisabled}
          onClick={onSendTransfer}
        >
          Send {amountSymbol}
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
