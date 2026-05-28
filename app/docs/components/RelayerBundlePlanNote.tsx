"use client";

import { useMemo } from "react";
import { formatUnits } from "viem";
import type { Address } from "viem";
import {
  previewExecutionPlan,
  parseRelayerMinFee,
  parseUserTokenAmount,
  resolveFeeCollector,
  tokenDecimals,
  type ChainCapabilities,
  type FeeData,
} from "./relayerBundleUtils";

function isValidAddress(value: string): value is Address {
  return /^0x[a-fA-F0-9]{40}$/.test(value.trim());
}

export function RelayerBundlePlanNote({
  targetAddress,
  feeData,
  capabilities,
  tokenAddress,
  tokenDecimalsRaw,
  amount,
  destination,
}: {
  targetAddress: Address | null;
  feeData: FeeData | null;
  capabilities: ChainCapabilities | null;
  tokenAddress: string;
  tokenDecimalsRaw: number | string | undefined;
  amount: string;
  destination: string;
}) {
  const plan = useMemo(() => {
    if (!targetAddress || !feeData || !tokenAddress || !isValidAddress(destination)) {
      return null;
    }
    try {
      const decimals = tokenDecimals(tokenDecimalsRaw ?? feeData.token.decimals);
      const feeCollector = resolveFeeCollector(feeData, capabilities);
      return previewExecutionPlan({
        delegationTo: targetAddress,
        tokenAddress: tokenAddress as Address,
        feeCollector,
        feeAmount: parseRelayerMinFee(feeData.minFee, decimals),
        workRecipient: destination as Address,
        workAmount: parseUserTokenAmount(amount || "0", decimals),
      });
    } catch {
      return null;
    }
  }, [
    targetAddress,
    feeData,
    capabilities,
    tokenAddress,
    tokenDecimalsRaw,
    amount,
    destination,
  ]);

  if (!plan || !feeData) return null;

  const decimals = tokenDecimals(tokenDecimalsRaw ?? feeData.token.decimals);
  const feeLabel = formatUnits(plan.feeAmount, decimals);
  const workLabel = formatUnits(plan.workAmount, decimals);

  const feeMatchesCollector =
    plan.feeRecipient.toLowerCase() ===
    resolveFeeCollector(feeData, capabilities).toLowerCase();
  const delegationMatchesTarget =
    plan.delegationTo.toLowerCase() === targetAddress.toLowerCase();

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 space-y-3">
      <p className="font-semibold text-slate-900">How addresses are used</p>
      <p className="text-slate-600">
        MetaMask shows <code>{plan.delegationTo}</code> because the{" "}
        <strong className="text-slate-800">delegation is granted to the relayer</strong> (
        <code>targetAddress</code>). That is not the fee payment destination. The relayer redeems
        your permission and runs two separate token transfers on-chain.
      </p>
      <ul className="list-disc space-y-2 pl-5 marker:text-[#239aaa]">
        <li className="break-all">
          <strong className="text-slate-900">Delegation signed to</strong> (
          <code>targetAddress</code>): <code>{plan.delegationTo}</code>
          {!delegationMatchesTarget ? " (mismatch)" : null}
        </li>
        <li className="break-all">
          <strong className="text-slate-900">Fee transfer to</strong> (
          <code>feeCollector</code>): <code>{plan.feeRecipient}</code> · {feeLabel} tokens
          {!feeMatchesCollector ? " (expected feeCollector mismatch)" : null}
        </li>
        <li className="break-all">
          <strong className="text-slate-900">Work transfer to</strong> (your destination):{" "}
          <code>{plan.workRecipient}</code> · {workLabel} tokens
        </li>
      </ul>
    </div>
  );
}
