import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { lazy, Suspense, useState, type ReactNode } from "react";
import { WalletIcon } from "lucide-react";
import { isAddress } from "viem";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";
import type { SignMode } from "../constants/signDemo";
import { EnableArcMainnet } from "../features";

const SwapsPanel = lazy(async () => {
  const mod = await import("./SwapsPanel");
  return { default: mod.SwapsPanel };
});

const X402PanelContent = lazy(async () => {
  const mod = await import("./X402PanelContent");
  return { default: mod.X402PanelContent };
});

export const HOST_CHAINS = [
  {
    value: "0x4cef52",
    label: "Arc Testnet",
    logo: "/images/logos/networks/Arc_network.png",
    usdc: "0x3600000000000000000000000000000000000000",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://testnet.arcscan.app",
  },
  {
    value: "0xaa36a7",
    label: "Sepolia",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    usdc: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://sepolia.etherscan.io",
  },
  {
    value: "0x14a34",
    label: "Base Sepolia",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    usdc: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://sepolia.basescan.org",
  },
  {
    value: "0x2105",
    label: "Base",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://basescan.org",
  },
  {
    value: "0x1",
    label: "Ethereum",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://etherscan.io",
  },
  {
    value: "0x1237",
    label: "Robinhood",
    logo: "/images/logos/networks/robinhood-logo.png",
    usdc: "0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168",
    tokenSymbol: "USDG",
    blockExplorerUrl: "https://robinhoodchain.blockscout.com",
  },
] as const;

export const DEFAULT_HOST_CHAIN_ID =
  HOST_CHAINS.find((chain) => chain.label === "Arc Testnet")?.value ??
  HOST_CHAINS[0].value;

/** Focus demo: Arc Testnet USDC. */
export const FOCUS_USDC_ARC = {
  chainId: "0x4cef52",
  assetAddress: "0x3600000000000000000000000000000000000000",
  label: "USDC (Arc)",
} as const;

/** Focus demo: Base mainnet USDT. */
export const FOCUS_USDT_BASE = {
  chainId: "0x2105",
  assetAddress: "0xfde4c96c8593536e31f229ea8f37b2ada2699bb2",
  label: "Tether (Base)",
} as const;

/**
 * Playground session / delegatee for `wallet_requestExecutionPermissions`.
 * Not a controlled key — only used to exercise the EIP-7715 grant UX.
 */
export const DEMO_EXECUTION_DELEGATEE =
  "0x1111111111111111111111111111111111111111" as const;

export type UsdcMode = "balance" | "send";
export type TestTaskTab = "signing" | "transfers" | "delegations" | "swaps" | "x402";
export type { SignMode } from "../constants/signDemo";

export function hostChainMeta(chainId: string) {
  return HOST_CHAINS.find((chain) => chain.value === chainId) ?? null;
}

export interface IWalletActionsProps {
  ready: boolean;
  busy: boolean;
  account: string | null;
  chainId: string;
  message: string;
  signMode: SignMode;
  typedDataJson: string;
  usdcMode: UsdcMode;
  usdcDestination: string;
  usdcAmount: string;
  status: string;
  statusIsError: boolean;
  signature: string | null;
  usdcOutput: string | null;
  txHash: string | null;
  txExplorerUrl: string | null;
  onConnect: () => void;
  onChainChange: (chainId: string) => void;
  onMessageChange: (message: string) => void;
  onSignModeChange: (mode: SignMode) => void;
  onTypedDataJsonChange: (json: string) => void;
  onUsdcModeChange: (mode: UsdcMode) => void;
  onUsdcDestinationChange: (address: string) => void;
  onUsdcAmountChange: (amount: string) => void;
  onSign: () => void;
  walletVisible: boolean;
  onToggleWallet: () => void;
  onUsdcAction: () => void;
  onFocusUsdcArc: () => void;
  onFocusUsdtBase: () => void;
  onUnfocusWallet: () => void;
  onAddUsdcArc: () => void;
  onAddUsdtBase: () => void;
  onOnramp: () => void;
  onBridge: () => void;
  /** In-memory grants from this session (`wallet_requestExecutionPermissions`). */
  sessionGrants: ReadonlyArray<{
    id: string;
    summary: string;
    json: string;
  }>;
  delegationsOutput: string | null;
  onRequestDelegation: () => void;
  onCancelDelegation: (id: string) => void;
  onGetSupportedPermissions: () => void;
  onGetGrantedPermissions: () => void;
  getEthereumProvider: () => EIP1193Provider | null;
}

function SectionLabel({
  htmlFor,
  children,
}: {
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <Label
      htmlFor={htmlFor}
      className="text-muted-foreground text-xs font-semibold tracking-wide uppercase"
    >
      {children}
    </Label>
  );
}

function ResponsePanel({
  status,
  statusIsError,
  outputText,
  txHash,
  txExplorerUrl,
}: {
  status: string;
  statusIsError: boolean;
  outputText: string | null;
  txHash?: string | null;
  txExplorerUrl?: string | null;
}) {
  return (
    <div className="bg-muted overflow-hidden rounded-lg p-3">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span
          className={`text-xs ${statusIsError ? "text-destructive" : "text-muted-foreground"}`}
          aria-live="polite"
        >
          Status: {status || "Idle"}
        </span>
        <span className="text-primary font-mono text-xs">JSON Response</span>
      </div>
      <pre className="text-muted-foreground mt-2 max-h-64 overflow-auto font-mono text-xs break-all whitespace-pre-wrap">
        {outputText ?? (
          <span className="text-muted-foreground italic">
            // Waiting for interaction...
          </span>
        )}
      </pre>
      {txHash && txExplorerUrl ? (
        <div className="border-border mt-2 border-t pt-2">
          <a
            href={txExplorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary text-xs underline underline-offset-2"
          >
            View on explorer
          </a>
        </div>
      ) : null}
    </div>
  );
}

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

export function WalletActions({
  ready,
  busy,
  account,
  chainId,
  message,
  signMode,
  typedDataJson,
  usdcMode,
  usdcDestination,
  usdcAmount,
  status,
  statusIsError,
  signature,
  usdcOutput,
  txHash,
  txExplorerUrl,
  onConnect,
  onChainChange,
  onMessageChange,
  onSignModeChange,
  onTypedDataJsonChange,
  onUsdcModeChange,
  onUsdcDestinationChange,
  onUsdcAmountChange,
  onSign,
  walletVisible,
  onToggleWallet,
  onUsdcAction,
  onFocusUsdcArc,
  onFocusUsdtBase,
  onUnfocusWallet,
  onAddUsdcArc,
  onAddUsdtBase,
  onOnramp,
  onBridge,
  sessionGrants,
  delegationsOutput,
  onRequestDelegation,
  onCancelDelegation,
  onGetSupportedPermissions,
  onGetGrantedPermissions,
  getEthereumProvider,
}: IWalletActionsProps) {
  const [taskTab, setTaskTab] = useState<TestTaskTab>("signing");
  const tokenSymbol = hostChainMeta(chainId)?.tokenSymbol ?? "USDC";
  const connectionLabel = account
    ? truncateAddress(account)
    : ready
      ? "Not connected"
      : "Connecting…";

  const isConnected = Boolean(account);

  const sendInputsValid = (() => {
    if (!isAddress(usdcDestination.trim())) return false;
    const amount = Number(usdcAmount.trim());
    return Number.isFinite(amount) && amount > 0;
  })();

  const usdcActionDisabled =
    !ready || busy || (usdcMode === "send" && !sendInputsValid);

  return (
    <section className="flex flex-col gap-5" aria-label="Wallet actions">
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <SectionLabel>Focus mode</SectionLabel>
          <p className="text-muted-foreground text-xs">
            Host-controlled shell: lock the wallet to one chain + asset, or
            restore general mode.
          </p>
          <div className="grid max-[360px]:grid-cols-1 grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={!ready || busy}
              onClick={onFocusUsdcArc}
            >
              USDC (Arc)
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={!ready || busy}
              onClick={onFocusUsdtBase}
            >
              Tether (Base)
            </Button>
            <Button
              type="button"
              variant="outline"
              className="col-span-2 w-full"
              disabled={!ready || busy}
              onClick={onUnfocusWallet}
            >
              Unfocus
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <SectionLabel>Add asset</SectionLabel>
          <p className="text-muted-foreground text-xs">
            Propose a tracked asset via <code>addAsset</code> (user must confirm
            in the wallet).
          </p>
          <div className="grid max-[360px]:grid-cols-1 grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={!ready || busy}
              onClick={onAddUsdcArc}
            >
              Arc USDC
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={!ready || busy}
              onClick={onAddUsdtBase}
            >
              Base USDT
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <SectionLabel>
            {EnableArcMainnet ? "Onramp / Bridge" : "Bridge"}
          </SectionLabel>
          <p className="text-muted-foreground text-xs">
            {EnableArcMainnet ? (
              <>
                Open Circle fiat onramp via <code>onramp</code>, or gasless CCTP
                USDC bridge via <code>bridge</code>.
              </>
            ) : (
              <>
                Open gasless CCTP USDC bridge via <code>bridge</code>.
              </>
            )}
          </p>
          <div className="grid max-[360px]:grid-cols-1 grid-cols-2 gap-2">
            {EnableArcMainnet ? (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={!ready || busy}
                onClick={onOnramp}
              >
                Onramp
              </Button>
            ) : null}
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={!ready || busy}
              onClick={onBridge}
            >
              Bridge
            </Button>
          </div>
        </div>
      </div>

      <Tabs
        value={taskTab}
        onValueChange={(value) => {
          if (
            value === "signing" ||
            value === "transfers" ||
            value === "delegations" ||
            value === "swaps" ||
            value === "x402"
          ) {
            setTaskTab(value);
          }
        }}
        className="gap-4"
      >
        <TabsList className="w-full">
          <TabsTrigger value="signing" className="flex-1 text-xs sm:text-sm">
            Signing
          </TabsTrigger>
          <TabsTrigger value="transfers" className="flex-1 text-xs sm:text-sm">
            Transfers
          </TabsTrigger>
          <TabsTrigger value="delegations" className="flex-1 text-xs sm:text-sm">
            Delegations
          </TabsTrigger>
          <TabsTrigger value="swaps" className="flex-1 text-xs sm:text-sm">
            Swaps
          </TabsTrigger>
          <TabsTrigger value="x402" className="flex-1 text-xs sm:text-sm">
            x402
          </TabsTrigger>
        </TabsList>

        <TabsContent value="signing" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Tabs
              value={signMode}
              onValueChange={(value) => {
                if (
                  value === "message" ||
                  value === "typedData" ||
                  value === "siwe"
                ) {
                  onSignModeChange(value);
                }
              }}
            >
              <TabsList className="w-full">
                <TabsTrigger value="message" className="flex-1">
                  Message
                </TabsTrigger>
                <TabsTrigger value="typedData" className="flex-1">
                  <span className="sm:hidden">EIP-712</span>
                  <span className="hidden sm:inline">Typed Data (EIP-712)</span>
                </TabsTrigger>
                <TabsTrigger value="siwe" className="flex-1">
                  SIWE
                </TabsTrigger>
              </TabsList>
            </Tabs>
            {signMode === "typedData" ? (
              <>
                <SectionLabel htmlFor="typed-data-input">
                  Typed Data JSON
                </SectionLabel>
                <Textarea
                  id="typed-data-input"
                  rows={3}
                  className="field-sizing-fixed resize-y overflow-auto font-mono text-xs"
                  spellCheck={false}
                  value={typedDataJson}
                  disabled={!ready}
                  onChange={(event) =>
                    onTypedDataJsonChange(event.target.value)
                  }
                />
              </>
            ) : (
              <>
                <SectionLabel htmlFor="message-input">
                  {signMode === "siwe" ? "SIWE message" : "Message to sign"}
                </SectionLabel>
                <Textarea
                  id="message-input"
                  rows={3}
                  value={message}
                  disabled={!ready}
                  onChange={(event) => onMessageChange(event.target.value)}
                />
              </>
            )}
          </div>

          <div className="w-full">
            <Button
              type="button"
              className="w-full border-[#239aaa] bg-[#239aaa] text-white hover:bg-[#1d7f8d] md:w-auto"
              disabled={!ready || busy}
              onClick={onSign}
            >
              Sign
            </Button>
          </div>

          <ResponsePanel
            status={status}
            statusIsError={statusIsError}
            outputText={signature}
          />
        </TabsContent>

        <TabsContent value="transfers" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <SectionLabel>Contract state interactions</SectionLabel>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Select
                value={usdcMode}
                disabled={!ready || busy}
                onValueChange={(value) => {
                  if (value === "balance" || value === "send") {
                    onUsdcModeChange(value);
                  }
                }}
              >
                <SelectTrigger
                  id="usdc-mode-select"
                  aria-label={`${tokenSymbol} action`}
                  className="w-full sm:min-w-48 sm:w-auto"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="balance">
                    Check {tokenSymbol} Balance
                  </SelectItem>
                  <SelectItem value="send">Send {tokenSymbol}</SelectItem>
                </SelectContent>
              </Select>
              <Button
                type="button"
                className="w-full bg-[#239aaa] text-white hover:bg-[#1d7f8d] sm:flex-1"
                disabled={usdcActionDisabled}
                onClick={onUsdcAction}
              >
                {usdcMode === "send"
                  ? `Send ${tokenSymbol}`
                  : "Execute Read Call"}
              </Button>
            </div>

            {usdcMode === "send" ? (
              <div className="mt-1.5 flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="usdc-destination-input">Destination</Label>
                  <Input
                    id="usdc-destination-input"
                    className="font-mono text-[0.85rem]"
                    spellCheck={false}
                    autoComplete="off"
                    placeholder="0x…"
                    value={usdcDestination}
                    disabled={!ready}
                    onChange={(event) =>
                      onUsdcDestinationChange(event.target.value)
                    }
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="usdc-amount-input">
                    Amount ({tokenSymbol})
                  </Label>
                  <Input
                    id="usdc-amount-input"
                    spellCheck={false}
                    autoComplete="off"
                    inputMode="decimal"
                    placeholder="1.0"
                    value={usdcAmount}
                    disabled={!ready}
                    onChange={(event) =>
                      onUsdcAmountChange(event.target.value)
                    }
                  />
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" asChild>
              <a
                href="https://faucet.circle.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Testnet USDC
              </a>
            </Button>
          </div>

          <ResponsePanel
            status={status}
            statusIsError={statusIsError}
            outputText={usdcOutput}
            txHash={txHash}
            txExplorerUrl={txExplorerUrl}
          />
        </TabsContent>

        <TabsContent value="delegations" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <SectionLabel>Delegations (EIP-7715)</SectionLabel>
            <p className="text-muted-foreground text-xs">
              Request a periodic USDC spending permission for the current chain
              (session key held in memory only). Relayer-enabled chains only.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={!ready || busy}
                onClick={onRequestDelegation}
              >
                Request permission
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={!ready || busy}
                onClick={onGetSupportedPermissions}
              >
                Get supported
              </Button>
              <Button
                type="button"
                variant="outline"
                className="col-span-2 w-full"
                disabled={!ready || busy}
                onClick={onGetGrantedPermissions}
              >
                Get granted
              </Button>
            </div>

            {sessionGrants.length > 0 ? (
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {sessionGrants.map((grant) => (
                  <li
                    key={grant.id}
                    className="border-border flex flex-col gap-2 rounded-md border p-2"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <p className="text-foreground m-0 text-xs font-medium">
                        {grant.summary}
                      </p>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="self-start sm:shrink-0"
                        disabled={!ready || busy}
                        onClick={() => onCancelDelegation(grant.id)}
                      >
                        Cancel
                      </Button>
                    </div>
                    <pre className="border-border bg-muted/40 m-0 max-h-40 overflow-auto rounded-md border p-2 font-mono text-[0.65rem] break-all whitespace-pre-wrap">
                      {grant.json}
                    </pre>
                  </li>
                ))}
              </ul>
            ) : null}

            {delegationsOutput ? (
              <pre className="border-border bg-muted/40 overflow-x-auto rounded-md border p-3 font-mono text-xs break-all whitespace-pre-wrap">
                {delegationsOutput}
              </pre>
            ) : null}
          </div>

          <ResponsePanel
            status={status}
            statusIsError={statusIsError}
            outputText={null}
          />
        </TabsContent>

        <TabsContent
          value="swaps"
          className="flex flex-col gap-4 [overflow-anchor:none]"
        >
          {taskTab === "swaps" ? (
            <Suspense
              fallback={
                <p className="text-muted-foreground text-sm">
                  Loading swaps…
                </p>
              }
            >
              <SwapsPanel
                ready={ready}
                account={account}
                chainId={chainId}
                getEthereumProvider={getEthereumProvider}
              />
            </Suspense>
          ) : null}
        </TabsContent>

        <TabsContent
          value="x402"
          className="flex flex-col gap-4 [overflow-anchor:none]"
        >
          {taskTab === "x402" ? (
            <Suspense
              fallback={
                <p className="text-muted-foreground text-sm">Loading x402…</p>
              }
            >
              <X402PanelContent
                ready={ready}
                account={account}
                chainId={chainId}
                getEthereumProvider={getEthereumProvider}
              />
            </Suspense>
          ) : null}
        </TabsContent>
      </Tabs>
    </section>
  );
}
