"use client";

import { useMemo, useState } from "react";
import { CopyCommandRow } from "./CopyCommandRow";
import { ChainSelector, type ChainSelectorOption } from "./ChainSelector";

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

function buildCapabilitiesCurl(chainId: string): string {
  return `curl -X POST "https://relayer.1shotapi.com/relayers" -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"relayer_getCapabilities","params":["${chainId}"]}' | jq`;
}

export function RelayerCapabilitiesCommandRow() {
  const [chainId, setChainId] = useState(CHAIN_OPTIONS[0].id);

  const command = useMemo(() => buildCapabilitiesCurl(chainId), [chainId]);

  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="max-w-[340px]">
        <ChainSelector value={chainId} options={CHAIN_OPTIONS} onChange={setChainId} />
      </div>
      <CopyCommandRow
        label="Query supported networks and tokens"
        command={command}
      />
    </section>
  );
}
