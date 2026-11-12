"use client";

import {
  DEFAULT_MAX_AMOUNT,
} from "../../constants/delegationDemo";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

import { ExpiryFields } from "./ExpiryFields";

export interface INativeTransferAmountDelegationFieldsProps {
  disabled?: boolean;
  nativeSymbol: string;
  maxAmount: string;
  lifetimeSeconds: number;
  onMaxAmountChange: (value: string) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function NativeTransferAmountDelegationFields({
  disabled = false,
  nativeSymbol,
  maxAmount,
  lifetimeSeconds,
  onMaxAmountChange,
  onLifetimeSecondsChange,
}: INativeTransferAmountDelegationFieldsProps) {
  const amountError =
    maxAmount.trim() &&
    (Number(maxAmount.trim()) <= 0 || !Number.isFinite(Number(maxAmount.trim())))
      ? "Enter an amount greater than zero."
      : null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="native-transfer-max">
          Max amount ({nativeSymbol})
        </Label>
        <Input
          id="native-transfer-max"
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
        ) : (
          <p className="text-muted-foreground m-0 text-xs">
            Native token amounts use 18 decimals on the wire.
          </p>
        )}
      </div>

      <ExpiryFields
        disabled={disabled}
        lifetimeSeconds={lifetimeSeconds}
        onLifetimeSecondsChange={onLifetimeSecondsChange}
        idPrefix="native-transfer-amount"
      />
    </div>
  );
}
