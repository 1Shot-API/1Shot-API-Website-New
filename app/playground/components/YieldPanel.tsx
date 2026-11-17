"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { lazy, Suspense } from "react";

const YieldPanelContent = lazy(async () => {
  const mod = await import("./YieldPanelContent");
  return { default: mod.YieldPanelContent };
});

export function YieldPanel({
  ready,
  account,
  chainId,
  getEthereumProvider,
  onSwapDestinationReceived,
  onModeChange,
  onMarketChange,
}: {
  ready: boolean;
  account: string | null;
  chainId: string;
  getEthereumProvider: () => EIP1193Provider | null;
  onSwapDestinationReceived?: (asset: {
    chainId: string;
    assetAddress: string;
    iconUrl?: string;
  }) => Promise<boolean>;
  onModeChange?: (mode: "deposit" | "withdraw") => void;
  onMarketChange?: (chainId: `0x${string}`) => void;
}) {
  return (
    <div className="flex justify-center [overflow-anchor:none]">
      <Suspense
        fallback={
          <p className="text-muted-foreground text-sm">Loading yield…</p>
        }
      >
        <YieldPanelContent
          ready={ready}
          account={account}
          chainId={chainId}
          getEthereumProvider={getEthereumProvider}
          onSwapDestinationReceived={onSwapDestinationReceived}
          onModeChange={onModeChange}
          onMarketChange={onMarketChange}
        />
      </Suspense>
    </div>
  );
}
