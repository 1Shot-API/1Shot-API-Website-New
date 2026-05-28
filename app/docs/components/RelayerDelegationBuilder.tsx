"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { erc7715ProviderActions } from "@metamask/smart-accounts-kit/actions";
import { decodeDelegations } from "@metamask/smart-accounts-kit/utils";
import {
  createWalletClient,
  custom,
  getAddress,
} from "viem";
import type { Address } from "viem";
import { CopyCommandRow } from "./CopyCommandRow";
import { ChainSelector, type ChainSelectorOption } from "./ChainSelector";
import { RelayerBundlePlanNote } from "./RelayerBundlePlanNote";
import {
  buildEstimateBodyFromSend,
  RELAYER_ESTIMATE_BODY_EVENT,
  RELAYER_ESTIMATE_BODY_STORAGE_KEY,
} from "./RelayerEstimateCommandRow";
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

const RELAYER_URL_PROD = "https://relayer.1shotapi.com/relayers";
const RELAYER_URL_DEV = "https://relayer.1shotapi.dev/relayers";
const TESTNET_CHAIN_IDS = new Set(["11155111", "84532"]);
const RELAYER_STATUS_URL_STORAGE_KEY = "relayerStatusLookup:lastUrl";
const RELAYER_STATUS_URL_EVENT = "relayer-status-url-updated";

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

export function RelayerDelegationBuilder() {
  const [chainId, setChainId] = useState("1");
  const [tokens, setTokens] = useState<CapabilityToken[]>([]);
  const [capabilities, setCapabilities] = useState<ChainCapabilities | null>(null);
  const [tokenAddress, setTokenAddress] = useState("");
  const [feeData, setFeeData] = useState<FeeData | null>(null);
  const [targetAddress, setTargetAddress] = useState<Address | null>(null);
  const [amount, setAmount] = useState("0.01");
  const [destination, setDestination] = useState("");
  const [status, setStatus] = useState("Select a chain to load supported tokens.");
  const [curlCommand, setCurlCommand] = useState("");
  const [signWorking, setSignWorking] = useState(false);
  const [tokenOpen, setTokenOpen] = useState(false);
  const tokenMenuRef = useRef<HTMLDivElement | null>(null);

  const {
    walletAddress,
    accountMismatch,
    isConnected,
    working: connectWorking,
    onConnect,
    getProvider,
  } = useRelayerMetaMaskWallet({
    chainId,
    onStatus: setStatus,
  });

  const working = connectWorking || signWorking;

  const relayerUrl = useMemo(() => relayerUrlForChain(chainId), [chainId]);
  const selectedChain =
    CHAIN_OPTIONS.find((option) => option.id === chainId) ?? CHAIN_OPTIONS[0];
  const selectedToken = tokens.find(
    (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
  );

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (tokenMenuRef.current && !tokenMenuRef.current.contains(target)) {
        setTokenOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setTokens([]);
    setTokenAddress("");
    setCapabilities(null);
    setFeeData(null);
    setTargetAddress(null);
    setCurlCommand("");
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
          setStatus("Connected chain capabilities loaded.");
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
  }, [chainId, relayerUrl, isConnected]);

  useEffect(() => {
    if (!tokenAddress) {
      setFeeData(null);
      setTargetAddress(null);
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
  }, [chainId, tokenAddress, relayerUrl, capabilities?.targetAddress]);

  const onSignDelegation = async () => {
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

      // Mirror the working MetaMask extension flow from the 7715 testbed:
      // request execution permissions from the extension, then decode to delegations.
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
      const context = granted[0]?.context;
      if (!context) {
        throw new Error("No permission context returned from wallet.");
      }
      const decoded = decodeDelegations(context);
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

      const sendBody = {
        jsonrpc: "2.0" as const,
        id: 1,
        method: "relayer_send7710Transaction",
        params: {
          chainId,
          ...(feeData.context ? { context: feeData.context } : {}),
          transactions: [
            {
              permissionContext: decoded.map((delegation) => toRelayerJson(delegation)),
              executions,
            },
          ],
        },
      };

      const { method, params } = buildEstimateBodyFromSend(sendBody);
      const estimateBody = {
        jsonrpc: "2.0" as const,
        id: 1,
        method,
        params,
      };

      setCurlCommand(buildCurl(relayerUrl, sendBody));
      if (typeof window !== "undefined") {
        const statusPayload = JSON.stringify({ url: relayerUrl, chainId });
        window.localStorage.setItem(RELAYER_STATUS_URL_STORAGE_KEY, statusPayload);
        window.dispatchEvent(
          new CustomEvent(RELAYER_STATUS_URL_EVENT, {
            detail: { url: relayerUrl, chainId },
          }),
        );
        window.localStorage.setItem(
          RELAYER_ESTIMATE_BODY_STORAGE_KEY,
          JSON.stringify({ url: relayerUrl, body: estimateBody }),
        );
        window.dispatchEvent(new CustomEvent(RELAYER_ESTIMATE_BODY_EVENT));
      }
      setStatus(`Delegation signed from ${walletAddress}.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Signing failed.";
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
        Example: One-time Gas Abstracted Token Send
      </h3>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onConnect}
          disabled={working}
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
        {isConnected && targetAddress ? (
          <button
            type="button"
            onClick={onSignDelegation}
            disabled={working || accountMismatch || !destination.trim()}
            className="rounded-lg bg-[#239aaa] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d7f8d] disabled:opacity-60"
          >
            {signWorking ? "Signing..." : "Sign Delegation"}
          </button>
        ) : null}
      </div>
      {accountMismatch && walletAddress ? (
        <p className="text-xs text-amber-700">
          MetaMask active account differs from connected account ({formatShortAddress(walletAddress)}).
          Switch accounts in MetaMask or click Reconnect.
        </p>
      ) : null}
      {isConnected && targetAddress && !destination.trim() && !accountMismatch ? (
        <p className="text-xs text-amber-700">
          Enter a destination address to enable signing.
        </p>
      ) : null}

      <div className="grid gap-3 md:grid-cols-[1fr_1fr_180px]">
        <ChainSelector value={chainId} options={CHAIN_OPTIONS} onChange={setChainId} />
        <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Token Selector
          <div className="relative" ref={tokenMenuRef}>
            <button
              type="button"
              disabled={!tokens.length}
              onClick={() => setTokenOpen((open) => !open)}
              className="flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 disabled:opacity-60"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                {selectedToken ? (
                  <>
                    {tokenLogoForSymbol(selectedToken.symbol) ? (
                      <img
                        src={tokenLogoForSymbol(selectedToken.symbol) ?? ""}
                        alt={selectedToken.symbol ?? "Token"}
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px] rounded-full object-cover"
                      />
                    ) : (
                      <span className="inline-block h-[18px] w-[18px] rounded-full bg-slate-200" />
                    )}
                    <span className="truncate">{selectedToken.symbol ?? selectedToken.address}</span>
                  </>
                ) : (
                  <span className="text-slate-500">No tokens</span>
                )}
              </span>
              <span className="text-slate-500">▾</span>
            </button>
            {tokenOpen && tokens.length ? (
              <div className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                {tokens.map((token) => (
                  <button
                    key={token.address}
                    type="button"
                    onClick={() => {
                      setTokenAddress(token.address);
                      setTokenOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-slate-800 hover:bg-slate-100"
                  >
                    {tokenLogoForSymbol(token.symbol) ? (
                      <img
                        src={tokenLogoForSymbol(token.symbol) ?? ""}
                        alt={token.symbol ?? "Token"}
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px] rounded-full object-cover"
                      />
                    ) : (
                      <span className="inline-block h-[18px] w-[18px] rounded-full bg-slate-200" />
                    )}
                    <span>{token.symbol ?? token.address}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </label>
        <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Amount
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
          />
        </label>
      </div>

      <label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Destination Address
        <input
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          placeholder="0x..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
        />
      </label>

      <RelayerBundlePlanNote
        targetAddress={targetAddress}
        feeData={feeData}
        capabilities={capabilities}
        tokenAddress={tokenAddress}
        tokenDecimalsRaw={selectedToken?.decimals}
        amount={amount}
        destination={destination}
      />

      <p className="min-w-0 max-w-full break-all text-sm text-slate-600">{status}</p>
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

      {curlCommand ? (
        <CopyCommandRow label="Gas relay transaction" command={curlCommand} />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-400">
          <p className="text-[11px] uppercase tracking-wider text-slate-500">Gas relay transaction</p>
          <code className="mt-2 block text-sm">Curl -X POST ...</code>
        </div>
      )}
    </section>
  );
}
