"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { erc7715ProviderActions } from "@metamask/smart-accounts-kit/actions";
import { decodeDelegations } from "@metamask/smart-accounts-kit/utils";
import {
  createWalletClient,
  custom,
  encodeFunctionData,
  erc20Abi,
  getAddress,
  parseUnits,
} from "viem";
import type { Address } from "viem";
import { CopyCommandRow } from "./CopyCommandRow";

const RELAYER_URL_PROD = "https://relayer.1shotapi.com/relayers";
const RELAYER_URL_DEV = "https://relayer.1shotapi.dev/relayers";
const TESTNET_CHAIN_IDS = new Set(["11155111", "84532"]);
const RELAYER_STATUS_URL_STORAGE_KEY = "relayerStatusLookup:lastUrl";
const RELAYER_STATUS_URL_EVENT = "relayer-status-url-updated";

type ChainOption = {
  id: string;
  label: string;
  logo: string;
};

const CHAIN_OPTIONS: ChainOption[] = [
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

type CapabilityToken = {
  address: Address;
  symbol?: string;
  decimals: number | string;
};

type ChainCapabilities = {
  feeCollector: Address;
  targetAddress: Address;
  tokens: CapabilityToken[];
};

type FeeData = {
  minFee: string;
  gasPrice: `0x${string}`;
  targetAddress?: Address;
  context?: string;
  token: { address: Address; decimals: number | string };
};

function toRelayerJson(value: unknown): unknown {
  if (value === null || value === undefined) return value;
  if (typeof value === "bigint") return `0x${value.toString(16)}`;
  if (value instanceof Uint8Array) return bytesToHex(value);
  if (Array.isArray(value)) return value.map(toRelayerJson);
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = toRelayerJson(v);
    return out;
  }
  return value;
}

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

function toTokenAtoms(value: string, decimals: number): bigint {
  const normalized = value.trim();
  if (!normalized) return 0n;
  if (normalized.startsWith("0x")) return BigInt(normalized);
  if (normalized.includes(".")) return parseUnits(normalized, decimals);
  return BigInt(normalized);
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
  const [walletAddress, setWalletAddress] = useState<Address | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [tokens, setTokens] = useState<CapabilityToken[]>([]);
  const [capabilities, setCapabilities] = useState<ChainCapabilities | null>(null);
  const [tokenAddress, setTokenAddress] = useState("");
  const [feeData, setFeeData] = useState<FeeData | null>(null);
  const [targetAddress, setTargetAddress] = useState<Address | null>(null);
  const [amount, setAmount] = useState("0.01");
  const [destination, setDestination] = useState("");
  const [status, setStatus] = useState("Select a chain to load supported tokens.");
  const [curlCommand, setCurlCommand] = useState("");
  const [working, setWorking] = useState(false);
  const [networkOpen, setNetworkOpen] = useState(false);
  const [tokenOpen, setTokenOpen] = useState(false);
  const networkMenuRef = useRef<HTMLDivElement | null>(null);
  const tokenMenuRef = useRef<HTMLDivElement | null>(null);

  const relayerUrl = useMemo(() => relayerUrlForChain(chainId), [chainId]);
  const selectedChain =
    CHAIN_OPTIONS.find((option) => option.id === chainId) ?? CHAIN_OPTIONS[0];
  const selectedToken = tokens.find(
    (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
  );

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (networkMenuRef.current && !networkMenuRef.current.contains(target)) {
        setNetworkOpen(false);
      }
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

  const onConnect = async () => {
    if (typeof window === "undefined" || !(window as Window & { ethereum?: unknown }).ethereum) {
      setStatus("MetaMask extension not detected.");
      return;
    }

    setWorking(true);
    try {
      const provider = (window as Window & {
        ethereum?: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> };
      }).ethereum;
      if (!provider) throw new Error("MetaMask provider unavailable.");

      const requested = await provider.request({ method: "eth_requestAccounts" });
      const requestedAccounts = Array.isArray(requested) ? requested : [];
      if (!requestedAccounts.length) throw new Error("No MetaMask account authorized.");
      const connectedAddress = getAddress(String(requestedAccounts[0]));
      setWalletAddress(connectedAddress);
      setIsConnected(true);

      try {
        await provider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: `0x${Number(chainId).toString(16)}` }],
        });
      } catch {
        // Non-fatal: user may stay on a different chain while still signing locally.
      }

      if (!targetAddress) {
        setStatus(
          `Wallet connected (${connectedAddress}). Waiting for relayer targetAddress/capabilities.`,
        );
      } else {
        setStatus(`Wallet connected (${connectedAddress}). Ready to sign delegation.`);
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Wallet connection failed.");
    } finally {
      setWorking(false);
    }
  };

  const onSignDelegation = async () => {
    if (!isConnected || !walletAddress) {
      setStatus("Connect wallet first.");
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
    if (typeof window === "undefined" || !(window as Window & { ethereum?: unknown }).ethereum) {
      setStatus("MetaMask extension not detected.");
      return;
    }

    setWorking(true);
    try {
      const provider = (window as Window & {
        ethereum?: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> };
      }).ethereum;
      if (!provider) throw new Error("MetaMask provider unavailable.");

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

      const tokenDecimals =
        typeof token.decimals === "string" ? Number.parseInt(token.decimals, 10) : token.decimals;
      const transferAmount = toTokenAtoms(amount || "0", tokenDecimals);
      const feeAmount = toTokenAtoms(feeData.minFee, tokenDecimals);
      const maxTransferAmount = transferAmount + feeAmount;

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
              justification: "Allow fee transfer and user-selected transfer amount.",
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

      const feeCallData = encodeFunctionData({
        abi: erc20Abi,
        functionName: "transfer",
        args: [capabilities.feeCollector, feeAmount],
      });
      const workCallData = encodeFunctionData({
        abi: erc20Abi,
        functionName: "transfer",
        args: [getAddress(destination), transferAmount],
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
              executions: [
                { target: token.address, value: "0", data: feeCallData },
                { target: token.address, value: "0", data: workCallData },
              ],
            },
          ],
        },
      };

      setCurlCommand(buildCurl(relayerUrl, sendBody));
      if (typeof window !== "undefined") {
        const payload = JSON.stringify({ url: relayerUrl, chainId });
        window.localStorage.setItem(RELAYER_STATUS_URL_STORAGE_KEY, payload);
        window.dispatchEvent(
          new CustomEvent(RELAYER_STATUS_URL_EVENT, {
            detail: { url: relayerUrl, chainId },
          }),
        );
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
      setWorking(false);
    }
  };

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onConnect}
          disabled={working}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-60"
        >
          {working ? "Working..." : isConnected ? "Connected" : "Connect"}
        </button>
        {isConnected && targetAddress ? (
          <button
            type="button"
            onClick={onSignDelegation}
            disabled={working || !destination.trim()}
            className="rounded-lg bg-[#239aaa] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d7f8d] disabled:opacity-60"
          >
            {working ? "Signing..." : "Sign Delegation"}
          </button>
        ) : null}
      </div>
      {isConnected && targetAddress && !destination.trim() ? (
        <p className="text-xs text-amber-700">
          Enter a destination address to enable signing.
        </p>
      ) : null}

      <div className="grid gap-3 md:grid-cols-[1fr_1fr_180px]">
        <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Chain Selector
          <div className="relative" ref={networkMenuRef}>
            <button
              type="button"
              onClick={() => setNetworkOpen((open) => !open)}
              className="flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <img
                  src={selectedChain.logo}
                  alt={selectedChain.label}
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] rounded-full object-cover"
                />
                <span className="truncate">
                  {selectedChain.label} ({selectedChain.id})
                </span>
              </span>
              <span className="text-slate-500">▾</span>
            </button>
            {networkOpen ? (
              <div className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                {CHAIN_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setChainId(option.id);
                      setNetworkOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-slate-800 hover:bg-slate-100"
                  >
                    <img
                      src={option.logo}
                      alt={option.label}
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] rounded-full object-cover"
                    />
                    <span>
                      {option.label} ({option.id})
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </label>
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

      <p className="text-sm text-slate-600">{status}</p>
      <p className="text-xs text-slate-500">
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
