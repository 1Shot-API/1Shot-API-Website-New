"use client";

import { useEffect, useMemo, useState } from "react";

import { RELAYER_CHAIN_OPTIONS, relayerUrlForChain } from "../lib/relayer-env";

import { ChainSelector } from "./ChainSelector";
import { CopyCommandRow } from "./CopyCommandRow";
import { TokenSelector, type TokenSelectorOption } from "./TokenSelector";


type CapabilityToken = {
  address: string;
  symbol?: string;
};

type ChainCapabilities = {
  tokens: CapabilityToken[];
};

function tokenLogoForSymbol(symbol?: string): string | null {
  const normalized = symbol?.toUpperCase();
  if (normalized === "USDC") return "/images/logos/tokens/CircleUSDC.svg";
  if (normalized === "USDT") return "/images/logos/tokens/tetherUSD.svg";
  if (normalized === "USDG") return "/images/logos/tokens/GlobalDollarUSDG.svg";
  if (normalized === "MUSD") return "/images/logos/tokens/mUSD-icon.svg";
  return null;
}

function buildFeeDataCurl(chainId: string, token: string): string {
  const url = relayerUrlForChain(chainId);
  return `curl -X POST "${url}" -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"relayer_getFeeData","params":{"chainId":"${chainId}","token":"${token}"}}' | jq`;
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
  const relayerUrl = relayerUrlForChain(chainId);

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
      return buildFeeDataCurl(chainId, "<select-token>");
    }
    return buildFeeDataCurl(chainId, tokenAddress);
  }, [chainId, tokenAddress]);

  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="grid gap-3 md:grid-cols-2">
        <ChainSelector
          value={chainId}
          options={RELAYER_CHAIN_OPTIONS}
          onChange={setChainId}
        />
        <TokenSelector
          value={tokenAddress}
          options={tokenOptions}
          onChange={setTokenAddress}
          placeholder={tokens.length ? "Select token" : "Loading tokens..."}
        />
      </div>
      <p className="text-xs text-slate-500">
        Relayer endpoint: <code>{relayerUrl}</code>
      </p>
      <CopyCommandRow
        label="Quote network fee (price lock)"
        command={command}
      />
    </section>
  );
}
