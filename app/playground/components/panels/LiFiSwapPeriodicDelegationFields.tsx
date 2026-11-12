"use client";

import { isAddress, isHex } from "viem";

import {
  DEFAULT_LIFI_PERIOD_AMOUNT,
  DEFAULT_LIFI_SLIPPAGE_BPS,
  DEFAULT_PERIOD_INTERVAL_SECONDS,
  PERIOD_INTERVAL_OPTIONS,
  type IDelegationTokenOption,
  unixToDatetimeLocalValue,
} from "../../constants/delegationDemo";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

function isBytes32Hex(value: string): boolean {
  if (!isHex(value)) return false;
  return (value.length - 2) / 2 === 32;
}

export interface ILiFiSwapPeriodicDelegationFieldsProps {
  disabled?: boolean;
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
  onLifiDiamondChange: (value: string) => void;
  onInputTokenChange: (value: string) => void;
  onOutputAssetIdChange: (value: string) => void;
  onOutputRecipientChange: (value: string) => void;
  onDestinationChainIdChange: (value: string) => void;
  onQuoteSignerChange: (value: string) => void;
  onPeriodAmountChange: (value: string) => void;
  onPeriodDurationChange: (value: number) => void;
  onStartDateSecondsChange: (value: number) => void;
  onSlippageBpsChange: (value: string) => void;
}

export function LiFiSwapPeriodicDelegationFields({
  disabled = false,
  tokens,
  lifiDiamond,
  inputToken,
  outputAssetId,
  outputRecipient,
  destinationChainId,
  quoteSigner,
  periodAmount,
  periodDuration,
  startDateSeconds,
  slippageBps,
  onLifiDiamondChange,
  onInputTokenChange,
  onOutputAssetIdChange,
  onOutputRecipientChange,
  onDestinationChainIdChange,
  onQuoteSignerChange,
  onPeriodAmountChange,
  onPeriodDurationChange,
  onStartDateSecondsChange,
  onSlippageBpsChange,
}: ILiFiSwapPeriodicDelegationFieldsProps) {
  const selectedToken =
    tokens.find(
      (token) => token.address.toLowerCase() === inputToken.toLowerCase(),
    ) ?? tokens[0];

  const lifiDiamondError =
    lifiDiamond.trim() && !isAddress(lifiDiamond.trim())
      ? "Enter a valid LiFi Diamond address."
      : null;
  const outputAssetIdError =
    outputAssetId.trim() && !isBytes32Hex(outputAssetId.trim())
      ? "Enter a valid bytes32 hex value (0x + 64 hex chars)."
      : null;
  const outputRecipientError =
    outputRecipient.trim() && !isBytes32Hex(outputRecipient.trim())
      ? "Enter a valid bytes32 hex value (0x + 64 hex chars)."
      : null;
  const destinationChainIdError =
    destinationChainId.trim() &&
    (Number(destinationChainId.trim()) <= 0 ||
      !Number.isFinite(Number(destinationChainId.trim())))
      ? "Enter a chain ID greater than zero."
      : null;
  const quoteSignerError =
    quoteSigner.trim() && !isAddress(quoteSigner.trim())
      ? "Enter a valid quote signer address."
      : null;
  const amountError =
    periodAmount.trim() &&
    (Number(periodAmount.trim()) <= 0 ||
      !Number.isFinite(Number(periodAmount.trim())))
      ? "Enter an amount greater than zero."
      : null;
  const slippageError =
    slippageBps.trim() &&
    (() => {
      const value = Number(slippageBps.trim());
      return (
        !Number.isFinite(value) ||
        !Number.isInteger(value) ||
        value < 0 ||
        value >= 10_000
      );
    })()
      ? "Slippage must be an integer from 0 to 9999 basis points."
      : null;

  if (tokens.length === 0) {
    return (
      <p className="text-muted-foreground m-0 text-xs">
        No USDC or USDT token configured for this chain.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-input-token">Input token</Label>
        <Select
          value={inputToken || selectedToken?.address}
          disabled={disabled}
          onValueChange={onInputTokenChange}
        >
          <SelectTrigger id="lifi-input-token" className="w-full">
            <SelectValue placeholder="Select input token" />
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
        <Label htmlFor="lifi-diamond">LiFi Diamond</Label>
        <Input
          id="lifi-diamond"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="0x…"
          value={lifiDiamond}
          disabled={disabled}
          aria-invalid={Boolean(lifiDiamondError)}
          onChange={(event) => onLifiDiamondChange(event.target.value)}
        />
        {lifiDiamondError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {lifiDiamondError}
          </p>
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            Official LiFi Diamond contract on the source chain.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-output-asset">Output asset ID</Label>
        <Input
          id="lifi-output-asset"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="0x…"
          value={outputAssetId}
          disabled={disabled}
          aria-invalid={Boolean(outputAssetIdError)}
          onChange={(event) => onOutputAssetIdChange(event.target.value)}
        />
        {outputAssetIdError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {outputAssetIdError}
          </p>
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            Desired output asset as bytes32 (EVM address left-padded or LiFi
            non-EVM encoding).
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-output-recipient">Output recipient</Label>
        <Input
          id="lifi-output-recipient"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="0x…"
          value={outputRecipient}
          disabled={disabled}
          aria-invalid={Boolean(outputRecipientError)}
          onChange={(event) => onOutputRecipientChange(event.target.value)}
        />
        {outputRecipientError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {outputRecipientError}
          </p>
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            Where output is delivered, as bytes32 (wallet, BTC encoding, etc.).
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-destination-chain">Destination chain ID</Label>
        <Input
          id="lifi-destination-chain"
          inputMode="numeric"
          spellCheck={false}
          autoComplete="off"
          placeholder="8453"
          value={destinationChainId}
          disabled={disabled}
          aria-invalid={Boolean(destinationChainIdError)}
          onChange={(event) => onDestinationChainIdChange(event.target.value)}
        />
        {destinationChainIdError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {destinationChainIdError}
          </p>
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            LiFi destination chain (EVM chainId or LiFi non-EVM id).
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-quote-signer">Quote signer</Label>
        <Input
          id="lifi-quote-signer"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="0x…"
          value={quoteSigner}
          disabled={disabled}
          aria-invalid={Boolean(quoteSignerError)}
          onChange={(event) => onQuoteSignerChange(event.target.value)}
        />
        {quoteSignerError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {quoteSignerError}
          </p>
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            Address allowed to sign per-execution quotes.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-period-amount">
          Period amount
          {selectedToken ? ` (${selectedToken.symbol})` : ""}
        </Label>
        <Input
          id="lifi-period-amount"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_LIFI_PERIOD_AMOUNT}
          value={periodAmount}
          disabled={disabled}
          aria-invalid={Boolean(amountError)}
          onChange={(event) => onPeriodAmountChange(event.target.value)}
        />
        {amountError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {amountError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-period-duration">Period duration</Label>
        <Select
          value={String(periodDuration || DEFAULT_PERIOD_INTERVAL_SECONDS)}
          disabled={disabled}
          onValueChange={(value) =>
            onPeriodDurationChange(Number.parseInt(value, 10))
          }
        >
          <SelectTrigger id="lifi-period-duration" className="w-full">
            <SelectValue placeholder="Select interval" />
          </SelectTrigger>
          <SelectContent>
            {PERIOD_INTERVAL_OPTIONS.map((option) => (
              <SelectItem key={option.seconds} value={String(option.seconds)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-start-date">Start time</Label>
        <Input
          id="lifi-start-date"
          type="datetime-local"
          value={unixToDatetimeLocalValue(startDateSeconds)}
          disabled={disabled}
          onChange={(event) => {
            const parsed = Date.parse(event.target.value);
            if (Number.isFinite(parsed)) {
              onStartDateSecondsChange(Math.floor(parsed / 1000));
            }
          }}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="lifi-slippage">Slippage (bps)</Label>
        <Input
          id="lifi-slippage"
          inputMode="numeric"
          spellCheck={false}
          autoComplete="off"
          placeholder={String(DEFAULT_LIFI_SLIPPAGE_BPS)}
          value={slippageBps}
          disabled={disabled}
          aria-invalid={Boolean(slippageError)}
          onChange={(event) => onSlippageBpsChange(event.target.value)}
        />
        {slippageError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {slippageError}
          </p>
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            Max slippage in basis points (50 = 0.5%).
          </p>
        )}
      </div>
    </div>
  );
}
