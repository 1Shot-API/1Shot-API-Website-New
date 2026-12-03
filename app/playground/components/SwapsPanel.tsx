"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { lazy, Suspense } from "react";

const SwapsPanelContent = lazy(async () => {
  const mod = await import("./SwapsPanelContent");
  return { default: mod.SwapsPanelContent };
});

export function SwapsPanel({
  ready,
  account,
  chainId,
  getEthereumProvider,
  onSwapDestinationReceived,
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
}) {
  return (
    <div className="flex justify-center [overflow-anchor:none]">
      <Suspense
        fallback={
          <p className="text-muted-foreground text-sm">Loading swaps…</p>
        }
      >
        <SwapsPanelContent
          ready={ready}
          account={account}
          chainId={chainId}
          getEthereumProvider={getEthereumProvider}
          onSwapDestinationReceived={onSwapDestinationReceived}
        />
      </Suspense>
    </div>
  );
}
