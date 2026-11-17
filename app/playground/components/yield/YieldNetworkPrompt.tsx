"use client";

import { ArrowRightLeft } from "lucide-react";

import { AAVE_MARKETS } from "../../constants/aaveYield";
import { Button } from "../ui/button";

export function YieldNetworkPrompt({
  currentNetworkLabel,
  switching,
  error,
  onSwitch,
}: {
  currentNetworkLabel: string;
  switching: boolean;
  error: string | null;
  onSwitch: (chainId: `0x${string}`) => void;
}) {
  return (
    <div
      role="alertdialog"
      aria-labelledby="yield-network-prompt-title"
      aria-describedby="yield-network-prompt-description"
      className="w-full max-w-[420px] rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <ArrowRightLeft className="size-5" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <h3
            id="yield-network-prompt-title"
            className="text-sm font-semibold text-amber-950"
          >
            Switch network
          </h3>
          <p
            id="yield-network-prompt-description"
            className="mt-1 text-sm leading-relaxed text-amber-900/80"
          >
            Your wallet is on <strong>{currentNetworkLabel}</strong>. Aave USDC
            runs on Ethereum, Base, Arbitrum, or Arc.
          </p>
          {error ? (
            <p className="mt-2 text-xs text-red-600">{error}</p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-2">
            {AAVE_MARKETS.map((market) => (
              <Button
                key={market.chainId}
                type="button"
                className="bg-amber-700 text-white hover:bg-amber-800"
                disabled={switching}
                onClick={() => onSwitch(market.chainId)}
              >
                {switching ? "Switching…" : market.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
