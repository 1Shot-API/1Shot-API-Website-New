"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { lazy, Suspense } from "react";
import type { SignMode } from "../constants/signDemo";
import { WalletConnectionBar } from "./WalletConnectionBar";
import { AddAssetPanel } from "./panels/AddAssetPanel";
import { DelegationsPanel } from "./panels/DelegationsPanel";
import { FocusModePanel } from "./panels/FocusModePanel";
import { OnrampBridgePanel } from "./panels/OnrampBridgePanel";
import { SigningPanel } from "./panels/SigningPanel";
import { TransfersPanel } from "./panels/TransfersPanel";
import { ActionSectionHeading } from "./playgroundUi";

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
    isTestnet: true,
  },
  {
    value: "0xaa36a7",
    label: "Sepolia",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    usdc: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://sepolia.etherscan.io",
    isTestnet: true,
  },
  {
    value: "0x14a34",
    label: "Base Sepolia",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    usdc: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://sepolia.basescan.org",
    isTestnet: true,
  },
  {
    value: "0x2105",
    label: "Base",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://basescan.org",
    isTestnet: false,
  },
  {
    value: "0x1",
    label: "Ethereum",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    tokenSymbol: "USDC",
    blockExplorerUrl: "https://etherscan.io",
    isTestnet: false,
  },
  {
    value: "0x1237",
    label: "Robinhood",
    logo: "/images/logos/networks/robinhood-logo.png",
    usdc: "0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168",
    tokenSymbol: "USDG",
    blockExplorerUrl: "https://robinhoodchain.blockscout.com",
    isTestnet: false,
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

/** Add-asset demo: Robinhood USDG. */
export const ADD_ASSET_USDG_ROBINHOOD = {
  chainId: "0x1237",
  assetAddress: "0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168",
  label: "USDG (Robinhood)",
} as const;

/** Add-asset demo: Ethereum mainnet mUSD. */
export const ADD_ASSET_MUSD_ETHEREUM = {
  chainId: "0x1",
  assetAddress: "0xacA92E438df0B2401fF60dA7E4337B687a2435DA",
  label: "mUSD (Ethereum)",
} as const;

/** Add-asset demo: Ethereum mainnet USDC. */
export const ADD_ASSET_USDC_ETHEREUM = {
  chainId: "0x1",
  assetAddress: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
  label: "USDC (Ethereum)",
} as const;

/** Add-asset demo: Ethereum mainnet USDT. */
export const ADD_ASSET_USDT_ETHEREUM = {
  chainId: "0x1",
  assetAddress: "0xdac17f958d2ee523a2206206994597c13d831ec7",
  label: "USDT (Ethereum)",
} as const;

/**
 * Playground session / delegatee for `wallet_requestExecutionPermissions`.
 * Not a controlled key — only used to exercise the EIP-7715 grant UX.
 */
export const DEMO_EXECUTION_DELEGATEE =
  "0x1111111111111111111111111111111111111111" as const;

export type UsdcMode = "balance" | "send";
export type TestTaskTab =
  | "signing"
  | "transfers"
  | "delegations"
  | "swaps"
  | "x402";
export type TestActionSection =
  | "focus"
  | "addAsset"
  | "onrampBridge"
  | TestTaskTab;
export type { SignMode } from "../constants/signDemo";

export function hostChainMeta(chainId: string) {
  return HOST_CHAINS.find((chain) => chain.value === chainId) ?? null;
}

export interface IWalletActionsProps {
  activeSection: TestActionSection;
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
  onFocusUsdcEthereum: () => void;
  onFocusUsdtEthereum: () => void;
  onFocusUsdgRobinhood: () => void;
  onFocusMusdEthereum: () => void;
  onUnfocusWallet: () => void;
  onAddUsdcArc: () => void;
  onAddUsdtBase: () => void;
  onAddUsdgRobinhood: () => void;
  onAddMusdEthereum: () => void;
  onAddUsdcEthereum: () => void;
  onAddUsdtEthereum: () => void;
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

export function WalletActions({
  activeSection,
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
  onFocusUsdcEthereum,
  onFocusUsdtEthereum,
  onFocusUsdgRobinhood,
  onFocusMusdEthereum,
  onUnfocusWallet,
  onAddUsdcArc,
  onAddUsdtBase,
  onAddUsdgRobinhood,
  onAddMusdEthereum,
  onAddUsdcEthereum,
  onAddUsdtEthereum,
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
  return (
    <section className="flex flex-col gap-5" aria-label="Wallet actions">
      <WalletConnectionBar
        ready={ready}
        busy={busy}
        account={account}
        chainId={chainId}
        walletVisible={walletVisible}
        onConnect={onConnect}
        onChainChange={onChainChange}
        onToggleWallet={onToggleWallet}
      />

      {activeSection === "focus" ? (
        <FocusModePanel
          ready={ready}
          busy={busy}
          onFocusUsdcArc={onFocusUsdcArc}
          onFocusUsdtBase={onFocusUsdtBase}
          onFocusUsdcEthereum={onFocusUsdcEthereum}
          onFocusUsdtEthereum={onFocusUsdtEthereum}
          onFocusUsdgRobinhood={onFocusUsdgRobinhood}
          onFocusMusdEthereum={onFocusMusdEthereum}
          onUnfocusWallet={onUnfocusWallet}
        />
      ) : null}

      {activeSection === "addAsset" ? (
        <AddAssetPanel
          ready={ready}
          busy={busy}
          onAddUsdcArc={onAddUsdcArc}
          onAddUsdtBase={onAddUsdtBase}
          onAddUsdgRobinhood={onAddUsdgRobinhood}
          onAddMusdEthereum={onAddMusdEthereum}
          onAddUsdcEthereum={onAddUsdcEthereum}
          onAddUsdtEthereum={onAddUsdtEthereum}
        />
      ) : null}

      {activeSection === "onrampBridge" ? (
        <OnrampBridgePanel
          ready={ready}
          busy={busy}
          onOnramp={onOnramp}
          onBridge={onBridge}
        />
      ) : null}

      {activeSection === "signing" ? (
        <SigningPanel
          ready={ready}
          busy={busy}
          message={message}
          signMode={signMode}
          typedDataJson={typedDataJson}
          status={status}
          statusIsError={statusIsError}
          signature={signature}
          onMessageChange={onMessageChange}
          onSignModeChange={onSignModeChange}
          onTypedDataJsonChange={onTypedDataJsonChange}
          onSign={onSign}
        />
      ) : null}

      {activeSection === "transfers" ? (
        <TransfersPanel
          ready={ready}
          busy={busy}
          chainId={chainId}
          usdcMode={usdcMode}
          usdcDestination={usdcDestination}
          usdcAmount={usdcAmount}
          status={status}
          statusIsError={statusIsError}
          usdcOutput={usdcOutput}
          txHash={txHash}
          txExplorerUrl={txExplorerUrl}
          onUsdcModeChange={onUsdcModeChange}
          onUsdcDestinationChange={onUsdcDestinationChange}
          onUsdcAmountChange={onUsdcAmountChange}
          onUsdcAction={onUsdcAction}
        />
      ) : null}

      {activeSection === "delegations" ? (
        <DelegationsPanel
          ready={ready}
          busy={busy}
          status={status}
          statusIsError={statusIsError}
          sessionGrants={sessionGrants}
          delegationsOutput={delegationsOutput}
          onRequestDelegation={onRequestDelegation}
          onCancelDelegation={onCancelDelegation}
          onGetSupportedPermissions={onGetSupportedPermissions}
          onGetGrantedPermissions={onGetGrantedPermissions}
        />
      ) : null}

      {activeSection === "swaps" ? (
        <div className="flex flex-col gap-4 [overflow-anchor:none]">
          <ActionSectionHeading
            title="Swaps"
            description="Cross-chain swaps powered by LI.FI using the embedded wallet provider."
          />
          <Suspense
            fallback={
              <p className="text-muted-foreground text-sm">Loading swaps…</p>
            }
          >
            <SwapsPanel
              ready={ready}
              account={account}
              chainId={chainId}
              getEthereumProvider={getEthereumProvider}
            />
          </Suspense>
        </div>
      ) : null}

      {activeSection === "x402" ? (
        <div className="flex flex-col gap-4 [overflow-anchor:none]">
          <ActionSectionHeading
            title="x402"
            description="Fetch paid resources and sign x402 payments with the connected wallet."
          />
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
        </div>
      ) : null}
    </section>
  );
}
