"use client";

import { useMemo, useState } from "react";

import { RELAYER_CHAIN_OPTIONS, relayerUrlForChain } from "../lib/relayer-env";

import { ChainSelector } from "./ChainSelector";
import { CopyCommandRow } from "./CopyCommandRow";

function buildCapabilitiesCurl(chainId: string): string {
  const url = relayerUrlForChain(chainId);
  return `curl -X POST "${url}" -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"relayer_getCapabilities","params":["${chainId}"]}' | jq`;
}

export function RelayerCapabilitiesCommandRow() {
  const [chainId, setChainId] = useState(RELAYER_CHAIN_OPTIONS[0].id);
  const relayerUrl = relayerUrlForChain(chainId);

  const command = useMemo(() => buildCapabilitiesCurl(chainId), [chainId]);

  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="max-w-[340px]">
        <ChainSelector
          value={chainId}
          options={RELAYER_CHAIN_OPTIONS}
          onChange={setChainId}
        />
      </div>
      <p className="text-xs text-slate-500">
        Relayer endpoint: <code>{relayerUrl}</code>
      </p>
      <CopyCommandRow
        label="Query supported networks and tokens"
        command={command}
      />
    </section>
  );
}
