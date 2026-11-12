"use client";

import { isAddress, isHex } from "viem";

import {
  DEFAULT_FUNCTION_CALL_MAX_VALUE,
  isBytes32Hex,
  isSelectorHex,
  type IAllowedCalldataEntry,
  type IFunctionCallCalldataMode,
} from "../../constants/delegationDemo";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

import { ExpiryFields } from "./ExpiryFields";

export interface IFunctionCallDelegationFieldsProps {
  disabled?: boolean;
  nativeSymbol: string;
  targets: string[];
  selectors: string[];
  maxValue: string;
  calldataMode: IFunctionCallCalldataMode;
  allowedCalldata: IAllowedCalldataEntry[];
  exactCalldata: string;
  lifetimeSeconds: number;
  onTargetsChange: (value: string[]) => void;
  onSelectorsChange: (value: string[]) => void;
  onMaxValueChange: (value: string) => void;
  onCalldataModeChange: (value: IFunctionCallCalldataMode) => void;
  onAllowedCalldataChange: (value: IAllowedCalldataEntry[]) => void;
  onExactCalldataChange: (value: string) => void;
  onLifetimeSecondsChange: (value: number) => void;
}

function updateAtIndex<T>(list: T[], index: number, value: T): T[] {
  return list.map((entry, i) => (i === index ? value : entry));
}

export function FunctionCallDelegationFields({
  disabled = false,
  nativeSymbol,
  targets,
  selectors,
  maxValue,
  calldataMode,
  allowedCalldata,
  exactCalldata,
  lifetimeSeconds,
  onTargetsChange,
  onSelectorsChange,
  onMaxValueChange,
  onCalldataModeChange,
  onAllowedCalldataChange,
  onExactCalldataChange,
  onLifetimeSecondsChange,
}: IFunctionCallDelegationFieldsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <Label>Target contracts</Label>
        {targets.map((target, index) => (
          <div key={`target-${index}`} className="flex gap-2">
            <Input
              className="font-mono text-[0.85rem] flex-1"
              spellCheck={false}
              autoComplete="off"
              placeholder="0x…"
              value={target}
              disabled={disabled}
              aria-invalid={
                Boolean(target.trim()) && !isAddress(target.trim())
              }
              onChange={(event) =>
                onTargetsChange(updateAtIndex(targets, index, event.target.value))
              }
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={disabled || targets.length <= 1}
              onClick={() =>
                onTargetsChange(targets.filter((_, i) => i !== index))
              }
            >
              Remove
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          disabled={disabled}
          onClick={() => onTargetsChange([...targets, ""])}
        >
          Add target
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <Label>Function selectors</Label>
        {selectors.map((selector, index) => (
          <div key={`selector-${index}`} className="flex gap-2">
            <Input
              className="font-mono text-[0.85rem] flex-1"
              spellCheck={false}
              autoComplete="off"
              placeholder="0xa9059cbb"
              value={selector}
              disabled={disabled}
              aria-invalid={
                Boolean(selector.trim()) && !isSelectorHex(selector)
              }
              onChange={(event) =>
                onSelectorsChange(
                  updateAtIndex(selectors, index, event.target.value),
                )
              }
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={disabled || selectors.length <= 1}
              onClick={() =>
                onSelectorsChange(selectors.filter((_, i) => i !== index))
              }
            >
              Remove
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          disabled={disabled}
          onClick={() => onSelectorsChange([...selectors, ""])}
        >
          Add selector
        </Button>
        <p className="text-muted-foreground m-0 text-xs">
          4-byte function selector, e.g. 0xa9059cbb (ERC-20 transfer).
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="function-call-max-value">
          Max native value ({nativeSymbol})
        </Label>
        <Input
          id="function-call-max-value"
          inputMode="decimal"
          spellCheck={false}
          autoComplete="off"
          placeholder={DEFAULT_FUNCTION_CALL_MAX_VALUE}
          value={maxValue}
          disabled={disabled}
          onChange={(event) => onMaxValueChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>Calldata constraint (optional)</Label>
        <RadioGroup
          value={calldataMode}
          disabled={disabled}
          onValueChange={(value) =>
            onCalldataModeChange(value as IFunctionCallCalldataMode)
          }
          className="flex flex-wrap gap-4"
        >
          {(
            [
              ["none", "None"],
              ["allowed", "Allowed calldata"],
              ["exact", "Exact calldata"],
            ] as const
          ).map(([mode, label]) => (
            <label
              key={mode}
              htmlFor={`function-call-calldata-${mode}`}
              className="text-foreground flex cursor-pointer items-center gap-2 text-sm"
            >
              <RadioGroupItem
                value={mode}
                id={`function-call-calldata-${mode}`}
              />
              {label}
            </label>
          ))}
        </RadioGroup>

        {calldataMode === "allowed" ? (
          <div className="flex flex-col gap-2">
            {allowedCalldata.map((entry, index) => (
              <div
                key={`allowed-calldata-${index}`}
                className="border-border flex flex-col gap-2 rounded-md border p-2"
              >
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={`allowed-start-${index}`}>Start index</Label>
                  <Input
                    id={`allowed-start-${index}`}
                    inputMode="numeric"
                    value={String(entry.startIndex)}
                    disabled={disabled}
                    onChange={(event) => {
                      const startIndex = Number.parseInt(
                        event.target.value,
                        10,
                      );
                      if (Number.isFinite(startIndex) && startIndex >= 0) {
                        onAllowedCalldataChange(
                          updateAtIndex(allowedCalldata, index, {
                            ...entry,
                            startIndex,
                          }),
                        );
                      }
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={`allowed-value-${index}`}>Value (bytes32)</Label>
                  <Input
                    id={`allowed-value-${index}`}
                    className="font-mono text-[0.85rem]"
                    spellCheck={false}
                    autoComplete="off"
                    placeholder="0x…"
                    value={entry.value}
                    disabled={disabled}
                    aria-invalid={
                      Boolean(entry.value.trim()) &&
                      !isBytes32Hex(entry.value.trim())
                    }
                    onChange={(event) =>
                      onAllowedCalldataChange(
                        updateAtIndex(allowedCalldata, index, {
                          ...entry,
                          value: event.target.value,
                        }),
                      )
                    }
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  disabled={disabled || allowedCalldata.length <= 1}
                  onClick={() =>
                    onAllowedCalldataChange(
                      allowedCalldata.filter((_, i) => i !== index),
                    )
                  }
                >
                  Remove entry
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-fit"
              disabled={disabled}
              onClick={() =>
                onAllowedCalldataChange([
                  ...allowedCalldata,
                  { startIndex: 4, value: "" },
                ])
              }
            >
              Add allowed calldata entry
            </Button>
          </div>
        ) : null}

        {calldataMode === "exact" ? (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="function-call-exact-calldata">Exact calldata</Label>
            <Input
              id="function-call-exact-calldata"
              className="font-mono text-[0.85rem]"
              spellCheck={false}
              autoComplete="off"
              placeholder="0x…"
              value={exactCalldata}
              disabled={disabled}
              aria-invalid={
                Boolean(exactCalldata.trim()) &&
                (!exactCalldata.trim().startsWith("0x") ||
                  !isHex(exactCalldata.trim()))
              }
              onChange={(event) => onExactCalldataChange(event.target.value)}
            />
          </div>
        ) : null}
      </div>

      <ExpiryFields
        disabled={disabled}
        lifetimeSeconds={lifetimeSeconds}
        onLifetimeSecondsChange={onLifetimeSecondsChange}
        idPrefix="function-call"
      />
    </div>
  );
}
