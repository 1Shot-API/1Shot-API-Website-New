"use client";

import {
  DEFAULT_AMOUNT_PER_PERIOD,
  DEFAULT_LIFETIME_SECONDS,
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

const SECONDS_PER_DAY = 86_400;

export interface IErc20PeriodicDelegationFieldsProps {
  disabled?: boolean;
  tokens: readonly IDelegationTokenOption[];
  tokenAddress: string;
  amountPerPeriod: string;
  periodIntervalSeconds: number;
  startDateSeconds: number;
  lifetimeSeconds: number;
  onTokenAddressChange: (value: string) => void;
  onAmountPerPeriodChange: (value: string) => void;
  onPeriodIntervalSecondsChange: (value: number) => void;
  onStartDateSecondsChange: (value: number) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function Erc20PeriodicDelegationFields({
  disabled = false,
  tokens,
  tokenAddress,
  amountPerPeriod,
  periodIntervalSeconds,
  startDateSeconds,
  lifetimeSeconds,
  onTokenAddressChange,
  onAmountPerPeriodChange,
  onPeriodIntervalSecondsChange,
  onStartDateSecondsChange,
  onLifetimeSecondsChange,
}: IErc20PeriodicDelegationFieldsProps) {
  const selectedToken =
    tokens.find(
      (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
    ) ?? tokens[0];
  const lifetimeDays = Math.max(1, Math.round(lifetimeSeconds / SECONDS_PER_DAY));
  const amountError =
    amountPerPeriod.trim() &&
    (Number(amountPerPeriod.trim()) <= 0 ||
      !Number.isFinite(Number(amountPerPeriod.trim())))
      ? "Enter an amount greater than zero."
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
        <Label htmlFor="delegation-token">Token</Label>
        <Select
          value={tokenAddress || selectedToken?.address}
          disabled={disabled}
          onValueChange={onTokenAddressChange}
        >
          <SelectTrigger id="delegation-token" className="w-full">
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
        <Label htmlFor="delegation-amount">
          Amount per period
          {selectedToken ? ` (${selectedToken.symbol})` : ""}
        </Label>
        <Input
          id="delegation-amount"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_AMOUNT_PER_PERIOD}
          value={amountPerPeriod}
          disabled={disabled}
          aria-invalid={Boolean(amountError)}
          onChange={(event) => onAmountPerPeriodChange(event.target.value)}
        />
        {amountError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {amountError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="delegation-interval">Period interval</Label>
        <Select
          value={String(periodIntervalSeconds || DEFAULT_PERIOD_INTERVAL_SECONDS)}
          disabled={disabled}
          onValueChange={(value) =>
            onPeriodIntervalSecondsChange(Number.parseInt(value, 10))
          }
        >
          <SelectTrigger id="delegation-interval" className="w-full">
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
        <Label htmlFor="delegation-start">Start time</Label>
        <Input
          id="delegation-start"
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
        <Label htmlFor="delegation-lifetime">Duration (days)</Label>
        <Input
          id="delegation-lifetime"
          inputMode="numeric"
          min={1}
          spellCheck={false}
          autoComplete="off"
          value={String(lifetimeDays)}
          disabled={disabled}
          onChange={(event) => {
            const days = Number.parseInt(event.target.value, 10);
            if (Number.isFinite(days) && days > 0) {
              onLifetimeSecondsChange(days * SECONDS_PER_DAY);
            }
          }}
        />
        <p className="text-muted-foreground m-0 text-xs">
          Total permission lifetime (expiry rule). Default is{" "}
          {DEFAULT_LIFETIME_SECONDS / SECONDS_PER_DAY} days.
        </p>
      </div>
    </div>
  );
}
