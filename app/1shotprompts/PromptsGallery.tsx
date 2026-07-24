"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ContractDescriptionModel } from "../lib/prompts";
import { PROMPTS_PAGE_SIZE } from "../lib/prompts";
import { CHAIN_INFO, getChainInfo, maskAddress } from "../lib/chains";

type Props = {
  initialPrompts: ContractDescriptionModel[];
  initialTotal?: number;
  tagOptions: string[];
};

function useDebounced<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

function useClickOutside<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  onClickOutside: () => void,
) {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClickOutside();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, onClickOutside]);
}

export function PromptsGallery({
  initialPrompts,
  initialTotal,
  tagOptions,
}: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounced(searchQuery, 300);
  const [selectedChain, setSelectedChain] = useState<string>("All");
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [page, setPage] = useState(1);
  const [prompts, setPrompts] =
    useState<ContractDescriptionModel[]>(initialPrompts);
  const [total, setTotal] = useState<number | undefined>(initialTotal);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hydrated = useRef(false);

  // Reset to page 1 whenever a filter/search changes.
  useEffect(() => {
    if (!hydrated.current) return;
    setPage(1);
  }, [debouncedSearch, selectedChain, selectedTag]);

  useEffect(() => {
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    const controller = new AbortController();
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", String(PROMPTS_PAGE_SIZE));
    if (debouncedSearch) params.set("name", debouncedSearch);
    if (selectedChain !== "All") params.set("chainId", selectedChain);
    if (selectedTag !== "All") params.set("tag", selectedTag);

    setIsFetching(true);
    setError(null);
    fetch(`/api/1shot/v0/contracts/descriptions?${params.toString()}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`${res.status}`);
        const data = (await res.json()) as {
          response: ContractDescriptionModel[];
          total?: number;
          totalResults?: number;
        };
        setPrompts(data.response ?? []);
        setTotal(data.total ?? data.totalResults);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error("Failed to fetch prompts:", err);
        setError("Could not load prompts. Please try again.");
      })
      .finally(() => setIsFetching(false));

    return () => controller.abort();
  }, [debouncedSearch, selectedChain, selectedTag, page]);

  // Show every supported chain in the dropdown (not just the ones present on
  // the current page). Mainnets first, then testnets, each alphabetical.
  const chainOptions = useMemo(() => {
    return Object.keys(CHAIN_INFO)
      .map((id) => ({ id, info: CHAIN_INFO[Number(id)] }))
      .sort((a, b) => {
        if (!!a.info.isTestnet !== !!b.info.isTestnet) {
          return a.info.isTestnet ? 1 : -1;
        }
        return a.info.name.localeCompare(b.info.name);
      })
      .map((c) => c.id);
  }, []);

  // All tags sourced from the upstream (preferred) or derived from visible
  // prompts as a fallback. No slicing — the strip is horizontally scrollable.
  const quickTags = useMemo(() => {
    if (tagOptions.length) return tagOptions;
    const seen = new Map<string, number>();
    [...initialPrompts, ...prompts].forEach((p) => {
      (p.tags ?? []).forEach((t) => seen.set(t, (seen.get(t) ?? 0) + 1));
    });
    return Array.from(seen.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([t]) => t);
  }, [initialPrompts, prompts, tagOptions]);

  const hasNext =
    typeof total === "number"
      ? page * PROMPTS_PAGE_SIZE < total
      : prompts.length === PROMPTS_PAGE_SIZE;
  const hasPrev = page > 1;
  const startIdx =
    prompts.length === 0 ? 0 : (page - 1) * PROMPTS_PAGE_SIZE + 1;
  const endIdx = (page - 1) * PROMPTS_PAGE_SIZE + prompts.length;

  const goToPage = (next: number) => {
    setPage(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="px-8 pb-12 -mt-8 relative z-20">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-6 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          <div className="w-full lg:max-w-sm relative shrink-0">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prompts, protocols, or chains..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl border border-transparent focus:ring-2 focus:ring-[#239aaa]/30 focus:border-[#239aaa] transition-all text-slate-900 placeholder:text-slate-400 outline-none"
            />
          </div>
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <FilterPill
              active={selectedTag === "All"}
              onClick={() => setSelectedTag("All")}
            >
              All Prompts
            </FilterPill>
            <div className="relative flex-1 min-w-0">
              <div
                className="flex gap-2 overflow-x-auto py-1 px-0.5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                style={{
                  maskImage:
                    "linear-gradient(to right, black 0%, black 92%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, black 0%, black 92%, transparent 100%)",
                }}
              >
                {quickTags.map((tag) => (
                  <FilterPill
                    key={tag}
                    active={selectedTag === tag}
                    onClick={() =>
                      setSelectedTag(selectedTag === tag ? "All" : tag)
                    }
                  >
                    {tag}
                  </FilterPill>
                ))}
              </div>
            </div>
            <ChainDropdown
              selectedChain={selectedChain}
              options={chainOptions}
              onChange={setSelectedChain}
            />
          </div>
        </div>
      </section>

      <section className="px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          {error ? (
            <div className="text-center py-20 px-6 text-rose-600">
              <h3 className="text-2xl font-semibold mb-2">
                Failed to load prompts
              </h3>
              <p>{error}</p>
            </div>
          ) : isFetching && prompts.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : prompts.length === 0 ? (
            <div className="text-center py-20 px-6">
              <h3 className="text-2xl font-semibold text-slate-900 mb-2">
                No prompts found
              </h3>
              <p className="text-slate-600">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            <>
              <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-opacity duration-300 ${
                  isFetching ? "opacity-60" : "opacity-100"
                }`}
              >
                {prompts.map((prompt) => (
                  <PromptCard key={prompt.id} prompt={prompt} />
                ))}
              </div>

              {(hasPrev || hasNext) && (
                <nav
                  aria-label="Pagination"
                  className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <p className="text-sm text-slate-500 font-medium">
                    Showing{" "}
                    <span className="font-bold text-slate-700">
                      {startIdx}–{endIdx}
                    </span>
                    {typeof total === "number" ? (
                      <>
                        {" "}
                        of{" "}
                        <span className="font-bold text-slate-700">
                          {total}
                        </span>
                      </>
                    ) : null}{" "}
                    prompts
                  </p>
                  <div className="flex items-center gap-2">
                    <PageButton
                      onClick={() => goToPage(page - 1)}
                      disabled={!hasPrev || isFetching}
                      ariaLabel="Previous page"
                    >
                      <span className="material-symbols-outlined text-base">
                        arrow_back
                      </span>
                      <span>Previous</span>
                    </PageButton>
                    <div className="px-4 py-2 text-sm font-bold text-slate-700 bg-slate-50 rounded-lg border border-slate-100">
                      Page {page}
                    </div>
                    <PageButton
                      onClick={() => goToPage(page + 1)}
                      disabled={!hasNext || isFetching}
                      ariaLabel="Next page"
                    >
                      <span>Next</span>
                      <span className="material-symbols-outlined text-base">
                        arrow_forward
                      </span>
                    </PageButton>
                  </div>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
        active
          ? "bg-[#239aaa] text-white shadow-md shadow-[#239aaa]/20"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
      }`}
    >
      {children}
    </button>
  );
}

function ChainDropdown({
  selectedChain,
  options,
  onChange,
}: {
  selectedChain: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false));
  const selectedInfo =
    selectedChain !== "All" ? CHAIN_INFO[Number(selectedChain)] : null;

  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
          selectedChain !== "All"
            ? "bg-white border border-[#239aaa] text-[#239aaa]"
            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
        }`}
      >
        {selectedInfo ? (
          <>
            {selectedInfo.logo && (
              <img
                src={selectedInfo.logo}
                alt={selectedInfo.name}
                width={16}
                height={16}
                loading="lazy"
                decoding="async"
                className="w-4 h-4 object-contain"
              />
            )}
            <span>{selectedInfo.name}</span>
          </>
        ) : (
          <span>Chain</span>
        )}
        <span
          className={`material-symbols-outlined text-base transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          expand_more
        </span>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-60 bg-white border border-slate-200 rounded-xl shadow-xl shadow-slate-900/10 z-40 p-2 max-h-72 overflow-y-auto">
          <DropdownItem
            active={selectedChain === "All"}
            onClick={() => {
              onChange("All");
              setOpen(false);
            }}
          >
            All chains
          </DropdownItem>
          {options.map((id) => {
            const info = CHAIN_INFO[Number(id)];
            if (!info) return null;
            return (
              <DropdownItem
                key={id}
                active={selectedChain === id}
                onClick={() => {
                  onChange(id);
                  setOpen(false);
                }}
              >
                {info.logo && (
                  <img
                    src={info.logo}
                    alt={info.name}
                    width={16}
                    height={16}
                    loading="lazy"
                    decoding="async"
                    className="w-4 h-4 object-contain"
                  />
                )}
                <span>{info.name}</span>
                {info.isTestnet && (
                  <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    testnet
                  </span>
                )}
              </DropdownItem>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DropdownItem({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
        active
          ? "bg-cyan-50 text-[#239aaa] font-semibold"
          : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      {children}
    </button>
  );
}

function PromptCard({ prompt }: { prompt: ContractDescriptionModel }) {
  const chainInfo = getChainInfo(prompt.chain);
  const avatarUrl =
    prompt.image ||
    `https://placehold.co/120x120/E8F0FE/239aaa?text=${encodeURIComponent(
      prompt.name.substring(0, 2).toUpperCase(),
    )}`;

  return (
    <a
      href={`/1shotprompts/${prompt.id}`}
      className="group bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-[#239aaa]/40 hover:shadow-2xl hover:shadow-cyan-900/5 transition-all duration-300 flex flex-col"
    >
      <div className="flex justify-between items-start mb-6">
        <img
          src={avatarUrl}
          alt={`${prompt.name} logo`}
          width={56}
          height={56}
          loading="lazy"
          decoding="async"
          className="w-14 h-14 rounded-2xl object-cover border border-slate-100 bg-slate-50"
        />
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Functions
          </span>
          <span className="text-[#239aaa] font-black text-lg leading-tight">
            {String(prompt.functionCount ?? 0).padStart(2, "0")}
          </span>
        </div>
      </div>
      <h3 className="font-headline text-xl font-semibold text-slate-900 mb-2 group-hover:text-[#239aaa] transition-colors line-clamp-2">
        {prompt.name}
      </h3>
      <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
        {prompt.description || "No description provided."}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {(prompt.tags ?? []).slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-md bg-cyan-50 text-[#239aaa] text-xs font-bold uppercase tracking-wide"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          {chainInfo.logo && (
            <img
              src={chainInfo.logo}
              alt={chainInfo.name}
              width={16}
              height={16}
              loading="lazy"
              decoding="async"
              className="w-4 h-4 object-contain"
            />
          )}
          {maskAddress(prompt.contractAddress)}
        </div>
        <span className="flex items-center gap-1 text-[#239aaa] font-bold text-sm group-hover:gap-2 transition-all">
          View Details
          <span className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </span>
      </div>
    </a>
  );
}

function PageButton({
  onClick,
  disabled,
  ariaLabel,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-[#239aaa] hover:text-[#239aaa] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-200 disabled:hover:text-slate-700"
    >
      {children}
    </button>
  );
}

function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 flex flex-col animate-pulse">
      <div className="flex justify-between items-start mb-6">
        <div className="w-14 h-14 rounded-2xl bg-slate-200" />
        <div className="h-6 w-10 bg-slate-200 rounded" />
      </div>
      <div className="h-5 w-3/4 bg-slate-200 rounded mb-3" />
      <div className="h-4 w-full bg-slate-200 rounded mb-2" />
      <div className="h-4 w-5/6 bg-slate-200 rounded mb-6" />
      <div className="flex gap-2 mb-6">
        <div className="h-6 w-14 bg-slate-200 rounded-md" />
        <div className="h-6 w-16 bg-slate-200 rounded-md" />
      </div>
      <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
        <div className="h-4 w-24 bg-slate-200 rounded" />
        <div className="h-4 w-20 bg-slate-200 rounded" />
      </div>
    </div>
  );
}
