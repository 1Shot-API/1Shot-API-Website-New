"use client";

import type { EIP1193Provider } from "@1shotapi/ows-provider";
import { EVMChainId } from "@1shotapi/ows-types";
import type { PaymentRequired } from "@x402/core/types";
import { ArrowRightLeft } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_X402_DEMO_URL } from "../constants/x402Demo";
import {
  ensureWalletAccount,
  fetchViaProxy,
  formatPaymentRequired,
  jsonSafeStringify,
  parsePaymentRequired,
  paymentRequiredSupportsWallet,
  purchaseViaProxy,
  type IX402PaymentSummary,
  type IX402PurchaseResult,
} from "../lib/x402Playground";
import { hostChainMeta } from "./WalletActions";
import { X402ResponseModal } from "./X402ResponseModal";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function PaymentSummaryCard({ summaries }: { summaries: IX402PaymentSummary[] }) {
  return (
    <div className="flex flex-col gap-3">
      {summaries.map((summary, index) => (
        <div
          key={`${summary.network}-${summary.asset}-${index}`}
          className={`rounded-lg border p-3 ${
            summary.supported
              ? "border-border bg-muted/40"
              : "border-amber-200 bg-amber-50"
          }`}
        >
          <dl className="grid gap-1.5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Scheme</dt>
              <dd className="font-mono text-xs">{summary.scheme}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Network</dt>
              <dd>{summary.networkLabel}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Amount</dt>
              <dd className="font-mono text-xs">
                {summary.amountFormatted ?? summary.amount}
                {summary.amountFormatted ? " (atomic: " + summary.amount + ")" : ""}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Asset</dt>
              <dd className="max-w-[14rem] truncate font-mono text-xs">
                {summary.asset}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Pay to</dt>
              <dd className="max-w-[14rem] truncate font-mono text-xs">
                {summary.payTo}
              </dd>
            </div>
            {summary.assetTransferMethod ? (
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Transfer method</dt>
                <dd className="font-mono text-xs">{summary.assetTransferMethod}</dd>
              </div>
            ) : null}
          </dl>
          {summary.unsupportedReason ? (
            <p className="mt-2 text-xs text-amber-900">{summary.unsupportedReason}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function X402NetworkPrompt({
  currentNetworkLabel,
  targetNetworkLabel,
  switching,
  error,
  onSwitch,
}: {
  currentNetworkLabel: string;
  targetNetworkLabel: string;
  switching: boolean;
  error: string | null;
  onSwitch: () => void;
}) {
  return (
    <div
      role="alertdialog"
      aria-labelledby="x402-network-prompt-title"
      aria-describedby="x402-network-prompt-description"
      className="rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <ArrowRightLeft className="size-5" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <h3
            id="x402-network-prompt-title"
            className="text-sm font-semibold text-amber-950"
          >
            Switch network to pay
          </h3>
          <p
            id="x402-network-prompt-description"
            className="mt-1 text-sm leading-relaxed text-amber-900/80"
          >
            Your wallet is on <strong>{currentNetworkLabel}</strong>. This
            resource requires <strong>{targetNetworkLabel}</strong>.
          </p>
          {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
          <Button
            type="button"
            className="mt-3 bg-amber-700 text-white hover:bg-amber-800"
            disabled={switching}
            onClick={onSwitch}
          >
            {switching ? "Switching…" : `Switch to ${targetNetworkLabel}`}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function X402PanelContent({
  ready,
  account,
  chainId,
  getEthereumProvider,
}: {
  ready: boolean;
  account: string | null;
  chainId: string;
  getEthereumProvider: () => EIP1193Provider | null;
}) {
  const [url, setUrl] = useState(DEFAULT_X402_DEMO_URL);
  const [fetching, setFetching] = useState(false);
  const [purchasing, setPurchasing] = useState(false);
  const [switchingNetwork, setSwitchingNetwork] = useState(false);
  const [networkSwitchError, setNetworkSwitchError] = useState<string | null>(
    null,
  );
  const [status, setStatus] = useState<string | null>(null);
  const [statusIsError, setStatusIsError] = useState(false);
  const [paymentRequired, setPaymentRequired] = useState<PaymentRequired | null>(
    null,
  );
  const [summaries, setSummaries] = useState<IX402PaymentSummary[]>([]);
  const [purchaseResult, setPurchaseResult] = useState<IX402PurchaseResult | null>(
    null,
  );
  const [modalOpen, setModalOpen] = useState(false);
  const fetchedUrlRef = useRef<string | null>(null);

  const trimmedUrl = url.trim();
  const urlIsValid = trimmedUrl !== "" && isValidHttpUrl(trimmedUrl);
  const urlError =
    trimmedUrl !== "" && !urlIsValid ? "Enter a valid http or https URL." : null;

  const walletSupport = useMemo(
    () =>
      summaries.length > 0
        ? paymentRequiredSupportsWallet(summaries)
        : { supported: false, reason: null },
    [summaries],
  );

  const targetSummary = useMemo(
    () => summaries.find((summary) => summary.supported) ?? null,
    [summaries],
  );

  const needsNetworkSwitch =
    Boolean(account) &&
    Boolean(targetSummary?.chainIdHex) &&
    chainId.toLowerCase() !== targetSummary!.chainIdHex!.toLowerCase();

  const currentNetworkLabel =
    hostChainMeta(chainId)?.label ?? chainId ?? "your current network";
  const targetNetworkLabel = targetSummary?.networkLabel ?? "the required network";

  useEffect(() => {
    if (fetchedUrlRef.current !== null && fetchedUrlRef.current !== trimmedUrl) {
      setPaymentRequired(null);
      setSummaries([]);
      setPurchaseResult(null);
      setStatus(null);
      setStatusIsError(false);
      setNetworkSwitchError(null);
      fetchedUrlRef.current = null;
    }
  }, [trimmedUrl]);

  useEffect(() => {
    if (!needsNetworkSwitch) {
      setNetworkSwitchError(null);
    }
  }, [needsNetworkSwitch]);

  const fetchDisabled = !ready || fetching || purchasing || !urlIsValid;
  const purchaseDisabled =
    !ready ||
    fetching ||
    purchasing ||
    switchingNetwork ||
    !urlIsValid ||
    !paymentRequired ||
    !account ||
    !walletSupport.supported ||
    needsNetworkSwitch;

  const handleFetch = async () => {
    if (!urlIsValid) {
      return;
    }

    setFetching(true);
    setStatus(null);
    setStatusIsError(false);
    setPaymentRequired(null);
    setSummaries([]);
    setPurchaseResult(null);
    setNetworkSwitchError(null);

    try {
      const proxy = await fetchViaProxy(trimmedUrl);
      const required = parsePaymentRequired(proxy);
      const nextSummaries = formatPaymentRequired(required);
      setPaymentRequired(required);
      setSummaries(nextSummaries);
      fetchedUrlRef.current = trimmedUrl;
      setStatus("Payment requirements loaded.");
    } catch (error) {
      fetchedUrlRef.current = null;
      setStatus(
        error instanceof Error ? error.message : "Failed to fetch payment details.",
      );
      setStatusIsError(true);
    } finally {
      setFetching(false);
    }
  };

  const switchWalletToRequiredChain = async () => {
    const provider = getEthereumProvider();
    const targetChainId = targetSummary?.chainIdHex;
    if (!provider || !targetChainId) {
      return;
    }

    setSwitchingNetwork(true);
    setNetworkSwitchError(null);

    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: EVMChainId(targetChainId as `0x${string}`) }],
      });
    } catch (error) {
      setNetworkSwitchError(
        error instanceof Error ? error.message : "Failed to switch wallet network.",
      );
    } finally {
      setSwitchingNetwork(false);
    }
  };

  const handlePurchase = async () => {
    if (!paymentRequired || !urlIsValid) {
      return;
    }

    const provider = getEthereumProvider();
    if (!provider) {
      setStatus("Wallet provider is not ready.");
      setStatusIsError(true);
      return;
    }

    setPurchasing(true);
    setStatus("Approve the wallet prompt to sign the EIP-3009 authorization…");
    setStatusIsError(false);

    try {
      const activeAccount = await ensureWalletAccount(provider);
      const result = await purchaseViaProxy({
        url: trimmedUrl,
        paymentRequired,
        provider,
        account: activeAccount,
      });
      setPurchaseResult(result);
      setModalOpen(true);
      setStatus("Purchase complete.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Purchase failed.");
      setStatusIsError(true);
    } finally {
      setPurchasing(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 [overflow-anchor:none]">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="x402-url-input">x402-gated URL</Label>
        <Input
          id="x402-url-input"
          className="font-mono text-[0.85rem]"
          spellCheck={false}
          autoComplete="off"
          placeholder="https://api.example.com/paid-endpoint"
          value={url}
          disabled={!ready || fetching || purchasing}
          onChange={(event) => setUrl(event.target.value)}
        />
        {urlError ? (
          <p className="text-destructive text-xs">{urlError}</p>
        ) : (
          <p className="text-muted-foreground text-xs">
            Try the pre-filled CoinGecko BTC price endpoint (live x402, small
            USDC payment). Fetch a 402 challenge, review payment details, then
            sign an EIP-3009 authorization in your wallet. See the{" "}
            <a
              href="https://docs.x402.org/getting-started/quickstart-for-buyers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              x402 buyer quickstart
            </a>
            .
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          className="w-full sm:w-auto"
          disabled={fetchDisabled}
          onClick={() => void handleFetch()}
        >
          {fetching ? "Fetching…" : "Fetch payment details"}
        </Button>
        <Button
          type="button"
          className="w-full border-[#239aaa] bg-[#239aaa] text-white hover:bg-[#1d7f8d] sm:flex-1"
          disabled={purchaseDisabled}
          onClick={() => void handlePurchase()}
        >
          {purchasing ? "Purchasing…" : "Purchase"}
        </Button>
      </div>

      {status ? (
        <p
          role={statusIsError ? "alert" : undefined}
          aria-live={statusIsError ? "assertive" : "polite"}
          className={`text-xs ${statusIsError ? "text-destructive" : "text-muted-foreground"}`}
        >
          {status}
        </p>
      ) : null}

      {summaries.length > 0 && !account ? (
        <p className="text-muted-foreground text-xs">
          Connect your wallet to purchase.
        </p>
      ) : null}

      {needsNetworkSwitch && summaries.length > 0 ? (
        <X402NetworkPrompt
          currentNetworkLabel={currentNetworkLabel}
          targetNetworkLabel={targetNetworkLabel}
          switching={switchingNetwork}
          error={networkSwitchError}
          onSwitch={() => void switchWalletToRequiredChain()}
        />
      ) : null}

      {summaries.length > 0 ? (
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
            Payment details
          </p>
          <PaymentSummaryCard summaries={summaries} />
          {paymentRequired ? (
            <pre className="border-border bg-muted/40 max-h-48 overflow-auto rounded-md border p-3 font-mono text-[0.65rem] break-all whitespace-pre-wrap">
              {jsonSafeStringify(paymentRequired, 2)}
            </pre>
          ) : null}
        </div>
      ) : null}

      <X402ResponseModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        result={purchaseResult}
      />
    </div>
  );
}
