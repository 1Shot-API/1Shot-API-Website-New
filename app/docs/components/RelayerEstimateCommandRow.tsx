"use client";

import { useEffect, useMemo, useState } from "react";
import { erc7715ProviderActions } from "@metamask/smart-accounts-kit/actions";
import { decodeDelegations } from "@metamask/smart-accounts-kit/utils";
import {
  createWalletClient,
  custom,
  getAddress,
} from "viem";
import type { Address } from "viem";
import { CopyCommandRow } from "./CopyCommandRow";
import { CopyableTruncatedText } from "./CopyableTruncatedText";
import { ChainSelector, type ChainSelectorOption } from "./ChainSelector";
import { TokenSelector, type TokenSelectorOption } from "./TokenSelector";
import { RelayerBundlePlanNote } from "./RelayerBundlePlanNote";
import {
  buildFeeAndWorkExecutions,
  parseRelayerMinFee,
  parseUserTokenAmount,
  resolveFeeCollector,
  toRelayerJson,
  tokenDecimals,
  type ChainCapabilities,
  type CapabilityToken,
  type FeeData,
} from "./relayerBundleUtils";
import {
  assertActiveAccountMatches,
  assertDelegationDelegator,
  formatShortAddress,
} from "./relayerWalletUtils";
import { useRelayerMetaMaskWallet } from "./useRelayerMetaMaskWallet";

export const RELAYER_ESTIMATE_BODY_STORAGE_KEY = "relayerEstimateCommand:lastBody";
export const RELAYER_ESTIMATE_BODY_EVENT = "relayer-estimate-body-updated";

const RELAYER_URL_PROD = "https://relayer.1shotapi.com/relayers";
const RELAYER_URL_DEV = "https://relayer.1shotapi.dev/relayers";
const TESTNET_CHAIN_IDS = new Set(["11155111", "84532"]);

const CHAIN_OPTIONS: ChainSelectorOption[] = [
  { id: "1", label: "Ethereum", logo: "/images/logos/networks/ethereum-eth-logo.png" },
  { id: "59144", label: "Linea", logo: "/images/logos/networks/linea-logo.png" },
  { id: "42161", label: "Arbitrum", logo: "/images/logos/networks/arbitrum-logo.png" },
  { id: "10", label: "Optimism", logo: "/images/logos/networks/optimism-logo.png" },
  { id: "56", label: "BSC", logo: "/images/logos/networks/binance-logo.png" },
  { id: "8453", label: "Base", logo: "/images/logos/networks/coinbase-base-logo.png" },
  { id: "137", label: "Polygon", logo: "/images/logos/networks/polygon-logo.png" },
  { id: "146", label: "Sonic", logo: "/images/logos/networks/Sonic-logo.jpg" },
  { id: "143", label: "Monad", logo: "/images/logos/networks/monad-logo.png" },
  { id: "11155111", label: "Sepolia", logo: "/images/logos/networks/ethereum-eth-logo.png" },
  { id: "84532", label: "Base Sepolia", logo: "/images/logos/networks/coinbase-base-logo.png" },
];

type EstimateMode = "single" | "multichain";

type EstimateResult = {
  success: boolean;
  requiredPaymentAmount?: string;
  gasUsed?: Record<string, string>;
  context?: string;
  contextByChainId?: Record<string, string>;
  error?: string;
  paymentTokenAddress?: string;
};

function relayerUrlForChain(chainId: string): string {
  return TESTNET_CHAIN_IDS.has(chainId) ? RELAYER_URL_DEV : RELAYER_URL_PROD;
}

async function rpc<T>(url: string, method: string, params: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = (await res.json()) as { result?: T; error?: { message: string } };
  if (!res.ok || json.error || json.result === undefined) {
    throw new Error(json.error?.message ?? `HTTP ${res.status}`);
  }
  return json.result;
}

function buildCurl(url: string, body: unknown): string {
  const payload = JSON.stringify(body).replace(/'/g, "'\\''");
  return `curl -X POST "${url}" -H "Content-Type: application/json" -d '${payload}' | jq`;
}

function tokenLogoForSymbol(symbol?: string): string | null {
  const normalized = symbol?.toUpperCase();
  if (normalized === "USDC") return "/images/logos/tokens/CircleUSDC.svg";
  if (normalized === "USDT") return "/images/logos/tokens/tetherUSD.svg";
  if (normalized === "USDG") return "/images/logos/tokens/GlobalDollarUSDG.svg";
  if (normalized === "MUSD") return "/images/logos/tokens/mUSD-icon.svg";
  return null;
}

export function buildEstimateBodyFromSend(sendBody: {
  method: string;
  params: Record<string, unknown> | Array<Record<string, unknown>>;
}): { method: string; params: Record<string, unknown> | Array<Record<string, unknown>> } {
  const stripContext = (param: Record<string, unknown>) => {
    const { context: _context, ...rest } = param;
    return rest;
  };

  if (Array.isArray(sendBody.params)) {
    return {
      method: "relayer_estimate7710TransactionMultichain",
      params: sendBody.params.map(stripContext),
    };
  }

  return {
    method: "relayer_estimate7710Transaction",
    params: stripContext(sendBody.params),
  };
}

export function RelayerEstimateCommandRow() {
  const [mode, setMode] = useState<EstimateMode>("single");
  const [chainId, setChainId] = useState("8453");
  const [workChainId, setWorkChainId] = useState("84532");
  const [tokens, setTokens] = useState<CapabilityToken[]>([]);
  const [capabilities, setCapabilities] = useState<ChainCapabilities | null>(null);
  const [tokenAddress, setTokenAddress] = useState("");
  const [feeData, setFeeData] = useState<FeeData | null>(null);
  const [targetAddress, setTargetAddress] = useState<Address | null>(null);
  const [amount, setAmount] = useState("0.01");
  const [destination, setDestination] = useState("");
  const [curlCommand, setCurlCommand] = useState("");
  const [estimateResult, setEstimateResult] = useState<EstimateResult | null>(null);
  const [signWorking, setSignWorking] = useState(false);
  const [status, setStatus] = useState("Select a chain to load supported tokens.");

  const {
    walletAddress,
    accountMismatch,
    isConnected,
    working: connectWorking,
    onConnect,
    getProvider,
  } = useRelayerMetaMaskWallet({
    chainId: mode === "single" ? chainId : undefined,
    onStatus: setStatus,
  });

  const working = connectWorking || signWorking;

  const activeChainId = mode === "single" ? chainId : chainId;
  const relayerUrl = useMemo(() => relayerUrlForChain(activeChainId), [activeChainId]);

  const tokenOptions = useMemo<TokenSelectorOption[]>(
    () =>
      tokens.map((token) => ({
        id: token.address,
        label: token.symbol ?? token.address,
        logo: tokenLogoForSymbol(token.symbol),
      })),
    [tokens],
  );
  const selectedToken = tokens.find(
    (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
  );

  useEffect(() => {
    if (mode === "multichain") {
      setCurlCommand("");
      setEstimateResult(null);
      setStatus("Multichain estimate signing is not yet supported in this widget. Use single-chain mode.");
      return;
    }

    let cancelled = false;
    setTokens([]);
    setTokenAddress("");
    setCapabilities(null);
    setFeeData(null);
    setTargetAddress(null);
    setCurlCommand("");
    setEstimateResult(null);
    (async () => {
      try {
        const caps = await rpc<Record<string, ChainCapabilities>>(
          relayerUrl,
          "relayer_getCapabilities",
          [chainId],
        );
        const chainCaps = caps[chainId];
        const nextTokens = chainCaps?.tokens ?? [];
        if (cancelled) return;
        setCapabilities(chainCaps ?? null);
        setTargetAddress(chainCaps?.targetAddress ?? null);
        setTokens(nextTokens);
        const preferred =
          nextTokens.find((token) => token.symbol === "USDC") ??
          nextTokens.find((token) => token.symbol === "USDT") ??
          nextTokens[0];
        if (preferred) setTokenAddress(preferred.address);
        if (!isConnected) {
          setStatus("Chain capabilities loaded.");
        }
      } catch {
        if (!cancelled) {
          setTokens([]);
          setTokenAddress("");
          setStatus("Could not load capabilities for this chain.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chainId, relayerUrl, isConnected, mode]);

  useEffect(() => {
    if (mode === "multichain" || !tokenAddress) {
      setFeeData(null);
      if (mode !== "multichain") setTargetAddress(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const nextFeeData = await rpc<FeeData>(relayerUrl, "relayer_getFeeData", {
          chainId,
          token: tokenAddress,
        });
        if (cancelled) return;
        setFeeData(nextFeeData);
        setTargetAddress(nextFeeData.targetAddress ?? capabilities?.targetAddress ?? null);
      } catch {
        if (!cancelled) {
          setFeeData(null);
          setTargetAddress(capabilities?.targetAddress ?? null);
          setStatus("Could not fetch relayer_getFeeData for selected token.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chainId, tokenAddress, relayerUrl, capabilities?.targetAddress, mode]);

  const handleConnect = async () => {
    if (mode === "multichain") {
      setStatus("Connect is only available in single-chain mode.");
      return;
    }
    await onConnect();
  };

  const onSignAndEstimate = async () => {
    if (mode === "multichain") {
      setStatus("Multichain estimate signing is not yet supported in this widget.");
      return;
    }
    if (!isConnected || !walletAddress) {
      setStatus("Connect wallet first.");
      return;
    }
    if (accountMismatch) {
      setStatus("MetaMask active account differs from connected account. Reconnect or switch accounts.");
      return;
    }
    if (!destination) {
      setStatus("Enter a destination address first.");
      return;
    }
    if (!tokenAddress || !capabilities) {
      setStatus("Select a supported token first.");
      return;
    }
    if (!feeData) {
      setStatus("Fee quote missing. Select token again to refetch relayer_getFeeData.");
      return;
    }
    if (!targetAddress) {
      setStatus("targetAddress not available yet. Re-check network/token.");
      return;
    }

    setSignWorking(true);
    setCurlCommand("");
    setEstimateResult(null);
    try {
      const provider = getProvider();
      await assertActiveAccountMatches(walletAddress, provider);

      const walletClient = createWalletClient({
        account: walletAddress,
        transport: custom(provider as never),
      });
      if (!walletClient.account) {
        throw new Error("Wallet account unavailable after connect.");
      }

      const token = capabilities.tokens.find(
        (item) => item.address.toLowerCase() === tokenAddress.toLowerCase(),
      );
      if (!token) throw new Error("Selected token not found in capabilities.");

      const decimals = tokenDecimals(feeData.token.decimals ?? token.decimals);
      const workAmount = parseUserTokenAmount(amount || "0", decimals);
      const feeAmount = parseRelayerMinFee(feeData.minFee, decimals);
      const feeCollector = resolveFeeCollector(feeData, capabilities);
      const workRecipient = getAddress(destination);
      const maxTransferAmount = workAmount + feeAmount;

      const walletClientWithPermissions = (walletClient as unknown as {
        extend: (arg: unknown) => {
          requestExecutionPermissions: (params: unknown[]) => Promise<Array<{ context?: `0x${string}` }>>;
        };
      }).extend(erc7715ProviderActions());

      const granted = await walletClientWithPermissions.requestExecutionPermissions([
        {
          chainId: Number(chainId),
          to: targetAddress,
          permission: {
            type: "erc20-token-periodic",
            data: {
              tokenAddress: token.address,
              periodAmount: maxTransferAmount,
              periodDuration: 86400,
              justification: "Allow relayer fee payment and user-selected transfer amount.",
            },
            isAdjustmentAllowed: true,
          },
          expiry: Math.floor(Date.now() / 1000) + 3600,
        },
      ]);
      const permissionContext = granted[0]?.context;
      if (!permissionContext) {
        throw new Error("No permission context returned from wallet.");
      }
      const decoded = decodeDelegations(permissionContext);
      if (!Array.isArray(decoded) || decoded.length === 0) {
        throw new Error("No delegations decoded from permission context.");
      }
      assertDelegationDelegator(decoded, walletAddress);

      const executions = buildFeeAndWorkExecutions({
        tokenAddress: token.address,
        feeCollector,
        feeAmount,
        workRecipient,
        workAmount,
      });

      const sendParams = {
        chainId,
        transactions: [
          {
            permissionContext: decoded.map((delegation) => toRelayerJson(delegation)),
            executions,
          },
        ],
      };

      const estimateBody = {
        jsonrpc: "2.0" as const,
        id: 1,
        method: "relayer_estimate7710Transaction" as const,
        params: sendParams,
      };

      setCurlCommand(buildCurl(relayerUrl, estimateBody));

      const result = await rpc<EstimateResult>(
        relayerUrl,
        "relayer_estimate7710Transaction",
        sendParams,
      );
      setEstimateResult(result);

      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          RELAYER_ESTIMATE_BODY_STORAGE_KEY,
          JSON.stringify({ url: relayerUrl, body: estimateBody }),
        );
        window.dispatchEvent(new CustomEvent(RELAYER_ESTIMATE_BODY_EVENT));
      }

      if (result.success) {
        setStatus(
          `Estimate succeeded. Required payment: ${result.requiredPaymentAmount ?? "unknown"} token atoms.`,
        );
      } else {
        setStatus("Estimate failed. See details below.");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Signing or estimate failed.";
      if (
        message.includes("wallet_requestExecutionPermissions") &&
        (message.includes("does not exist") || message.includes("not available"))
      ) {
        setStatus(
          "This wallet does not support EIP-7715 permissions. Please use a wallet with EIP-7715 capabilities.",
        );
      } else {
        setStatus(message);
      }
    } finally {
      setSignWorking(false);
    }
  };

  return (
    <section className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
      <h3 className="font-headline text-base font-bold text-slate-900">
        Example: Estimate Gas Abstracted Token Send
      </h3>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleConnect}
            disabled={working || mode === "multichain"}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-60"
          >
            {connectWorking
              ? "Working..."
              : isConnected
                ? accountMismatch
                  ? "Reconnect"
                  : `Connected · ${formatShortAddress(walletAddress!)}`
                : "Connect"}
          </button>
          {isConnected && targetAddress && mode === "single" ? (
            <button
              type="button"
              onClick={onSignAndEstimate}
              disabled={working || accountMismatch || !destination.trim()}
              className="rounded-lg bg-[#239aaa] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d7f8d] disabled:opacity-60"
            >
              {signWorking ? "Working..." : "Sign & Estimate"}
            </button>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("single")}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
              mode === "single"
                ? "bg-[#239aaa] text-white"
                : "border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            Single-chain
          </button>
          <button
            type="button"
            onClick={() => setMode("multichain")}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
              mode === "multichain"
                ? "bg-[#239aaa] text-white"
                : "border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            Multichain
          </button>
        </div>
      </div>

      {accountMismatch && walletAddress && mode === "single" ? (
        <p className="text-xs text-amber-700">
          MetaMask active account differs from connected account ({formatShortAddress(walletAddress)}).
          Switch accounts in MetaMask or click Reconnect.
        </p>
      ) : null}

      {isConnected && targetAddress && !destination.trim() && mode === "single" && !accountMismatch ? (
        <p className="text-xs text-amber-700">
          Enter a destination address to enable signing.
        </p>
      ) : null}

      {mode === "single" ? (
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_180px]">
          <ChainSelector value={chainId} options={CHAIN_OPTIONS} onChange={setChainId} />
          <TokenSelector
            value={tokenAddress}
            options={tokenOptions}
            onChange={setTokenAddress}
            placeholder={tokens.length ? "Select token" : "Loading tokens..."}
          />
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Amount
            <input
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
            />
          </label>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          <ChainSelector
            value={chainId}
            options={CHAIN_OPTIONS}
            onChange={setChainId}
            label="Fee chain"
          />
          <ChainSelector
            value={workChainId}
            options={CHAIN_OPTIONS}
            onChange={setWorkChainId}
            label="Work chain"
          />
        </div>
      )}

      {mode === "single" ? (
        <label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Destination Address
          <input
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="0x..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
          />
        </label>
      ) : null}

      {mode === "single" ? (
        <RelayerBundlePlanNote
          targetAddress={targetAddress}
          feeData={feeData}
          capabilities={capabilities}
          tokenAddress={tokenAddress}
          tokenDecimalsRaw={selectedToken?.decimals}
          amount={amount}
          destination={destination}
        />
      ) : null}

      <p className="min-w-0 max-w-full break-all text-sm text-slate-600">{status}</p>
      {mode === "single" ? (
        <p className="min-w-0 max-w-full break-all text-xs text-slate-500">
          Relayer endpoint: <code>{relayerUrl}</code>
          {feeData?.gasPrice ? (
            <>
              {" "}
              · Current <code>gasPrice</code>: <code>{feeData.gasPrice}</code>
            </>
          ) : null}
          {targetAddress ? (
            <>
              {" "}
              · Delegation <code>to</code>: <code>{targetAddress}</code>
            </>
          ) : null}
          {feeData?.feeCollector ? (
            <>
              {" "}
              · Fee payment <code>to</code>: <code>{feeData.feeCollector}</code>
            </>
          ) : null}
        </p>
      ) : null}

      {estimateResult && !estimateResult.success ? (
        <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-red-200 bg-red-50/60 p-4">
          <CopyableTruncatedText
            label="Estimate failed"
            text={estimateResult.error ?? "Unknown error"}
          />
        </div>
      ) : null}

      {curlCommand ? (
        <CopyCommandRow label="Estimate transaction fee" command={curlCommand} />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-400">
          <p className="text-[11px] uppercase tracking-wider text-slate-500">
            Estimate transaction fee
          </p>
          <code className="mt-2 block text-sm">
            Connect, sign a delegation, and run estimate to generate the curl command.
          </code>
        </div>
      )}
    </section>
  );
}
