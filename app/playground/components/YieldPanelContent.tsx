"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { EVMChainId } from "@1shotapi/ows-types";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import {
  createPublicClient,
  custom,
  erc20Abi,
  erc4626Abi,
  formatUnits,
  getAddress,
  parseUnits,
  type Address,
} from "viem";

import {
  AAVE_LOGO_URI,
  AAVE_USDC_VAULT_ICON_URL,
  AAVE_YIELD_MAX_RESERVE,
  findAaveMarket,
  USDC_DECIMALS,
  ARC_USDC_LOGO_URI,
} from "../constants/aaveYield";
import { findPlaygroundChain } from "../constants/walletCatalog";
import {
  executeAaveUsdcDeposit,
  executeAaveUsdcWithdraw,
} from "../lib/executeAaveDeposit";
import { cn } from "../lib/utils";

import { YieldNetworkPrompt } from "./yield/YieldNetworkPrompt";

function networkLabel(chainId: string): string {
  return findPlaygroundChain(chainId)?.label ?? "your current network";
}

function formatTokenAmount(value: bigint, decimals: number): string {
  const formatted = formatUnits(value, decimals);
  if (!formatted.includes(".")) return formatted;
  const trimmed = formatted.replace(/0+$/, "").replace(/\.$/, "");
  return trimmed === "" ? "0" : trimmed;
}

function truncateHash(hash: string): string {
  if (hash.length <= 12) return hash;
  return `${hash.slice(0, 6)}…${hash.slice(-4)}`;
}

export function YieldPanelContent({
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
  const [mode, setMode] = useState<"deposit" | "withdraw">("deposit");
  const [withdrawMax, setWithdrawMax] = useState(false);
  const [amount, setAmount] = useState("");
  const [usdcBalance, setUsdcBalance] = useState<bigint | null>(null);
  const [usdcBalanceLoading, setUsdcBalanceLoading] = useState(false);
  const [usdcBalanceError, setUsdcBalanceError] = useState<string | null>(null);
  const [positionUsdc, setPositionUsdc] = useState<bigint | null>(null);
  const [shareBalance, setShareBalance] = useState<bigint | null>(null);
  const [positionLoading, setPositionLoading] = useState(false);
  const [positionError, setPositionError] = useState<string | null>(null);
  const [shareDecimals, setShareDecimals] = useState(USDC_DECIMALS);
  const [shareSymbol, setShareSymbol] = useState("shares");
  const [previewShares, setPreviewShares] = useState<bigint | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [balanceRefresh, setBalanceRefresh] = useState(0);
  const [depositing, setDepositing] = useState(false);
  const [depositStep, setDepositStep] = useState<string | null>(null);
  const [depositError, setDepositError] = useState<string | null>(null);
  const [completed, setCompleted] = useState<{
    hash: string;
    explorerUrl: string;
    explorerLabel: string;
    kind: "deposit" | "withdraw";
  } | null>(null);
  const [switchingNetwork, setSwitchingNetwork] = useState(false);
  const [networkSwitchError, setNetworkSwitchError] = useState<string | null>(
    null,
  );

  const market = findAaveMarket(chainId);
  const needsNetworkSwitch = Boolean(account) && market == null;
  const formDisabled = needsNetworkSwitch || switchingNetwork || depositing;

  const amountUnits = (() => {
    if (amount.trim() === "") return null;
    try {
      return parseUnits(amount.trim(), USDC_DECIMALS);
    } catch {
      return null;
    }
  })();

  const withdrawing = mode === "withdraw";
  const balanceKnown =
    usdcBalance != null && !usdcBalanceLoading && usdcBalanceError == null;
  const positionKnown =
    positionUsdc != null &&
    shareBalance != null &&
    !positionLoading &&
    positionError == null;
  const maxSpendable =
    usdcBalance != null && usdcBalance > AAVE_YIELD_MAX_RESERVE
      ? usdcBalance - AAVE_YIELD_MAX_RESERVE
      : 0n;
  const exceedsBalance =
    !withdrawing &&
    balanceKnown &&
    amountUnits != null &&
    amountUnits > usdcBalance;
  const leavesNoFee =
    !withdrawing &&
    balanceKnown &&
    amountUnits != null &&
    amountUnits > maxSpendable &&
    !exceedsBalance;
  const exceedsPosition =
    withdrawing &&
    positionKnown &&
    amountUnits != null &&
    amountUnits > positionUsdc;
  const parsedAmount =
    !withdrawing &&
    balanceKnown &&
    amountUnits != null &&
    amountUnits > 0n &&
    amountUnits <= maxSpendable
      ? amountUnits
      : null;
  const withdrawAmount =
    withdrawing &&
    positionKnown &&
    amountUnits != null &&
    amountUnits > 0n &&
    !exceedsPosition
      ? amountUnits
      : null;
  const feeReserveLabel = formatTokenAmount(
    AAVE_YIELD_MAX_RESERVE,
    USDC_DECIMALS,
  );
  const amountError = completed
    ? null
    : amount.trim() !== "" && amountUnits === null
      ? "Enter a USDC amount."
      : exceedsBalance
        ? "Amount exceeds your USDC balance."
        : leavesNoFee
          ? `Leave ${feeReserveLabel} USDC for the network fee.`
          : exceedsPosition
            ? "Amount exceeds your Aave position."
            : null;

  useEffect(() => {
    onModeChange?.(mode);
  }, [mode, onModeChange]);

  useEffect(() => {
    if (market) onMarketChange?.(market.chainId);
  }, [market, onMarketChange]);

  useEffect(() => {
    if (!needsNetworkSwitch) {
      setNetworkSwitchError(null);
    }
  }, [needsNetworkSwitch]);

  useEffect(() => {
    const provider = getEthereumProvider();
    if (!ready || !account || needsNetworkSwitch || !provider) {
      setUsdcBalance(null);
      setUsdcBalanceError(null);
      setUsdcBalanceLoading(false);
      setPositionUsdc(null);
      setShareBalance(null);
      setPositionError(null);
      setPositionLoading(false);
      return;
    }

    let cancelled = false;
    setUsdcBalanceLoading(true);
    setUsdcBalanceError(null);
    setPositionLoading(true);
    setPositionError(null);
    const active = findAaveMarket(chainId);
    if (!active) return;
    const client = createPublicClient({ transport: custom(provider) });
    const owner = getAddress(account) as Address;
    const usdc = getAddress(active.usdc) as Address;
    const receipt = getAddress(active.receipt) as Address;

    void (async () => {
      try {
        const balance = await client.readContract({
          address: usdc,
          abi: erc20Abi,
          functionName: "balanceOf",
          args: [owner],
        });
        if (cancelled) return;
        setUsdcBalance(balance);
      } catch (error: unknown) {
        if (cancelled) return;
        setUsdcBalance(null);
        setUsdcBalanceError(
          error instanceof Error ? error.message : "Could not read USDC balance.",
        );
      } finally {
        if (!cancelled) setUsdcBalanceLoading(false);
      }

      try {
        if (active.kind === "v3") {
          const supplied = await client.readContract({
            address: receipt,
            abi: erc20Abi,
            functionName: "balanceOf",
            args: [owner],
          });
          if (cancelled) return;
          setShareDecimals(USDC_DECIMALS);
          setShareSymbol("USDC");
          setShareBalance(null);
          setPositionUsdc(supplied);
          setPositionError(null);
        } else {
          const [decimals, symbol, shares] = await Promise.all([
            client.readContract({
              address: receipt,
              abi: erc20Abi,
              functionName: "decimals",
            }),
            client.readContract({
              address: receipt,
              abi: erc20Abi,
              functionName: "symbol",
            }),
            client.readContract({
              address: receipt,
              abi: erc20Abi,
              functionName: "balanceOf",
              args: [owner],
            }),
          ]);
          const assets = await client.readContract({
            address: receipt,
            abi: erc4626Abi,
            functionName: "convertToAssets",
            args: [shares],
          });
          if (cancelled) return;
          setShareDecimals(decimals);
          setShareSymbol(symbol);
          setShareBalance(shares);
          setPositionUsdc(assets);
          setPositionError(null);
        }
      } catch {
        if (cancelled) return;
        setPositionUsdc(null);
        setShareBalance(null);
        setPositionError("Could not read your Aave position.");
      } finally {
        if (!cancelled) setPositionLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    account,
    balanceRefresh,
    chainId,
    getEthereumProvider,
    needsNetworkSwitch,
    ready,
  ]);

  useEffect(() => {
    const provider = getEthereumProvider();
    const active = findAaveMarket(chainId);
    const previewAmount = withdrawing
      ? withdrawMax
        ? positionUsdc
        : withdrawAmount
      : parsedAmount;
    if (active?.kind === "v3") {
      setShareDecimals(USDC_DECIMALS);
      setShareSymbol("USDC");
      setPreviewShares(previewAmount);
      setPreviewError(null);
      setPreviewLoading(false);
      return;
    }
    if (withdrawing && withdrawMax && shareBalance != null) {
      setPreviewShares(shareBalance);
      setPreviewError(null);
      setPreviewLoading(false);
      return;
    }
    if (
      !ready ||
      !account ||
      needsNetworkSwitch ||
      previewAmount == null ||
      !provider ||
      !active
    ) {
      setPreviewShares(null);
      setPreviewError(null);
      setPreviewLoading(false);
      return;
    }

    let cancelled = false;
    setPreviewLoading(true);
    setPreviewShares(null);
    setPreviewError(null);
    const handle = window.setTimeout(() => {
      const client = createPublicClient({ transport: custom(provider) });
      const read = withdrawing
        ? client.readContract({
            address: getAddress(active.target) as Address,
            abi: erc4626Abi,
            functionName: "previewWithdraw",
            args: [previewAmount],
          })
        : client.readContract({
            address: getAddress(active.target) as Address,
            abi: erc4626Abi,
            functionName: "previewDeposit",
            args: [previewAmount],
          });
      void read
        .then((shares) => {
          if (cancelled) return;
          setPreviewShares(shares);
        })
        .catch((error: unknown) => {
          if (cancelled) return;
          setPreviewShares(null);
          setPreviewError(
            error instanceof Error
              ? error.message
              : withdrawing
                ? "Could not preview the withdrawal."
                : "Could not preview the deposit.",
          );
        })
        .finally(() => {
          if (!cancelled) setPreviewLoading(false);
        });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(handle);
    };
  }, [
    account,
    chainId,
    getEthereumProvider,
    needsNetworkSwitch,
    parsedAmount,
    positionUsdc,
    ready,
    shareBalance,
    withdrawAmount,
    withdrawMax,
    withdrawing,
  ]);

  const switchToChain = async (nextChainId: `0x${string}`) => {
    const provider = getEthereumProvider();
    if (!provider) return;

    setSwitchingNetwork(true);
    setNetworkSwitchError(null);
    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: EVMChainId(nextChainId) }],
      });
    } catch (error) {
      setNetworkSwitchError(
        error instanceof Error
          ? error.message
          : "Failed to switch wallet network.",
      );
    } finally {
      setSwitchingNetwork(false);
    }
  };

  const handleModeChange = (next: "deposit" | "withdraw") => {
    setMode(next);
    setWithdrawMax(false);
    setAmount("");
    setPreviewShares(null);
    setPreviewError(null);
    setDepositError(null);
    setCompleted(null);
  };

  const handleAmountChange = (value: string) => {
    const cap = withdrawing ? positionUsdc : usdcBalance;
    if (cap != null && value.trim() !== "") {
      try {
        if (parseUnits(value.trim(), USDC_DECIMALS) > cap) {
          return;
        }
      } catch {
        // Keep partial input such as "1." while the user is still typing.
      }
    }
    setWithdrawMax(false);
    setAmount(value);
    setDepositError(null);
    setCompleted(null);
  };

  const handleMax = () => {
    if (withdrawing) {
      if (positionUsdc == null || positionUsdc <= 0n) return;
      setWithdrawMax(true);
      setAmount(formatUnits(positionUsdc, USDC_DECIMALS));
    } else {
      if (maxSpendable <= 0n) return;
      setWithdrawMax(false);
      setAmount(formatUnits(maxSpendable, USDC_DECIMALS));
    }
    setDepositError(null);
    setCompleted(null);
  };

  const handleDepositAgain = () => {
    setCompleted(null);
    setDepositError(null);
    setAmount("");
    setPreviewShares(null);
  };

  const handleDeposit = () => {
    const provider = getEthereumProvider();
    if (!provider || !account || !market || parsedAmount == null) return;
    if (needsNetworkSwitch) {
      setDepositError("Switch to a supported network before depositing.");
      return;
    }

    setDepositing(true);
    setDepositStep("Confirm the vault token…");
    setDepositError(null);
    setCompleted(null);

    void (async () => {
      try {
        const added = await onSwapDestinationReceived?.({
          chainId: market.chainId,
          assetAddress: market.receipt,
          iconUrl: AAVE_USDC_VAULT_ICON_URL,
        });
        if (added !== true) {
          setDepositError("Add the vault token to continue.");
          return;
        }

        const result = await executeAaveUsdcDeposit({
          provider,
          account,
          amount: parsedAmount,
          market,
          onPhase: (phase) => {
            setDepositStep(phase === "approve" ? "Approve USDC…" : "Deposit…");
          },
        });
        const explorerBase = findPlaygroundChain(market.chainId)
          ?.blockExplorerUrl;
        setCompleted({
          kind: "deposit",
          hash: result.depositHash,
          explorerLabel: market.label,
          explorerUrl: `${explorerBase ?? "https://explorer.arc.io"}/tx/${result.depositHash}`,
        });
        setAmount("");
        setWithdrawMax(false);
        setPreviewShares(null);
        setPreviewError(null);
        setBalanceRefresh((value) => value + 1);
      } catch (error) {
        setDepositError(
          error instanceof Error ? error.message : "Deposit failed.",
        );
      } finally {
        setDepositing(false);
        setDepositStep(null);
      }
    })();
  };

  const handleWithdraw = () => {
    const provider = getEthereumProvider();
    if (!provider || !account || !market) return;
    if (needsNetworkSwitch) {
      setDepositError("Switch to a supported network before withdrawing.");
      return;
    }
    const amountToSend = withdrawMax
      ? market.kind === "v3"
        ? positionUsdc
        : shareBalance
      : withdrawAmount;
    if (amountToSend == null || amountToSend <= 0n) return;

    setDepositing(true);
    setDepositStep("Withdraw…");
    setDepositError(null);
    setCompleted(null);

    void (async () => {
      try {
        const result = await executeAaveUsdcWithdraw({
          provider,
          account,
          amount: amountToSend,
          market,
          mode: withdrawMax
            ? market.kind === "v3"
              ? "max"
              : "shares"
            : "assets",
          onPhase: () => {
            setDepositStep("Withdraw…");
          },
        });
        const explorerBase = findPlaygroundChain(market.chainId)
          ?.blockExplorerUrl;
        setCompleted({
          kind: "withdraw",
          hash: result.withdrawHash,
          explorerLabel: market.label,
          explorerUrl: `${explorerBase ?? "https://explorer.arc.io"}/tx/${result.withdrawHash}`,
        });
        setAmount("");
        setWithdrawMax(false);
        setPreviewShares(null);
        setPreviewError(null);
        setBalanceRefresh((value) => value + 1);
      } catch (error) {
        setDepositError(
          error instanceof Error ? error.message : "Withdrawal failed.",
        );
      } finally {
        setDepositing(false);
        setDepositStep(null);
      }
    })();
  };

  const actionDisabled =
    needsNetworkSwitch ||
    depositing ||
    completed != null ||
    (withdrawing
      ? withdrawMax
        ? market?.kind === "v3"
          ? positionUsdc == null || positionUsdc <= 0n
          : shareBalance == null || shareBalance <= 0n
        : withdrawAmount == null
      : parsedAmount == null);

  const balanceText = withdrawing
    ? positionError
      ? positionError
      : positionLoading
        ? "Reading position…"
        : positionUsdc != null
          ? `${formatTokenAmount(positionUsdc, USDC_DECIMALS)} USDC supplied`
          : null
    : usdcBalanceError
    ? usdcBalanceError
    : usdcBalanceLoading
      ? "Reading balance…"
      : usdcBalance != null
        ? `${formatTokenAmount(usdcBalance, USDC_DECIMALS)} USDC`
        : null;

  if (!ready) {
    return (
      <p className="text-muted-foreground text-sm">Connecting to wallet…</p>
    );
  }

  if (!account) {
    return (
      <p className="text-muted-foreground text-sm">
        Connect your wallet above to deposit or withdraw USDC.
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 [overflow-anchor:none]">
      {needsNetworkSwitch ? (
        <YieldNetworkPrompt
          currentNetworkLabel={networkLabel(chainId)}
          switching={switchingNetwork}
          error={networkSwitchError}
          onSwitch={(nextChainId) => {
            void switchToChain(nextChainId);
          }}
        />
      ) : null}

      <div className="w-full max-w-[420px] rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <img
            src={AAVE_LOGO_URI}
            alt=""
            className="size-6 shrink-0"
          />
          <span className="text-sm font-semibold text-neutral-900">
            Aave USDC
          </span>
          <span className="text-xs text-neutral-500">
            {market?.label ?? "Aave"}
          </span>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-1 rounded-lg bg-neutral-100 p-1">
          <button
            type="button"
            aria-pressed={mode === "deposit"}
            onClick={() => handleModeChange("deposit")}
            className={cn(
              "h-8 rounded-md text-sm font-medium",
              mode === "deposit"
                ? "bg-white text-neutral-900 shadow-sm"
                : "text-neutral-500 hover:text-neutral-900",
            )}
          >
            Deposit
          </button>
          <button
            type="button"
            aria-pressed={mode === "withdraw"}
            onClick={() => handleModeChange("withdraw")}
            className={cn(
              "h-8 rounded-md text-sm font-medium",
              mode === "withdraw"
                ? "bg-white text-neutral-900 shadow-sm"
                : "text-neutral-500 hover:text-neutral-900",
            )}
          >
            Withdraw
          </button>
        </div>

        <div
          className={
            needsNetworkSwitch ? "pointer-events-none opacity-50" : undefined
          }
          aria-hidden={needsNetworkSwitch}
        >
          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-neutral-200 bg-white p-3">
              <p className="mb-2 text-xs text-neutral-500">
                {withdrawing ? "Withdraw" : "Deposit"}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={ARC_USDC_LOGO_URI}
                  alt="USDC"
                  className="size-8 shrink-0 rounded-full bg-neutral-100 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="0"
                    disabled={formDisabled}
                    value={amount}
                    aria-label={
                      withdrawing
                        ? "USDC amount to withdraw"
                        : "USDC amount to deposit"
                    }
                    onChange={(event) => handleAmountChange(event.target.value)}
                    className={cn(
                      "w-full border-0 bg-transparent p-0 text-3xl font-medium text-neutral-900 outline-none placeholder:text-neutral-300",
                      "disabled:cursor-not-allowed disabled:opacity-50",
                    )}
                  />
                  <div className="mt-0.5 flex items-center gap-2">
                    <p
                      className={cn(
                        "min-w-0 truncate text-sm",
                        (withdrawing ? positionError : usdcBalanceError)
                          ? "text-red-600"
                          : "text-neutral-400",
                      )}
                    >
                      {balanceText ?? "—"}
                    </p>
                    <button
                      type="button"
                      disabled={
                        formDisabled ||
                        (withdrawing
                          ? positionUsdc == null ||
                            positionUsdc <= 0n ||
                            (market?.kind !== "v3" &&
                              (shareBalance == null || shareBalance <= 0n))
                          : maxSpendable <= 0n)
                      }
                      title={
                        withdrawing
                          ? "Withdraw the full position"
                          : `Leaves ${feeReserveLabel} USDC for the network fee`
                      }
                      onClick={handleMax}
                      className="shrink-0 rounded-md px-1.5 py-0.5 text-xs font-semibold text-[#2563eb] hover:bg-[#2563eb]/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Max
                    </button>
                  </div>
                </div>
              </div>
              {amountError ? (
                <p className="mt-2 text-xs text-red-600">{amountError}</p>
              ) : null}
            </div>

            <p
              className={cn(
                "text-sm",
                positionError ? "text-red-600" : "text-neutral-500",
              )}
            >
              {positionLoading
                ? "Reading Aave position…"
                : positionError
                  ? positionError
                  : positionUsdc != null
                    ? `Supplied ${formatTokenAmount(positionUsdc, USDC_DECIMALS)} USDC`
                    : "Supplied —"}
            </p>

            {(withdrawing
              ? (withdrawMax && shareBalance != null && shareBalance > 0n) ||
                withdrawAmount != null
              : parsedAmount != null) && !needsNetworkSwitch ? (
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3">
                <p className="mb-2 text-xs text-neutral-500">
                  {market?.kind === "v3"
                    ? withdrawing
                      ? "Withdraw"
                      : "Supply"
                    : withdrawing
                      ? "Shares burned"
                      : "Receive"}
                </p>
                {previewLoading ? (
                  <p className="text-sm text-neutral-500">Previewing shares…</p>
                ) : previewError ? (
                  <p className="text-sm text-red-600">{previewError}</p>
                ) : previewShares != null ? (
                  <p className="text-2xl font-medium text-neutral-900">
                    {formatTokenAmount(previewShares, shareDecimals)}{" "}
                    <span className="text-base font-normal text-neutral-600">
                      {shareSymbol}
                    </span>
                  </p>
                ) : null}
              </div>
            ) : null}

            {completed ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-emerald-200 bg-emerald-50 p-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-6 shrink-0 text-emerald-600"
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-emerald-900">
                      {completed.kind === "withdraw"
                        ? "Withdrawal submitted"
                        : "Deposit submitted"}
                    </p>
                    <p className="mt-1 text-xs text-emerald-800/80">
                      {completed.kind === "withdraw"
                        ? `USDC was withdrawn from Aave on ${completed.explorerLabel}.`
                        : `USDC was supplied to Aave on ${completed.explorerLabel}.`}
                    </p>
                    <p className="mt-2 font-mono text-xs text-emerald-900/70">
                      {truncateHash(completed.hash)}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <a
                        href={completed.explorerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
                      >
                        View on {completed.explorerLabel} explorer
                        <ExternalLink className="size-3.5" aria-hidden />
                      </a>
                      <button
                        type="button"
                        onClick={handleDepositAgain}
                        className="rounded-lg px-3 py-2 text-sm font-medium text-emerald-800 transition-colors hover:bg-emerald-100"
                      >
                        {completed.kind === "withdraw"
                          ? "Withdraw again"
                          : "Deposit again"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {depositError ? (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {depositError}
              </div>
            ) : null}

            {!completed ? (
              <button
                type="button"
                disabled={actionDisabled}
                onClick={withdrawing ? handleWithdraw : handleDeposit}
                className="h-12 w-full rounded-xl bg-[#2563eb] text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {depositing
                  ? (depositStep ?? (withdrawing ? "Withdraw…" : "Depositing…"))
                  : withdrawing
                    ? "Withdraw"
                    : "Deposit"}
              </button>
            ) : null}
          </div>
        </div>

        <p className="mt-4 text-[11px] text-neutral-500">
          Powered by{" "}
          <a
            href="https://aave.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-700 underline-offset-2 hover:text-neutral-900 hover:underline"
          >
            Aave
          </a>
        </p>
      </div>

      <p className="max-w-[420px] text-center text-xs leading-relaxed text-neutral-500">
        Deposit or withdraw USDC on Ethereum, Base, Arbitrum, or Arc. The
        wallet tracks the Aave receipt token before a deposit. The relayer fee
        is paid in USDC from the wallet, including when you withdraw.
      </p>
    </div>
  );
}
