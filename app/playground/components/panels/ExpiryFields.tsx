"use client";

import {
  DEFAULT_LIFETIME_SECONDS,
} from "../../constants/delegationDemo";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const SECONDS_PER_DAY = 86_400;

export interface IExpiryFieldsProps {
  disabled?: boolean;
  lifetimeSeconds: number;
  onLifetimeSecondsChange: (value: number) => void;
  idPrefix?: string;
}

export function ExpiryFields({
  disabled = false,
  lifetimeSeconds,
  onLifetimeSecondsChange,
  idPrefix = "delegation",
}: IExpiryFieldsProps) {
  const lifetimeDays = Math.max(
    1,
    Math.round(lifetimeSeconds / SECONDS_PER_DAY),
  );

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={`${idPrefix}-lifetime`}>Duration (days)</Label>
      <Input
        id={`${idPrefix}-lifetime`}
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
        Total permission lifetime (timestamp caveat — valid before end). Default is{" "}
        {DEFAULT_LIFETIME_SECONDS / SECONDS_PER_DAY} days.
      </p>
    </div>
  );
}
