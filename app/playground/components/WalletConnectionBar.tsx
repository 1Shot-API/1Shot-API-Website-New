import { WalletIcon } from "lucide-react";

import { cn } from "../lib/utils";

import {
  PlaygroundChainSelect,
  playgroundConnectionBarChainSelectTriggerClassName,
} from "./PlaygroundChainSelect";
import { Button } from "./ui/button";

const CIRCLE_FAUCET = {
  href: "https://faucet.circle.com/",
  label: "Circle Faucet",
} as const;

const SOLANA_FAUCET = {
  href: "https://faucet.solana.com/",
  label: "Solana Faucet",
} as const;

const CIRCLE_FAUCET_CHAIN_IDS = new Set([
  "0x4cef52",
  "0x14a34",
  "0xaa36a7",
]);

function faucetsForChain(chainId: string) {
  const id = chainId.trim().toLowerCase();
  if (id === "solana:devnet") return [CIRCLE_FAUCET, SOLANA_FAUCET];
  if (CIRCLE_FAUCET_CHAIN_IDS.has(id)) return [CIRCLE_FAUCET];
  return [];
}

function truncateAddress(value: string) {
  if (value.length <= 13) return value;
  return `${value.slice(0, 6)}…${value.slice(-4)}`;
}

export interface IWalletConnectionBarProps {
  ready: boolean;
  busy: boolean;
  account: string | null;
  chainId: string;
  walletVisible: boolean;
  onConnect: () => void;
  onChainChange: (chainId: string) => void;
  onToggleWallet: () => void;
}

export function WalletConnectionBar({
  ready,
  busy,
  account,
  chainId,
  walletVisible,
  onConnect,
  onChainChange,
  onToggleWallet,
}: IWalletConnectionBarProps) {
  const connectionLabel = account
    ? truncateAddress(account)
    : ready
      ? "Not connected"
      : "Connecting…";

  const isConnected = Boolean(account);
  const faucets = faucetsForChain(chainId);

  return (
    <div className="border-border bg-muted/50 flex flex-col gap-3 rounded-lg border border-dashed p-3">
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
            <WalletIcon className="size-[1.15rem]" />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-muted-foreground text-xs font-medium whitespace-nowrap">
              Wallet Address
            </p>
            <p className="text-foreground truncate font-mono text-sm">
              {connectionLabel}
            </p>
          </div>
        </div>
        <div className="w-full sm:w-auto sm:shrink-0">
          <PlaygroundChainSelect
            id="chain-select"
            ariaLabel="Select chain"
            value={chainId}
            disabled={!ready || busy}
            groupedCatalog
            triggerClassName={cn(
              playgroundConnectionBarChainSelectTriggerClassName,
              "w-full min-w-0 max-w-none sm:w-44 sm:max-w-44 sm:min-w-44",
            )}
            onValueChange={onChainChange}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          className={
            isConnected
              ? "w-full cursor-default border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-600"
              : "w-full border-[#239aaa] bg-[#239aaa] text-white hover:bg-[#1d7f8d]"
          }
          disabled={!ready || busy || isConnected}
          onClick={onConnect}
          aria-pressed={isConnected}
        >
          {isConnected ? "Connected" : "Connect"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!ready}
          onClick={onToggleWallet}
        >
          {walletVisible ? "Hide Wallet" : "Show Wallet"}
        </Button>
      </div>
      {faucets.length > 0 ? (
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {faucets.map((faucet) => (
            <a
              key={faucet.href}
              href={faucet.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary w-fit text-sm underline underline-offset-2"
            >
              {faucet.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
