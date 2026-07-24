"use client";

import { useEffect, useMemo, useState } from "react";

type OpenRpcSchema = {
  openrpc?: string;
  info?: { title?: string; version?: string; description?: string };
  methods?: Array<{
    name: string;
    summary?: string;
    description?: string;
    params?: Array<{
      name?: string;
      required?: boolean;
      schema?: unknown;
      $ref?: string;
    }>;
    result?: { name?: string; schema?: unknown; $ref?: string };
    errors?: Array<{ code?: number; message?: string; $ref?: string }>;
    examples?: Array<{
      name?: string;
      params?: Array<{ name?: string; value?: unknown }>;
      result?: { name?: string; value?: unknown };
    }>;
  }>;
};

type OpenRpcRendererProps = {
  specUrl: string;
};

function prettyJson(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

function getByJsonPointer(root: unknown, pointer: string): unknown {
  if (!pointer.startsWith("#/")) return null;
  const path = pointer
    .slice(2)
    .split("/")
    .map((segment) => segment.replace(/~1/g, "/").replace(/~0/g, "~"));

  let current: unknown = root;
  for (const key of path) {
    if (current === null || typeof current !== "object" || !(key in current)) {
      return null;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

function dereference(
  value: unknown,
  root: unknown,
  seen = new Set<string>(),
): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => dereference(item, root, seen));
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const record = value as Record<string, unknown>;
  const ref = typeof record.$ref === "string" ? record.$ref : null;

  if (ref) {
    if (seen.has(ref)) {
      return { $ref: ref, circular: true };
    }
    const target = getByJsonPointer(root, ref);
    if (!target) {
      return { ...record, unresolvedRef: true };
    }
    const nextSeen = new Set(seen);
    nextSeen.add(ref);
    return dereference(target, root, nextSeen);
  }

  const output: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(record)) {
    output[key] = dereference(child, root, seen);
  }
  return output;
}

export function OpenRpcRenderer({ specUrl }: OpenRpcRendererProps) {
  const [spec, setSpec] = useState<OpenRpcSchema | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSpec() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(specUrl, { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`Failed to load OpenRPC spec (${res.status})`);
        }
        const json = (await res.json()) as OpenRpcSchema;
        if (!cancelled) {
          setSpec(json);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : "Failed to load OpenRPC spec";
          setError(message);
          setSpec(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadSpec();
    return () => {
      cancelled = true;
    };
  }, [specUrl]);

  const methods = useMemo(() => spec?.methods ?? [], [spec]);
  const resolvedMethods = useMemo(() => {
    if (!spec?.methods) return [];
    return spec.methods.map(
      (method) => dereference(method, spec) as OpenRpcSchema["methods"][number],
    );
  }, [spec]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Loading OpenRPC spec...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
        {error}
      </div>
    );
  }

  if (!spec) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        No OpenRPC spec data found.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="font-headline text-xl font-semibold text-slate-900">
          {spec.info?.title ?? "OpenRPC Specification"}
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Version {spec.info?.version ?? "unknown"}
          {spec.openrpc ? ` • OpenRPC ${spec.openrpc}` : ""}
        </p>
        {spec.info?.description ? (
          <p className="text-sm text-slate-700 mt-3">{spec.info.description}</p>
        ) : null}
      </div>

      <div className="divide-y divide-slate-200">
        {resolvedMethods.map((method) => (
          <details key={method.name} className="group">
            <summary className="cursor-pointer list-none px-5 py-4 hover:bg-slate-50">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-sm font-semibold text-[#239aaa]">
                    {method.name}
                  </div>
                  {method.summary ? (
                    <p className="text-sm text-slate-700 mt-1">
                      {method.summary}
                    </p>
                  ) : null}
                </div>
                <span className="material-symbols-outlined text-slate-400">
                  expand_more
                </span>
              </div>
            </summary>
            <div className="px-5 pb-5 space-y-4">
              {method.description ? (
                <p className="text-sm text-slate-700">{method.description}</p>
              ) : null}

              {method.params?.length ? (
                <section className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Parameters
                  </h4>
                  <pre className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 overflow-x-auto">
                    {prettyJson(method.params)}
                  </pre>
                </section>
              ) : null}

              {method.result ? (
                <section className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Result
                  </h4>
                  <pre className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 overflow-x-auto">
                    {prettyJson(method.result)}
                  </pre>
                </section>
              ) : null}

              {method.errors?.length ? (
                <section className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Errors
                  </h4>
                  <pre className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 overflow-x-auto">
                    {prettyJson(method.errors)}
                  </pre>
                </section>
              ) : null}

              {method.examples?.length ? (
                <section className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Examples
                  </h4>
                  <pre className="text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 overflow-x-auto">
                    {prettyJson(method.examples)}
                  </pre>
                </section>
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
