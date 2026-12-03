"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { EVMChainId } from "@1shotapi/ows-types";
import { useEffect, useMemo, useState } from "react";
import {
  createPublicClient,
  custom,
  erc20Abi,
  formatUnits,
  getAddress,
  parseUnits,
  type Address,
} from "viem";

import {
  defaultFromToken,
  defaultToToken,
  findSwapChain,
  findSwapToken,
  getChainLogo,
  getSwapTokensForChain,
  isNativeToken,
  resolveSwapChainId,
  swapChainLabel,
  swapDestinationNeedsTracking,
  walletMatchesSelectedSwapChain,
} from "../constants/swapTokens";
import { useDebouncedLifiQuote } from "../hooks/useDebouncedLifiQuote";
import { executeLifiSwap } from "../lib/executeLifiSwap";

import { ExchangeCard } from "./swaps/ExchangeCard";
import {
  SwapAmountField,
  SwapReceivePreview,
} from "./swaps/SwapAmountField";
import { SwapNetworkPrompt } from "./swaps/SwapNetworkPrompt";
import { SwapSettingsPopover } from "./swaps/SwapSettingsPopover";
import {
  SwapErrorBanner,
  SwapSuccessBanner,
} from "./swaps/SwapSuccessBanner";
import { TokenPicker } from "./swaps/TokenPicker";

function networkLabel(hexChainId: string): string {
  return swapChainLabel(hexChainId) ?? "your current network";
}

function explorerLabelForChain(chainLabel: string | undefined): string {
  if (chainLabel === "Base") {
    return "BaseScan";
  }
  if (chainLabel === "Ethereum") {
    return "Etherscan";
  }
  return "block explorer";
}

function formatTokenAmount(amount: string, decimals: number): string {
  return formatUnits(BigInt(amount), decimals);
}

export function SwapsPanelContent({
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
  const [selectedChainId, setSelectedChainId] = useState(() =>
    resolveSwapChainId(chainId),
  );
  const [fromTokenAddress, setFromTokenAddress] = useState<string>("");
  const [toTokenAddress, setToTokenAddress] = useState<string>("");
  const [amount, setAmount] = useState("");
  const [fromBalance, setFromBalance] = useState<bigint | null>(null);
  const [fromBalanceLoading, setFromBalanceLoading] = useState(false);
  const [fromBalanceError, setFromBalanceError] = useState<string | null>(null);
  const [balanceRefresh, setBalanceRefresh] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [swapError, setSwapError] = useState<string | null>(null);
  const [completedSwap, setCompletedSwap] = useState<{
    swapHash: string;
    explorerUrl: string | null;
  } | null>(null);
  const [switchingNetwork, setSwitchingNetwork] = useState(false);
  const [networkSwitchError, setNetworkSwitchError] = useState<string | null>(
    null,
  );

  const needsNetworkSwitch =
    Boolean(account) &&
    !walletMatchesSelectedSwapChain(chainId, selectedChainId);
  const targetChainMeta = findSwapChain(selectedChainId);

  const chainTokens = useMemo(
    () => getSwapTokensForChain(selectedChainId),
    [selectedChainId],
  );
  const chainLogo = getChainLogo(selectedChainId);
  const chainMeta = findSwapChain(selectedChainId);

  const fromToken = findSwapToken(selectedChainId, fromTokenAddress);
  const toToken = findSwapToken(selectedChainId, toTokenAddress);

  useEffect(() => {
    setSelectedChainId(resolveSwapChainId(chainId));
    setNetworkSwitchError(null);
  }, [chainId]);

  useEffect(() => {
    if (!needsNetworkSwitch) {
      setNetworkSwitchError(null);
    }
  }, [needsNetworkSwitch]);

  useEffect(() => {
    const from = defaultFromToken(selectedChainId);
    const to = defaultToToken(selectedChainId);
    setFromTokenAddress(from?.address ?? "");
    setToTokenAddress(to?.address ?? "");
    setSwapError(null);
    setCompletedSwap(null);
  }, [selectedChainId]);

  useEffect(() => {
    const provider = getEthereumProvider();
    const token = findSwapToken(selectedChainId, fromTokenAddress);
    if (!ready || !account || !token || needsNetworkSwitch || !provider) {
      setFromBalance(null);
      setFromBalanceError(null);
      setFromBalanceLoading(false);
      return;
    }

    let cancelled = false;
    setFromBalance(null);
    setFromBalanceLoading(true);
    setFromBalanceError(null);
    const client = createPublicClient({
      transport: custom(provider),
    });
    const owner = getAddress(account) as Address;
    const read = isNativeToken(token.address)
      ? client.getBalance({ address: owner })
      : client.readContract({
          address: getAddress(token.address) as Address,
          abi: erc20Abi,
          functionName: "balanceOf",
          args: [owner],
        });

    void read
      .then((value) => {
        if (!cancelled) setFromBalance(value);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setFromBalance(null);
        setFromBalanceError(
          error instanceof Error ? error.message : "Could not read token balance.",
        );
      })
      .finally(() => {
        if (!cancelled) setFromBalanceLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [
    account,
    balanceRefresh,
    fromTokenAddress,
    getEthereumProvider,
    needsNetworkSwitch,
    ready,
    selectedChainId,
  ]);

  const amountUnits = useMemo(() => {
    if (!fromToken || amount.trim() === "") {
      return null;
    }
    try {
      return parseUnits(amount.trim(), fromToken.decimals);
    } catch {
      return null;
    }
  }, [amount, fromToken]);

  const balanceKnown =
    fromBalance != null && !fromBalanceLoading && fromBalanceError == null;
  const exceedsBalance =
    balanceKnown && amountUnits != null && amountUnits > fromBalance;

  const parsedAmount =
    balanceKnown && amountUnits != null && amountUnits > 0n && !exceedsBalance
      ? amountUnits
      : null;

  const amountError =
    amount.trim() !== "" && amountUnits === null
      ? "Enter a valid amount."
      : null;

  useEffect(() => {
    if (
      completedSwap != null ||
      !fromToken ||
      fromBalance == null ||
      amount.trim() === ""
    ) {
      return;
    }
    try {
      if (parseUnits(amount.trim(), fromToken.decimals) <= fromBalance) return;
      setAmount(formatUnits(fromBalance, fromToken.decimals));
    } catch {
      // Leave partial input in place.
    }
  }, [amount, completedSwap, fromBalance, fromToken]);

  const { quote, quoting, quoteError, refreshQuote, clearQuote, inputsValid } =
    useDebouncedLifiQuote({
      account,
      selectedChainId,
      fromTokenAddress,
      toTokenAddress,
      parsedAmount,
      enabled:
        ready &&
        Boolean(account) &&
        !needsNetworkSwitch &&
        completedSwap == null,
    });

  const receiveAmount =
    quote != null
      ? formatTokenAmount(
          quote.estimate.toAmount,
          quote.action.toToken.decimals,
        )
      : null;
  const minReceiveAmount =
    quote != null
      ? formatTokenAmount(
          quote.estimate.toAmountMin,
          quote.action.toToken.decimals,
        )
      : null;

  const clearSwapFeedback = () => {
    setSwapError(null);
    setCompletedSwap(null);
  };

  const switchWalletToSelectedChain = async () => {
    const provider = getEthereumProvider();
    if (!provider) {
      return;
    }

    setSwitchingNetwork(true);
    setNetworkSwitchError(null);

    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: EVMChainId(selectedChainId as `0x${string}`) }],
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

  const handleChainChange = (nextChainId: string) => {
    setSelectedChainId(nextChainId);
    clearQuote();
    clearSwapFeedback();
    setNetworkSwitchError(null);

    const provider = getEthereumProvider();
    if (!provider) {
      return;
    }

    void (async () => {
      setSwitchingNetwork(true);
      try {
        await provider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: EVMChainId(nextChainId as `0x${string}`) }],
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
    })();
  };

  const handleFromTokenChange = (address: string) => {
    setFromTokenAddress(address);
    setFromBalance(null);
    setFromBalanceError(null);
    clearQuote();
    clearSwapFeedback();
  };

  const handleToTokenChange = (address: string) => {
    setToTokenAddress(address);
    clearQuote();
    clearSwapFeedback();
  };

  const handleAmountChange = (value: string) => {
    if (fromToken && fromBalance != null && value.trim() !== "") {
      try {
        if (parseUnits(value.trim(), fromToken.decimals) > fromBalance) {
          return;
        }
      } catch {
        // Keep partial input such as "1." while the user is still typing.
      }
    }
    setAmount(value);
    clearQuote();
    clearSwapFeedback();
  };

  const handleMax = () => {
    if (!fromToken || fromBalance == null || fromBalance === 0n) return;
    setAmount(formatUnits(fromBalance, fromToken.decimals));
    clearQuote();
    clearSwapFeedback();
  };

  const handleNewSwap = () => {
    clearSwapFeedback();
    clearQuote();
    setAmount("");
  };

  const handleExchange = () => {
    const provider = getEthereumProvider();
    if (!provider || !account) {
      return;
    }

    if (needsNetworkSwitch) {
      setSwapError("Switch your wallet to the swap network before exchanging.");
      return;
    }

    setSwapping(true);
    clearSwapFeedback();

    void (async () => {
      try {
        const activeQuote = quote ?? (await refreshQuote());
        if (!activeQuote) {
          throw new Error("No quote available. Check amount and tokens.");
        }

        if (
          toToken &&
          swapDestinationNeedsTracking(selectedChainId, toToken)
        ) {
          const added = await onSwapDestinationReceived?.({
            chainId: selectedChainId,
            assetAddress: toToken.address,
            iconUrl:
              toToken.trackIconUrl ??
              (toToken.logoURI.startsWith("https://")
                ? toToken.logoURI
                : undefined),
          });
          if (added === false) return;
        }

        const result = await executeLifiSwap({
          provider,
          account,
          quote: activeQuote,
        });

        const explorerBase = chainMeta?.blockExplorerUrl;
        setCompletedSwap({
          swapHash: result.swapHash,
          explorerUrl:
            explorerBase != null
              ? `${explorerBase}/tx/${result.swapHash}`
              : null,
        });
        setAmount("");
        clearQuote();
        setBalanceRefresh((value) => value + 1);
      } catch (error) {
        setSwapError(
          error instanceof Error ? error.message : "Swap failed.",
        );
      } finally {
        setSwapping(false);
      }
    })();
  };

  const exchangeDisabled =
    needsNetworkSwitch ||
    !inputsValid ||
    quoting ||
    swapping ||
    quote == null ||
    completedSwap != null;

  const swapFormDisabled = needsNetworkSwitch || switchingNetwork || swapping;

  if (!ready) {
    return (
      <p className="text-muted-foreground text-sm">Connecting to wallet…</p>
    );
  }

  if (!account) {
    return (
      <p className="text-muted-foreground text-sm">
        Connect your wallet above to swap tokens.
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 [overflow-anchor:none]">
      {needsNetworkSwitch && targetChainMeta ? (
        <SwapNetworkPrompt
          currentNetworkLabel={networkLabel(chainId)}
          targetNetworkLabel={targetChainMeta.label}
          switching={switchingNetwork}
          error={networkSwitchError}
          onSwitch={() => {
            void switchWalletToSelectedChain();
          }}
        />
      ) : null}

      <ExchangeCard
        headerActions={
          <SwapSettingsPopover
            selectedChainId={selectedChainId}
            disabled={swapFormDisabled}
            onChainChange={handleChainChange}
          />
        }
      >
        <div
          className={
            needsNetworkSwitch ? "pointer-events-none opacity-50" : undefined
          }
          aria-hidden={needsNetworkSwitch}
        >
        <div className="flex items-stretch gap-1">
          <TokenPicker
            label="From"
            token={fromToken}
            tokens={chainTokens}
            chainLogo={chainLogo}
            disabled={swapFormDisabled}
            onSelect={handleFromTokenChange}
          />
          <TokenPicker
            label="To"
            token={toToken}
            tokens={chainTokens}
            chainLogo={chainLogo}
            disabled={swapFormDisabled}
            onSelect={handleToTokenChange}
          />
        </div>

        <SwapAmountField
          token={fromToken}
          amount={amount}
          amountError={amountError}
          balanceLabel={
            fromToken && fromBalance != null
              ? `${formatUnits(fromBalance, fromToken.decimals)} ${fromToken.symbol}`
              : null
          }
          balanceLoading={fromBalanceLoading}
          balanceError={fromBalanceError}
          maxDisabled={fromBalance == null || fromBalance === 0n}
          disabled={swapFormDisabled}
          onAmountChange={handleAmountChange}
          onMax={handleMax}
        />

        <SwapReceivePreview
          quoting={quoting && completedSwap == null && !needsNetworkSwitch}
          quoteError={completedSwap == null && !needsNetworkSwitch ? quoteError : null}
          receiveAmount={receiveAmount}
          receiveSymbol={quote?.action.toToken.symbol ?? toToken?.symbol ?? null}
          minReceiveAmount={minReceiveAmount}
          routeTool={quote?.tool}
        />
        </div>

        {completedSwap ? (
          <SwapSuccessBanner
            swapHash={completedSwap.swapHash}
            explorerUrl={completedSwap.explorerUrl}
            explorerLabel={explorerLabelForChain(chainMeta?.label)}
            onDismiss={handleNewSwap}
          />
        ) : null}

        {swapError ? <SwapErrorBanner message={swapError} /> : null}

        {!completedSwap ? (
          <button
            type="button"
            disabled={exchangeDisabled}
            onClick={handleExchange}
            className="h-12 w-full rounded-xl bg-[#2563eb] text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {swapping ? "Exchanging…" : quoting ? "Fetching quote…" : "Exchange"}
          </button>
        ) : null}
      </ExchangeCard>

      <p className="max-w-[420px] text-center text-xs leading-relaxed text-neutral-500">
        Same-chain swaps on the mainnets listed in the network settings.
        Routes depend on LI.FI network support. Transactions are signed and
        sent through the 1Shot wallet with gas abstraction.
      </p>
    </div>
  );
}
