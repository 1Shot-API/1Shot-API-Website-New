"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  ContractDescriptionModel,
  ContractFunctionDescription,
} from "../../lib/prompts";
import { isReadFunction } from "../../lib/prompts";
import { getChainInfo, maskAddress } from "../../lib/chains";

type Props = {
  prompt: ContractDescriptionModel;
  abi: unknown[] | null;
};

type FunctionFilter = "read" | "write" | "all";

export function PromptDetail({ prompt, abi }: Props) {
  const chainInfo = getChainInfo(prompt.chain);
  const allFunctions = useMemo<ContractFunctionDescription[]>(
    () => prompt.functions ?? [],
    [prompt.functions],
  );

  const readFns = useMemo(
    () => allFunctions.filter((f) => isReadFunction(f.stateMutability)),
    [allFunctions],
  );
  const writeFns = useMemo(
    () => allFunctions.filter((f) => !isReadFunction(f.stateMutability)),
    [allFunctions],
  );

  const [filter, setFilter] = useState<FunctionFilter>("all");
  const [search, setSearch] = useState("");
  const [selectedName, setSelectedName] = useState<string | null>(
    allFunctions[0]?.name ?? null,
  );
  const [abiOpen, setAbiOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // The list the sidebar filter pill is scoped to (independent of search).
  const filterBase = useMemo(() => {
    if (filter === "read") return readFns;
    if (filter === "write") return writeFns;
    return allFunctions;
  }, [filter, readFns, writeFns, allFunctions]);

  const filtered = useMemo(() => {
    if (!search.trim()) return filterBase;
    const q = search.toLowerCase();
    return filterBase.filter((f) => f.name.toLowerCase().includes(q));
  }, [filterBase, search]);

  // When the filter changes, keep the detail panel and the sidebar in sync:
  // if the currently-selected function isn't in the new category, jump to the
  // first entry of that category so they never show different things.
  useEffect(() => {
    if (filterBase.length === 0) return;
    if (!filterBase.some((f) => f.name === selectedName)) {
      setSelectedName(filterBase[0].name);
    }
  }, [filterBase, selectedName]);

  const selected =
    filterBase.find((f) => f.name === selectedName) ??
    filterBase[0] ??
    allFunctions[0];

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(prompt.contractAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* no-op */
    }
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-8 py-12">
        <nav className="flex items-center gap-2 text-slate-500 mb-8 text-sm">
          <a href="/1shotprompts" className="hover:text-[#239aaa]">
            1Shot Prompts
          </a>
          <span className="material-symbols-outlined text-sm">
            chevron_right
          </span>
          <span className="text-[#239aaa] font-semibold">{prompt.name}</span>
        </nav>

        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center border border-slate-200 bg-slate-50 overflow-hidden">
              {prompt.image ? (
                <img
                  src={prompt.image}
                  alt={prompt.name}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-headline font-semibold text-[#239aaa]">
                  {prompt.name.substring(0, 2).toUpperCase()}
                </span>
              )}
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-headline font-semibold text-slate-900">
                {prompt.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <code className="font-mono text-sm bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg">
                  {maskAddress(prompt.contractAddress)}
                </code>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="text-slate-500 hover:text-[#239aaa] transition-colors"
                  aria-label="Copy contract address"
                >
                  <span className="material-symbols-outlined text-lg">
                    {copied ? "check" : "content_copy"}
                  </span>
                </button>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wide bg-cyan-50 text-[#239aaa]">
                  {chainInfo.logo && (
                    <img
                      src={chainInfo.logo}
                      alt={chainInfo.name}
                      width={14}
                      height={14}
                      loading="lazy"
                      decoding="async"
                      className="w-3.5 h-3.5 object-contain"
                    />
                  )}
                  {chainInfo.name}
                  {chainInfo.isTestnet && (
                    <span className="text-[10px] text-slate-400">
                      · Testnet
                    </span>
                  )}
                </span>
              </div>
              {prompt.tags && prompt.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {prompt.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            {chainInfo.explorer && (
              <a
                href={`${chainInfo.explorer}${prompt.contractAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-headline font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">
                  open_in_new
                </span>
                Explorer
              </a>
            )}
            <button
              type="button"
              onClick={() => setAbiOpen(true)}
              disabled={!abi}
              className="px-5 py-2.5 rounded-lg border border-[#239aaa] text-[#239aaa] font-headline font-semibold hover:bg-cyan-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              View ABI
            </button>
            <a
              href={`https://app.1shotapi.com/1shot-prompts/${encodeURIComponent(prompt.id)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg text-white font-headline font-semibold shadow-md shadow-cyan-900/10 bg-gradient-to-br from-[#239aaa] to-[#1d7f8d] hover:shadow-lg hover:shadow-cyan-900/15 transition-all"
            >
              Import Prompt
            </a>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8 items-start">
          <aside className="col-span-12 lg:col-span-3 space-y-6 lg:sticky lg:top-28">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4 px-2">
                Contract tools
              </h3>
              <nav className="space-y-1">
                <SidebarButton
                  active={filter === "all"}
                  onClick={() => setFilter("all")}
                  icon="list"
                  label="All Functions"
                  count={allFunctions.length}
                />
                <SidebarButton
                  active={filter === "read"}
                  onClick={() => setFilter("read")}
                  icon="read_more"
                  label="Read Functions"
                  count={readFns.length}
                />
                <SidebarButton
                  active={filter === "write"}
                  onClick={() => setFilter("write")}
                  icon="edit_note"
                  label="Write Functions"
                  count={writeFns.length}
                />
              </nav>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <div className="relative mb-4">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-base">
                  search
                </span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white border border-slate-100 rounded-lg pl-9 pr-3 py-2 text-sm focus:ring-2 focus:ring-[#239aaa]/30 focus:border-[#239aaa] outline-none transition-all"
                  placeholder="Filter functions..."
                  type="text"
                />
              </div>
              <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
                {filtered.length === 0 ? (
                  <p className="text-sm text-slate-500 px-3 py-4">
                    No functions match your filter.
                  </p>
                ) : (
                  filtered.map((fn) => {
                    const isActive = fn.name === selected?.name;
                    const readOnly = isReadFunction(fn.stateMutability);
                    return (
                      <button
                        key={fn.name}
                        type="button"
                        onClick={() => setSelectedName(fn.name)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between gap-2 ${
                          isActive
                            ? "bg-white border-l-4 border-[#239aaa] font-bold text-slate-900 shadow-sm"
                            : "text-slate-600 hover:bg-white"
                        }`}
                      >
                        <span className="truncate font-mono">{fn.name}</span>
                        <span
                          className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                            readOnly
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {readOnly ? "Read" : "Write"}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </aside>

          <div className="col-span-12 lg:col-span-9 space-y-8">
            <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-headline font-semibold text-slate-900">
                    Contract Level Prompt
                  </h2>
                  <p className="text-slate-500 mt-1">
                    Foundational semantic layer for AI interpretation.
                  </p>
                </div>
                <span className="material-symbols-outlined text-[#239aaa] bg-cyan-50 p-2 rounded-full">
                  psychology
                </span>
              </div>
              <div className="rounded-xl p-6 bg-slate-50 border-l-4 border-[#239aaa] text-slate-700 leading-relaxed whitespace-pre-line">
                {prompt.description ||
                  "No description provided for this contract."}
              </div>
            </section>

            {selected ? (
              <FunctionDetail fn={selected} />
            ) : (
              <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center">
                <p className="text-slate-500">
                  This contract does not expose any annotated functions yet.
                </p>
              </section>
            )}
          </div>
        </div>
      </section>

      {abiOpen && abi && (
        <AbiModal abi={abi} onClose={() => setAbiOpen(false)} />
      )}
    </>
  );
}

function SidebarButton({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: string;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-semibold transition-colors ${
        active
          ? "bg-white text-[#239aaa] shadow-sm"
          : "text-slate-600 hover:bg-white/70"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
        <span className="font-headline text-sm">{label}</span>
      </div>
      <span
        className={`text-[10px] px-1.5 py-0.5 rounded ${
          active ? "bg-cyan-50 text-[#239aaa]" : "bg-slate-200 text-slate-600"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function FunctionDetail({ fn }: { fn: ContractFunctionDescription }) {
  const readOnly = isReadFunction(fn.stateMutability);
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <h3 className="text-[#239aaa] font-headline font-semibold text-2xl m-0">
            {fn.name}()
          </h3>
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
              readOnly
                ? "bg-emerald-50 text-emerald-600"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {fn.stateMutability ?? (readOnly ? "view" : "nonpayable")}
          </span>
        </div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
          Functional Prompt
        </h4>
        <p className="text-slate-700 leading-relaxed whitespace-pre-line">
          {fn.description || "No description available for this function."}
        </p>
      </div>

      <ParamList
        title="Input Parameters"
        icon="input"
        params={fn.inputs ?? []}
        emptyLabel="No input parameters."
      />
      <ParamList
        title="Output Parameters"
        icon="output"
        params={fn.outputs ?? []}
        emptyLabel="No output parameters."
      />
    </section>
  );
}

function ParamList({
  title,
  icon,
  params,
  emptyLabel,
}: {
  title: string;
  icon: string;
  params: {
    name: string;
    description?: string;
    type?: string;
  }[];
  emptyLabel: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
        {title}
      </h4>
      {params.length === 0 ? (
        <p className="text-sm text-slate-400 py-4">{emptyLabel}</p>
      ) : (
        <div className="space-y-4">
          {params.map((p, idx) => (
            <div key={`${p.name}-${idx}`} className="flex items-start gap-4">
              <div className="bg-slate-50 p-2 rounded-md text-[#239aaa] shrink-0">
                <span className="material-symbols-outlined text-[18px]">
                  {icon}
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-slate-900">
                    {p.name || "—"}
                  </span>
                  {p.type && (
                    <span className="text-[10px] text-slate-500 px-1.5 py-0.5 bg-slate-100 rounded font-mono">
                      {p.type}
                    </span>
                  )}
                </div>
                {p.description && (
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {p.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AbiModal({ abi, onClose }: { abi: unknown[]; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const json = useMemo(() => JSON.stringify(abi, null, 2), [abi]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* no-op */
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h3 className="font-headline text-xl font-semibold text-slate-900">
              Contract ABI
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Raw ABI fetched from the chain.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold border border-slate-200 hover:bg-slate-50 text-slate-700"
            >
              <span className="material-symbols-outlined text-sm">
                {copied ? "check" : "content_copy"}
              </span>
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600"
              aria-label="Close"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </header>
        <pre className="flex-1 overflow-auto bg-slate-900 text-slate-100 text-xs font-mono p-6 leading-relaxed">
          {json}
        </pre>
      </div>
    </div>
  );
}
