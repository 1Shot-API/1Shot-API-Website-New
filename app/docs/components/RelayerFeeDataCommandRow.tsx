"use client";

import { useEffect, useMemo, useState } from "react";
import { CopyCommandRow } from "./CopyCommandRow";
import { ChainSelector, type ChainSelectorOption } from "./ChainSelector";
import { TokenSelector, type TokenSelectorOption } from "./TokenSelector";

type CapabilityToken = {
  address: string;
  symbol?: string;
};

type ChainCapabilities = {
  tokens: CapabilityToken[];
};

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

function relayerUrlForChain(chainId: string): string {
  return TESTNET_CHAIN_IDS.has(chainId) ? RELAYER_URL_DEV : RELAYER_URL_PROD;
}

function tokenLogoForSymbol(symbol?: string): string | null {
  const normalized = symbol?.toUpperCase();
  if (normalized === "USDC") return "/images/logos/tokens/CircleUSDC.svg";
  if (normalized === "USDT") return "/images/logos/tokens/tetherUSD.svg";
  if (normalized === "USDG") return "/images/logos/tokens/GlobalDollarUSDG.svg";
  if (normalized === "MUSD") return "/images/logos/tokens/mUSD-icon.svg";
  return null;
}

function buildFeeDataCurl(chainId: string, token: string): string {
  return `curl -X POST "https://relayer.1shotapi.com/relayers" -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"relayer_getFeeData","params":{"chainId":"${chainId}","token":"${token}"}}' | jq`;
}

async function rpcCapabilities(chainId: string): Promise<CapabilityToken[]> {
  const res = await fetch(relayerUrlForChain(chainId), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "relayer_getCapabilities",
      params: [chainId],
    }),
  });
  const json = (await res.json()) as {
    result?: Record<string, ChainCapabilities>;
    error?: { message: string };
  };
  if (!res.ok || json.error || !json.result?.[chainId]) {
    throw new Error(json.error?.message ?? `HTTP ${res.status}`);
  }
  return json.result[chainId].tokens ?? [];
}

export function RelayerFeeDataCommandRow() {
  const [chainId, setChainId] = useState("8453");
  const [tokens, setTokens] = useState<CapabilityToken[]>([]);
  const [tokenAddress, setTokenAddress] = useState("");

  useEffect(() => {
    let cancelled = false;
    setTokens([]);
    setTokenAddress("");
    (async () => {
      try {
        const nextTokens = await rpcCapabilities(chainId);
        if (cancelled) return;
        setTokens(nextTokens);
        const preferred =
          nextTokens.find((token) => token.symbol === "USDC") ??
          nextTokens.find((token) => token.symbol === "USDT") ??
          nextTokens[0];
        if (preferred) setTokenAddress(preferred.address);
      } catch {
        if (!cancelled) {
          setTokens([]);
          setTokenAddress("");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chainId]);

  const tokenOptions = useMemo<TokenSelectorOption[]>(
    () =>
      tokens.map((token) => ({
        id: token.address,
        label: token.symbol ?? token.address,
        logo: tokenLogoForSymbol(token.symbol),
      })),
    [tokens],
  );

  const command = useMemo(() => {
    if (!tokenAddress) {
      return `curl -X POST "https://relayer.1shotapi.com/relayers" -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"relayer_getFeeData","params":{"chainId":"${chainId}","token":"<select-token>"}}' | jq`;
    }
    return buildFeeDataCurl(chainId, tokenAddress);
  }, [chainId, tokenAddress]);

  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="grid gap-3 md:grid-cols-2">
        <ChainSelector value={chainId} options={CHAIN_OPTIONS} onChange={setChainId} />
        <TokenSelector
          value={tokenAddress}
          options={tokenOptions}
          onChange={setTokenAddress}
          placeholder={tokens.length ? "Select token" : "Loading tokens..."}
        />
      </div>
      <CopyCommandRow label="Quote network fee (price lock)" command={command} />
    </section>
  );
}
