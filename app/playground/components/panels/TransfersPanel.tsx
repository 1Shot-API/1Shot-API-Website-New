import { isAddress } from "viem";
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
import type { UsdcMode } from "../WalletActions";
import { hostChainMeta } from "../WalletActions";
import { testActionSectionDescription } from "../../constants/testActionSections";
import {
  ActionSectionHeading,
  ResponsePanel,
  SectionLabel,
} from "../playgroundUi";

export interface ITransfersPanelProps {
  ready: boolean;
  busy: boolean;
  chainId: string;
  usdcMode: UsdcMode;
  usdcDestination: string;
  usdcAmount: string;
  status: string;
  statusIsError: boolean;
  usdcOutput: string | null;
  txHash: string | null;
  txExplorerUrl: string | null;
  onUsdcModeChange: (mode: UsdcMode) => void;
  onUsdcDestinationChange: (address: string) => void;
  onUsdcAmountChange: (amount: string) => void;
  onUsdcAction: () => void;
}

export function TransfersPanel({
  ready,
  busy,
  chainId,
  usdcMode,
  usdcDestination,
  usdcAmount,
  status,
  statusIsError,
  usdcOutput,
  txHash,
  txExplorerUrl,
  onUsdcModeChange,
  onUsdcDestinationChange,
  onUsdcAmountChange,
  onUsdcAction,
}: ITransfersPanelProps) {
  const chain = hostChainMeta(chainId);
  const tokenSymbol = chain?.tokenSymbol ?? "USDC";
  const isTestnet = chain?.isTestnet ?? false;

  const sendInputsValid = (() => {
    if (!isAddress(usdcDestination.trim())) return false;
    const amount = Number(usdcAmount.trim());
    return Number.isFinite(amount) && amount > 0;
  })();

  const usdcActionDisabled =
    !ready || busy || (usdcMode === "send" && !sendInputsValid);

  return (
    <div className="flex flex-col gap-4">
      <ActionSectionHeading
        description={testActionSectionDescription("transfers")}
      />

      <div className="flex flex-col gap-1.5">
        <SectionLabel>Contract state interactions</SectionLabel>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Select
            value={usdcMode}
            disabled={!ready || busy}
            onValueChange={(value) => {
              if (value === "balance" || value === "send") {
                onUsdcModeChange(value);
              }
            }}
          >
            <SelectTrigger
              id="usdc-mode-select"
              aria-label={`${tokenSymbol} action`}
              className="w-full sm:min-w-48 sm:w-auto"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="balance">
                Check {tokenSymbol} Balance
              </SelectItem>
              <SelectItem value="send">Send {tokenSymbol}</SelectItem>
            </SelectContent>
          </Select>
          <Button
            type="button"
            className="w-full bg-[#239aaa] text-white hover:bg-[#1d7f8d] sm:flex-1"
            disabled={usdcActionDisabled}
            onClick={onUsdcAction}
          >
            {usdcMode === "send"
              ? `Send ${tokenSymbol}`
              : "Execute Read Call"}
          </Button>
        </div>

        {usdcMode === "send" ? (
          <div className="mt-1.5 flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="usdc-destination-input">Destination</Label>
              <Input
                id="usdc-destination-input"
                className="font-mono text-[0.85rem]"
                spellCheck={false}
                autoComplete="off"
                placeholder="0x…"
                value={usdcDestination}
                disabled={!ready}
                onChange={(event) =>
                  onUsdcDestinationChange(event.target.value)
                }
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="usdc-amount-input">Amount ({tokenSymbol})</Label>
              <Input
                id="usdc-amount-input"
                spellCheck={false}
                autoComplete="off"
                inputMode="decimal"
                placeholder="1.0"
                value={usdcAmount}
                disabled={!ready}
                onChange={(event) => onUsdcAmountChange(event.target.value)}
              />
            </div>
          </div>
        ) : null}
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
