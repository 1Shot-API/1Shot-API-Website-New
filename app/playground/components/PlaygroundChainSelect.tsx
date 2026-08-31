"use client";

import { WalletIcon } from "lucide-react";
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
import { cn } from "../lib/utils";

export interface IPlaygroundChainSelectOption {
  value: string;
  label: string;
  logo?: string;
  icon?: "wallet";
}

export function ChainMark({
  label,
  logo,
  icon,
}: {
  label: string;
  logo?: string;
  icon?: "wallet";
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
      <span className="text-foreground truncate text-sm font-semibold">
        {label}
      </span>
    </span>
  );
}

function GroupedCatalogItems({ testnet }: { testnet: boolean }) {
  const chains = HOST_CHAINS.filter((chain) => chain.isTestnet === testnet);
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
  triggerClassName?: string;
  contentClassName?: string;
}

export const playgroundChainSelectTriggerClassName =
  "h-9 min-w-0 shrink-0 rounded-lg border-border bg-white px-2 shadow-sm hover:bg-white data-[size=default]:h-9";

export function PlaygroundChainSelect({
  id,
  ariaLabel,
  value,
  disabled,
  onValueChange,
  groupedCatalog = false,
  options = [],
  triggerClassName,
  contentClassName,
}: IPlaygroundChainSelectProps) {
  const flatOptions = groupedCatalog
    ? HOST_CHAINS.map((chain) => ({
        value: chain.value,
        label: chain.label,
        logo: chain.logo,
      }))
    : options;

  const knownValues = new Set(flatOptions.map((option) => option.value));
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
        <SelectValue placeholder="Select chain" />
      </SelectTrigger>
      <SelectContent
        position="popper"
        className={cn("z-[200]", contentClassName)}
      >
        {groupedCatalog ? (
          <>
            <GroupedCatalogItems testnet />
            <GroupedCatalogItems testnet={false} />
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
