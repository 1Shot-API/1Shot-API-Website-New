"use client";

import { useEffect, useMemo, useState } from "react";

import { CopyCommandRow } from "./CopyCommandRow";

const RELAYER_STATUS_URL_DEFAULT = "https://relayer.1shotapi.com/relayers";
const RELAYER_STATUS_URL_STORAGE_KEY = "relayerStatusLookup:lastUrl";
const RELAYER_STATUS_URL_EVENT = "relayer-status-url-updated";

export function RelayerStatusLookup() {
  const [taskId, setTaskId] = useState("");
  const [relayerUrl, setRelayerUrl] = useState(RELAYER_STATUS_URL_DEFAULT);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const raw = window.localStorage.getItem(RELAYER_STATUS_URL_STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as { url?: string };
        if (parsed.url) setRelayerUrl(parsed.url);
      } catch {
        // ignore malformed storage payload
      }
    }

    const onUrlUpdate = (event: Event) => {
      const detail = (event as CustomEvent<{ url?: string }>).detail;
      if (detail?.url) setRelayerUrl(detail.url);
    };

    window.addEventListener(RELAYER_STATUS_URL_EVENT, onUrlUpdate);
    return () => {
      window.removeEventListener(RELAYER_STATUS_URL_EVENT, onUrlUpdate);
    };
  }, []);

  const command = useMemo(() => {
    const trimmed = taskId.trim();
    if (!trimmed) return "";
    const payload = JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "relayer_getStatus",
      params: {
        id: trimmed,
        logs: true,
      },
    }).replace(/'/g, "'\\''");

    return `curl -X POST "${relayerUrl}" -H "Content-Type: application/json" -d '${payload}' | jq`;
  }, [taskId, relayerUrl]);

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
      <label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
        TaskId
        <input
          value={taskId}
          onChange={(event) => setTaskId(event.target.value)}
          placeholder="0x..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
        />
      </label>
      <p className="text-xs text-slate-500">
        Relayer endpoint: <code>{relayerUrl}</code>
      </p>

      {command ? (
        <CopyCommandRow label="Query relay status" command={command} />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-400">
          <p className="text-[11px] uppercase tracking-wider text-slate-500">
            Query relay status
          </p>
          <code className="mt-2 block text-sm">
            Enter a TaskId to generate the curl command.
          </code>
        </div>
      )}
    </section>
  );
}
