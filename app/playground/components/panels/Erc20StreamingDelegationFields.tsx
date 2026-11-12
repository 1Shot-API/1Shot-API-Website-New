"use client";

import {
  DEFAULT_AMOUNT_PER_SECOND,
  DEFAULT_INITIAL_AMOUNT,
  DEFAULT_MAX_AMOUNT,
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

import { ExpiryFields } from "./ExpiryFields";

export interface IErc20StreamingDelegationFieldsProps {
  disabled?: boolean;
  tokens: readonly IDelegationTokenOption[];
  tokenAddress: string;
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
  onTokenAddressChange: (value: string) => void;
  onInitialAmountChange: (value: string) => void;
  onMaxAmountChange: (value: string) => void;
  onAmountPerSecondChange: (value: string) => void;
  onStartDateSecondsChange: (value: number) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function Erc20StreamingDelegationFields({
  disabled = false,
  tokens,
  tokenAddress,
  initialAmount,
  maxAmount,
  amountPerSecond,
  startDateSeconds,
  lifetimeSeconds,
  onTokenAddressChange,
  onInitialAmountChange,
  onMaxAmountChange,
  onAmountPerSecondChange,
  onStartDateSecondsChange,
  onLifetimeSecondsChange,
}: IErc20StreamingDelegationFieldsProps) {
  const selectedToken =
    tokens.find(
      (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
    ) ?? tokens[0];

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
        <Label htmlFor="erc20-streaming-token">Token</Label>
        <Select
          value={tokenAddress || selectedToken?.address}
          disabled={disabled}
          onValueChange={onTokenAddressChange}
        >
          <SelectTrigger id="erc20-streaming-token" className="w-full">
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
        <Label htmlFor="erc20-streaming-initial">
          Initial amount
          {selectedToken ? ` (${selectedToken.symbol})` : ""}
        </Label>
        <Input
          id="erc20-streaming-initial"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_INITIAL_AMOUNT}
          value={initialAmount}
          disabled={disabled}
          onChange={(event) => onInitialAmountChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc20-streaming-max">
          Max amount
          {selectedToken ? ` (${selectedToken.symbol})` : ""}
        </Label>
        <Input
          id="erc20-streaming-max"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_MAX_AMOUNT}
          value={maxAmount}
          disabled={disabled}
          onChange={(event) => onMaxAmountChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc20-streaming-rate">
          Amount per second
          {selectedToken ? ` (${selectedToken.symbol})` : ""}
        </Label>
        <Input
          id="erc20-streaming-rate"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_AMOUNT_PER_SECOND}
          value={amountPerSecond}
          disabled={disabled}
          onChange={(event) => onAmountPerSecondChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc20-streaming-start">Start time</Label>
        <Input
          id="erc20-streaming-start"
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

      <ExpiryFields
        disabled={disabled}
        lifetimeSeconds={lifetimeSeconds}
        onLifetimeSecondsChange={onLifetimeSecondsChange}
        idPrefix="erc20-streaming"
      />
    </div>
  );
}
