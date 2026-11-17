"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { lazy, Suspense, useState, type ReactNode } from "react";

import type { CapabilityToken } from "../../docs/components/relayerBundleUtils";
import { ARC_AAVE_MARKET } from "../constants/aaveYield";
import type { SignMode } from "../constants/signDemo";
import { testActionSectionDescription } from "../constants/testActionSections";

import { ActionCodeSnippet } from "./ActionCodeSnippet";
import { AddAssetPanel } from "./panels/AddAssetPanel";
import { DelegationsPanel ,type  IPlaygroundDelegationRequest } from "./panels/DelegationsPanel";
import { FocusModePanel } from "./panels/FocusModePanel";
import { OnrampBridgePanel } from "./panels/OnrampBridgePanel";
import { OnrampPanel } from "./panels/OnrampPanel";
import { SigningPanel } from "./panels/SigningPanel";
import {
  TransfersPanel,
  type ITransferDraft,
} from "./panels/TransfersPanel";
import { ActionSectionHeading } from "./playgroundUi";
import { WalletConnectionBar } from "./WalletConnectionBar";

const SwapsPanel = lazy(async () => {
  const mod = await import("./SwapsPanel");
  return { default: mod.SwapsPanel };
});

const YieldPanel = lazy(async () => {
  const mod = await import("./YieldPanel");
  return { default: mod.YieldPanel };
});

const X402PanelContent = lazy(async () => {
  const mod = await import("./X402PanelContent");
  return { default: mod.X402PanelContent };
});

export {
  DEFAULT_HOST_CHAIN_ID,
  FOCUS_USDC_ARC,
  HOST_CHAINS,
  hostChainMeta,
} from "../constants/walletCatalog";

/** Focus demo: Base mainnet USDT. */
export const FOCUS_USDT_BASE = {
  chainId: "0x2105",
  assetAddress: "0xfde4c96c8593536e31f229ea8f37b2ada2699bb2",
  label: "Tether (Base)",
} as const;

/** Default HTTPS icon for addAsset playground demos (Circle USDC). */
export const DEMO_ADD_ASSET_ICON_URL =
  "https://raw.githubusercontent.com/1Shot-API/embedded-wallet/refs/heads/develop/src/assets/images/tokens/CircleUSDC.svg";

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

export type TestTaskTab =
  | "signing"
  | "transfers"
  | "delegations"
  | "swaps"
  | "yield"
  | "x402";
export type TestActionSection =
  | "focus"
  | "addAsset"
  | "onrampBridge"
  | "onramp"
  | TestTaskTab;
export type { SignMode } from "../constants/signDemo";

function PlaygroundPanelAnchor({
  section,
  children,
}: {
  section: TestActionSection;
  children: ReactNode;
}) {
  return (
    <div id={`playground-${section}`} data-playground-panel={section}>
      {children}
    </div>
  );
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
  transferRows: readonly ITransferDraft[];
  transferTokens: CapabilityToken[];
  transferTokenAddress: string;
  transferTokensLoading: boolean;
  transferTokensError: string | null;
  transferBalance: string | null;
  transferBalanceLoading: boolean;
  transferBalanceError: string | null;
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
  onTransferRowsChange: (
    next:
      | ITransferDraft[]
      | ((rows: ITransferDraft[]) => ITransferDraft[]),
  ) => void;
  onTransferTokenChange: (address: string) => void;
  onSendTransfer: () => void;
  onSign: () => void;
  onSolanaSignAndSend: () => void;
  onSolanaSignTransaction: () => void;
  walletVisible: boolean;
  onToggleWallet: () => void;
  onFocusUsdcArc: () => void;
  onFocusUsdtBase: () => void;
  onFocusUsdcEthereum: () => void;
  onFocusUsdtEthereum: () => void;
  onFocusUsdgRobinhood: () => void;
  onFocusMusdEthereum: () => void;
  onUnfocusWallet: () => void;
  onAddAsset: (params: {
    chainId: string;
    assetAddress: string;
    iconUrl?: string;
  }) => void;
  onOnramp: () => void;
  onBridge: () => void;
  bridgeSourceChainId: string;
  bridgeDestinationChainId: string;
  bridgeAmount: string;
  bridgeSpeed: "" | "fast" | "slow";
  onBridgeSourceChange: (value: string) => void;
  onBridgeDestinationChange: (value: string) => void;
  onBridgeAmountChange: (value: string) => void;
  onBridgeSpeedChange: (value: "" | "fast" | "slow") => void;
  /** In-memory grants from this session (`wallet_requestExecutionPermissions`). */
  sessionGrants: ReadonlyArray<{
    id: string;
    summary: string;
    json: string;
  }>;
  delegationsOutput: string | null;
  delegationDelegateAddress: string;
  delegationDelegateLoading: boolean;
  delegationDelegateError: string | null;
  onDelegationDelegateChange: (address: string) => void;
  onRequestDelegation: (
    request:
      | IPlaygroundDelegationRequest
      | readonly IPlaygroundDelegationRequest[],
  ) => void;
  onCancelDelegation: (id: string) => void;
  onGetGrantedPermissions: () => void;
  getEthereumProvider: () => EIP1193Provider | null;
  /** Before a swap into a non-USDC, non-native token, ask the wallet to track it. */
  onSwapDestinationReceived?: (asset: {
    chainId: string;
    assetAddress: string;
    iconUrl?: string;
  }) => Promise<boolean>;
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
  transferRows,
  transferTokens,
  transferTokenAddress,
  transferTokensLoading,
  transferTokensError,
  transferBalance,
  transferBalanceLoading,
  transferBalanceError,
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
  onTransferRowsChange,
  onTransferTokenChange,
  onSendTransfer,
  onSign,
  onSolanaSignAndSend,
  onSolanaSignTransaction,
  walletVisible,
  onToggleWallet,
  onFocusUsdcArc,
  onFocusUsdtBase,
  onFocusUsdcEthereum,
  onFocusUsdtEthereum,
  onFocusUsdgRobinhood,
  onFocusMusdEthereum,
  onUnfocusWallet,
  onAddAsset,
  onOnramp,
  onBridge,
  bridgeSourceChainId,
  bridgeDestinationChainId,
  bridgeAmount,
  bridgeSpeed,
  onBridgeSourceChange,
  onBridgeDestinationChange,
  onBridgeAmountChange,
  onBridgeSpeedChange,
  sessionGrants,
  delegationsOutput,
  delegationDelegateAddress,
  delegationDelegateLoading,
  delegationDelegateError,
  onDelegationDelegateChange,
  onRequestDelegation,
  onCancelDelegation,
  onGetGrantedPermissions,
  getEthereumProvider,
  onSwapDestinationReceived,
}: IWalletActionsProps) {
  const [yieldMode, setYieldMode] = useState<"deposit" | "withdraw">("deposit");
  const [yieldChainId, setYieldChainId] = useState(ARC_AAVE_MARKET.chainId);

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

      <ActionCodeSnippet
        activeSection={activeSection}
        signMode={signMode}
        yieldMode={yieldMode}
        yieldChainId={yieldChainId}
      />

      {activeSection === "focus" ? (
        <PlaygroundPanelAnchor section="focus">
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
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "addAsset" ? (
        <PlaygroundPanelAnchor section="addAsset">
          <AddAssetPanel
            ready={ready}
            busy={busy}
            chainId={chainId}
            onAddAsset={onAddAsset}
          />
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "onrampBridge" ? (
        <PlaygroundPanelAnchor section="onrampBridge">
          <OnrampBridgePanel
            ready={ready}
            busy={busy}
            account={account}
            sessionChainId={chainId}
            bridgeSourceChainId={bridgeSourceChainId}
            bridgeDestinationChainId={bridgeDestinationChainId}
            bridgeAmount={bridgeAmount}
            bridgeSpeed={bridgeSpeed}
            onBridgeSourceChange={onBridgeSourceChange}
            onBridgeDestinationChange={onBridgeDestinationChange}
            onBridgeAmountChange={onBridgeAmountChange}
            onBridgeSpeedChange={onBridgeSpeedChange}
            onConnect={onConnect}
            onBridge={onBridge}
          />
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "onramp" ? (
        <PlaygroundPanelAnchor section="onramp">
          <OnrampPanel
            ready={ready}
            busy={busy}
            account={account}
            sessionChainId={chainId}
            onConnect={onConnect}
            onOnramp={onOnramp}
          />
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "signing" ? (
        <PlaygroundPanelAnchor section="signing">
          <SigningPanel
            ready={ready}
            busy={busy}
            chainId={chainId}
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
            onSolanaSignAndSend={onSolanaSignAndSend}
            onSolanaSignTransaction={onSolanaSignTransaction}
          />
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "transfers" ? (
        <PlaygroundPanelAnchor section="transfers">
          <TransfersPanel
            ready={ready}
            busy={busy}
            account={account}
            chainId={chainId}
            transferTokens={transferTokens}
            transferTokenAddress={transferTokenAddress}
            transferTokensLoading={transferTokensLoading}
            transferTokensError={transferTokensError}
            transferBalance={transferBalance}
            transferBalanceLoading={transferBalanceLoading}
            transferBalanceError={transferBalanceError}
            transferRows={transferRows}
            status={status}
            statusIsError={statusIsError}
            usdcOutput={usdcOutput}
            txHash={txHash}
            txExplorerUrl={txExplorerUrl}
            onTransferTokenChange={onTransferTokenChange}
            onTransferRowsChange={onTransferRowsChange}
            onSendTransfer={onSendTransfer}
          />
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "delegations" ? (
        <PlaygroundPanelAnchor section="delegations">
          <DelegationsPanel
            ready={ready}
            busy={busy}
            account={account}
            chainId={chainId}
            status={status}
            statusIsError={statusIsError}
            sessionGrants={sessionGrants}
            delegationsOutput={delegationsOutput}
            delegationDelegateAddress={delegationDelegateAddress}
            delegationDelegateLoading={delegationDelegateLoading}
            delegationDelegateError={delegationDelegateError}
            getEthereumProvider={getEthereumProvider}
            onDelegationDelegateChange={onDelegationDelegateChange}
            onRequestDelegation={onRequestDelegation}
            onCancelDelegation={onCancelDelegation}
            onGetGrantedPermissions={onGetGrantedPermissions}
          />
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "swaps" ? (
        <PlaygroundPanelAnchor section="swaps">
        <div className="flex flex-col gap-4 [overflow-anchor:none]">
          <ActionSectionHeading
            description={testActionSectionDescription("swaps")}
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
              onSwapDestinationReceived={onSwapDestinationReceived}
            />
          </Suspense>
        </div>
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "yield" ? (
        <PlaygroundPanelAnchor section="yield">
          <div className="flex flex-col gap-4 [overflow-anchor:none]">
            <ActionSectionHeading
              description={testActionSectionDescription("yield")}
            />
            <Suspense
              fallback={
                <p className="text-muted-foreground text-sm">Loading yield…</p>
              }
            >
              <YieldPanel
                ready={ready}
                account={account}
                chainId={chainId}
                getEthereumProvider={getEthereumProvider}
                onSwapDestinationReceived={onSwapDestinationReceived}
                onModeChange={setYieldMode}
                onMarketChange={setYieldChainId}
              />
            </Suspense>
          </div>
        </PlaygroundPanelAnchor>
      ) : null}

      {activeSection === "x402" ? (
        <PlaygroundPanelAnchor section="x402">
        <div className="flex flex-col gap-4 [overflow-anchor:none]">
          <ActionSectionHeading
            description={testActionSectionDescription("x402")}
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
        </PlaygroundPanelAnchor>
      ) : null}
    </section>
  );
}
