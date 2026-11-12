"use client";

import {
  DEFAULT_AMOUNT_PER_PERIOD,
  DEFAULT_PERIOD_INTERVAL_SECONDS,
  PERIOD_INTERVAL_OPTIONS,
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

export interface INativePeriodTransferDelegationFieldsProps {
  disabled?: boolean;
  nativeSymbol: string;
  periodAmount: string;
  periodDuration: number;
  startDateSeconds: number;
  lifetimeSeconds: number;
  onPeriodAmountChange: (value: string) => void;
  onPeriodDurationChange: (value: number) => void;
  onStartDateSecondsChange: (value: number) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

export function NativePeriodTransferDelegationFields({
  disabled = false,
  nativeSymbol,
  periodAmount,
  periodDuration,
  startDateSeconds,
  lifetimeSeconds,
  onPeriodAmountChange,
  onPeriodDurationChange,
  onStartDateSecondsChange,
  onLifetimeSecondsChange,
}: INativePeriodTransferDelegationFieldsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="native-period-amount">
          Amount per period ({nativeSymbol})
        </Label>
        <Input
          id="native-period-amount"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_AMOUNT_PER_PERIOD}
          value={periodAmount}
          disabled={disabled}
          onChange={(event) => onPeriodAmountChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="native-period-duration">Period interval</Label>
        <Select
          value={String(periodDuration || DEFAULT_PERIOD_INTERVAL_SECONDS)}
          disabled={disabled}
          onValueChange={(value) =>
            onPeriodDurationChange(Number.parseInt(value, 10))
          }
        >
          <SelectTrigger id="native-period-duration" className="w-full">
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
        <Label htmlFor="native-period-start">Start time</Label>
        <Input
          id="native-period-start"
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
        idPrefix="native-period-transfer"
      />
    </div>
  );
}
