"use client";

import {
  DEFAULT_AMOUNT_PER_SECOND,
  DEFAULT_INITIAL_AMOUNT,
  DEFAULT_MAX_AMOUNT,
  unixToDatetimeLocalValue,
} from "../../constants/delegationDemo";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

import { ExpiryFields } from "./ExpiryFields";

export interface INativeStreamingDelegationFieldsProps {
  disabled?: boolean;
  nativeSymbol: string;
  initialAmount: string;
  maxAmount: string;
  amountPerSecond: string;
  startDateSeconds: number;
  lifetimeSeconds: number;
  onInitialAmountChange: (value: string) => void;
  onMaxAmountChange: (value: string) => void;
  onAmountPerSecondChange: (value: string) => void;
  onStartDateSecondsChange: (value: number) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function NativeStreamingDelegationFields({
  disabled = false,
  nativeSymbol,
  initialAmount,
  maxAmount,
  amountPerSecond,
  startDateSeconds,
  lifetimeSeconds,
  onInitialAmountChange,
  onMaxAmountChange,
  onAmountPerSecondChange,
  onStartDateSecondsChange,
  onLifetimeSecondsChange,
}: INativeStreamingDelegationFieldsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="native-streaming-initial">
          Initial amount ({nativeSymbol})
        </Label>
        <Input
          id="native-streaming-initial"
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
        <Label htmlFor="native-streaming-max">
          Max amount ({nativeSymbol})
        </Label>
        <Input
          id="native-streaming-max"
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
        <Label htmlFor="native-streaming-rate">
          Amount per second ({nativeSymbol})
        </Label>
        <Input
          id="native-streaming-rate"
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
        <Label htmlFor="native-streaming-start">Start time</Label>
        <Input
          id="native-streaming-start"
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
        idPrefix="native-streaming"
      />
    </div>
  );
}
