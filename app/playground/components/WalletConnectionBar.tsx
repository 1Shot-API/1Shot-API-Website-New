import { WalletIcon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { HOST_CHAINS } from "./WalletActions";

function truncateAddress(value: string) {
  if (value.length <= 13) return value;
  return `${value.slice(0, 6)}…${value.slice(-4)}`;
}

function ChainMark({
  label,
  logo,
}: {
  label: string;
  logo?: string;
}) {
  return (
    <span className="flex items-center gap-2">
      <span className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-50">
        {logo ? (
          <img
            src={logo}
            alt=""
            width={24}
            height={24}
            className="size-6 object-cover"
          />
        ) : (
          <span className="bg-muted size-3 rounded-full" />
        )}
      </span>
      <span className="text-foreground text-sm font-semibold">{label}</span>
    </span>
  );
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

  return (
    <div className="border-border bg-muted/50 flex flex-col gap-3 rounded-lg border border-dashed p-3">
      <div className="flex min-w-0 items-center gap-3">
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
        <Select
          value={chainId}
          disabled={!ready || busy}
          onValueChange={(value) => {
            if (value) onChainChange(value);
          }}
        >
          <SelectTrigger
            id="chain-select"
            aria-label="Select chain"
            className="h-9 shrink-0 rounded-lg border-border bg-white px-2 shadow-sm hover:bg-white data-[size=default]:h-9"
          >
            <SelectValue placeholder="Select chain" />
          </SelectTrigger>
          <SelectContent position="popper" className="z-[200]">
            {HOST_CHAINS.map((chain) => (
              <SelectItem
                key={chain.value}
                value={chain.value}
                textValue={chain.label}
              >
                <ChainMark label={chain.label} logo={chain.logo} />
              </SelectItem>
            ))}
            {!HOST_CHAINS.some((chain) => chain.value === chainId) &&
            chainId ? (
              <SelectItem value={chainId} textValue={chainId}>
                <ChainMark label={chainId} />
              </SelectItem>
            ) : null}
          </SelectContent>
        </Select>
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
    </div>
  );
}
