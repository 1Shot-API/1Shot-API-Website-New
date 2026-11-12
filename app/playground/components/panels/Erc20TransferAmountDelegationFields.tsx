"use client";

import {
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

export interface IErc20TransferAmountDelegationFieldsProps {
  disabled?: boolean;
  tokens: readonly IDelegationTokenOption[];
  tokenAddress: string;
  maxAmount: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
  onTokenAddressChange: (value: string) => void;
  onMaxAmountChange: (value: string) => void;
  onStartDateSecondsChange: (value: number) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function Erc20TransferAmountDelegationFields({
  disabled = false,
  tokens,
  tokenAddress,
  maxAmount,
  startDateSeconds,
  lifetimeSeconds,
  onTokenAddressChange,
  onMaxAmountChange,
  onStartDateSecondsChange,
  onLifetimeSecondsChange,
}: IErc20TransferAmountDelegationFieldsProps) {
  const selectedToken =
    tokens.find(
      (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
    ) ?? tokens[0];
  const amountError =
    maxAmount.trim() &&
    (Number(maxAmount.trim()) <= 0 || !Number.isFinite(Number(maxAmount.trim())))
      ? "Enter an amount greater than zero."
      : null;

  if (tokens.length === 0) {
    return (
      <p className="text-muted-foreground m-0 text-xs">
        No delegation tokens configured for this chain.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc20-transfer-amount-token">Token</Label>
        <Select
          value={tokenAddress || selectedToken?.address}
          disabled={disabled}
          onValueChange={onTokenAddressChange}
        >
          <SelectTrigger id="erc20-transfer-amount-token" className="w-full">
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
        <Label htmlFor="erc20-transfer-amount-max">
          Max amount
          {selectedToken ? ` (${selectedToken.symbol})` : ""}
        </Label>
        <Input
          id="erc20-transfer-amount-max"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_MAX_AMOUNT}
          value={maxAmount}
          disabled={disabled}
          aria-invalid={Boolean(amountError)}
          onChange={(event) => onMaxAmountChange(event.target.value)}
        />
        {amountError ? (
          <p className="text-destructive m-0 text-xs" role="alert">
            {amountError}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="erc20-transfer-amount-start">Start time</Label>
        <Input
          id="erc20-transfer-amount-start"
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
        idPrefix="erc20-transfer-amount"
      />
    </div>
  );
}
