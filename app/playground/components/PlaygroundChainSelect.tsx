"use client";

import { WalletIcon } from "lucide-react";

import { cn } from "../lib/utils";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { HOST_CHAINS } from "./WalletActions";

export interface IPlaygroundChainSelectOption {
  value: string;
  label: string;
  logo?: string;
  icon?: "wallet";
  networkType?: "mainnet" | "testnet";
  weight?: number;
  badge?: string;
}

function compareOptions(
  a: IPlaygroundChainSelectOption,
  b: IPlaygroundChainSelectOption,
): number {
  const weightDiff = (b.weight ?? 0) - (a.weight ?? 0);
  if (weightDiff !== 0) return weightDiff;
  return a.label.localeCompare(b.label);
}

export function ChainMark({
  label,
  logo,
  icon,
  badge,
}: {
  label: string;
  logo?: string;
  icon?: "wallet";
  badge?: string;
}) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-50">
        {logo ? (
          <img
            src={logo}
            alt=""
            width={24}
            height={24}
            className="size-6 object-cover"
          />
        ) : icon === "wallet" ? (
          <WalletIcon className="text-muted-foreground size-3.5" aria-hidden />
        ) : (
          <span className="bg-muted size-3 rounded-full" />
        )}
      </span>
      <span className="text-foreground flex min-w-0 items-center gap-1.5 truncate text-sm font-semibold">
        <span className="truncate">{label}</span>
        {badge ? (
          <span className="text-muted-foreground shrink-0 text-xs font-medium">
            {badge}
          </span>
        ) : null}
      </span>
    </span>
  );
}

function GroupedCatalogItems({ testnet }: { testnet: boolean }) {
  const chains = HOST_CHAINS.filter((chain) => chain.isTestnet === testnet)
    .slice()
    .sort((a, b) => {
      const weightDiff = b.weight - a.weight;
      if (weightDiff !== 0) return weightDiff;
      return a.label.localeCompare(b.label);
    });
  if (chains.length === 0) return null;
  return (
    <SelectGroup>
      <SelectLabel>{testnet ? "Testnet" : "Mainnet"}</SelectLabel>
      {chains.map((chain) => (
        <SelectItem
          key={chain.value}
          value={chain.value}
          textValue={chain.label}
        >
          <ChainMark label={chain.label} logo={chain.logo} />
        </SelectItem>
      ))}
    </SelectGroup>
  );
}

function GroupedOptionItems({
  options,
  testnet,
}: {
  options: readonly IPlaygroundChainSelectOption[];
  testnet: boolean;
}) {
  const networkType = testnet ? "testnet" : "mainnet";
  const chains = options
    .filter((option) => option.networkType === networkType)
    .slice()
    .sort(compareOptions);
  if (chains.length === 0) return null;
  return (
    <SelectGroup>
      <SelectLabel>{testnet ? "Testnet" : "Mainnet"}</SelectLabel>
      {chains.map((option) => (
        <SelectItem
          key={option.value}
          value={option.value}
          textValue={option.label}
        >
          <ChainMark
            label={option.label}
            logo={option.logo}
            icon={option.icon}
            badge={option.badge}
          />
        </SelectItem>
      ))}
    </SelectGroup>
  );
}

function UngroupedOptionItems({
  options,
}: {
  options: readonly IPlaygroundChainSelectOption[];
}) {
  const ungrouped = options.filter((option) => option.networkType === undefined);
  if (ungrouped.length === 0) return null;
  return (
    <>
      {ungrouped.map((option) => (
        <SelectItem
          key={option.value}
          value={option.value}
          textValue={option.label}
        >
          <ChainMark
            label={option.label}
            logo={option.logo}
            icon={option.icon}
            badge={option.badge}
          />
        </SelectItem>
      ))}
    </>
  );
}

export interface IPlaygroundChainSelectProps {
  id?: string;
  ariaLabel: string;
  value: string;
  disabled?: boolean;
  onValueChange: (value: string) => void;
  /** Full wallet catalog with testnet/mainnet groups (connection bar). */
  groupedCatalog?: boolean;
  /** Flat option list (bridge source/destination). */
  options?: readonly IPlaygroundChainSelectOption[];
  /** Group flat options by networkType (Mainnet / Testnet). */
  groupByNetworkType?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
}

export const playgroundChainSelectTriggerClassName =
  "h-9 min-w-0 shrink-0 rounded-lg border-border bg-white px-2 shadow-sm hover:bg-white data-[size=default]:h-9";

/** Fixed width for connection bar — fits longest catalog label (e.g. Bitcoin Testnet) + chain icon. */
export const playgroundConnectionBarChainSelectTriggerClassName =
  "w-44 max-w-44 min-w-44 *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:truncate";

export function PlaygroundChainSelect({
  id,
  ariaLabel,
  value,
  disabled,
  onValueChange,
  groupedCatalog = false,
  options = [],
  groupByNetworkType = false,
  triggerClassName,
  contentClassName,
}: IPlaygroundChainSelectProps) {
  const flatOptions: readonly IPlaygroundChainSelectOption[] = groupedCatalog
    ? HOST_CHAINS.map((chain) => ({
        value: chain.value,
        label: chain.label,
        logo: chain.logo,
        weight: chain.weight,
      }))
    : options;

  const knownValues = new Set(flatOptions.map((option) => option.value));
  const selectedOption = flatOptions.find(
    (option) =>
      option.value === value ||
      option.value.toLowerCase() === value.toLowerCase(),
  );
  const showFallback =
    Boolean(value) &&
    !knownValues.has(value) &&
    !flatOptions.some(
      (option) => option.value.toLowerCase() === value.toLowerCase(),
    );

  return (
    <Select
      value={value}
      disabled={disabled}
      onValueChange={(next) => {
        if (next) onValueChange(next);
      }}
    >
      <SelectTrigger
        id={id}
        aria-label={ariaLabel}
        className={cn(playgroundChainSelectTriggerClassName, triggerClassName)}
      >
        {selectedOption ? (
          <ChainMark
            label={selectedOption.label}
            logo={selectedOption.logo}
            icon={selectedOption.icon}
            badge={selectedOption.badge}
          />
        ) : (
          <SelectValue placeholder="Select chain" />
        )}
      </SelectTrigger>
      <SelectContent
        position="popper"
        side="bottom"
        align="start"
        avoidCollisions={false}
        className={cn("z-[200]", contentClassName)}
      >
        {groupedCatalog ? (
          <>
            <GroupedCatalogItems testnet={false} />
            <GroupedCatalogItems testnet />
          </>
        ) : groupByNetworkType ? (
          <>
            <UngroupedOptionItems options={options} />
            <GroupedOptionItems options={options} testnet={false} />
            <GroupedOptionItems options={options} testnet />
          </>
        ) : (
          flatOptions.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              textValue={option.label}
            >
              <ChainMark
                label={option.label}
                logo={option.logo}
                icon={option.icon}
              />
            </SelectItem>
          ))
        )}
        {showFallback ? (
          <SelectItem value={value} textValue={value}>
            <ChainMark label={value} />
          </SelectItem>
        ) : null}
      </SelectContent>
    </Select>
  );
}
