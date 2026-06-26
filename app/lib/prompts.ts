export type ContractFunctionParam = {
  name: string;
  description?: string;
  type?: string;
  index?: number;
  tags?: string[];
};

export type ContractFunctionDescription = {
  name: string;
  description?: string;
  tags?: string[];
  inputs?: ContractFunctionParam[];
  outputs?: ContractFunctionParam[];
  stateMutability?: "view" | "pure" | "payable" | "nonpayable" | string;
};

export type ContractDescriptionModel = {
  id: string;
  name: string;
  description: string;
  image?: string | null;
  contractAddress: string;
  chain: number;
  tags: string[];
  functionCount: number;
  functions?: ContractFunctionDescription[];
  updatedAt?: string;
  createdAt?: string;
};

export type ListResponse<T> = {
  response: T[];
  // Upstream uses `totalResults`; we keep `total` as a normalized alias.
  total?: number;
  totalResults?: number;
  page?: number;
  pageSize?: number;
};

const API_BASE = "https://business-api.1shotapi.com";

type CachedFetchInit = RequestInit & { next?: { revalidate?: number } };

function withRevalidate(seconds: number): CachedFetchInit {
  return {
    headers: { accept: "application/json" },
    next: { revalidate: seconds },
  };
}

export type ListFilters = {
  search?: string;
  chainId?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
};

export const PROMPTS_PAGE_SIZE = 12;

export async function fetchPromptList(
  filters: ListFilters = {},
): Promise<ListResponse<ContractDescriptionModel>> {
  const params = new URLSearchParams();
  params.set("page", String(filters.page ?? 1));
  params.set("pageSize", String(filters.pageSize ?? PROMPTS_PAGE_SIZE));
  if (filters.search) params.set("name", filters.search);
  if (filters.chainId && filters.chainId !== "All")
    params.set("chainId", filters.chainId);
  if (filters.tag && filters.tag !== "All") params.set("tag", filters.tag);

  const res = await fetch(
    `${API_BASE}/v0/contracts/descriptions?${params.toString()}`,
    withRevalidate(60),
  );
  if (!res.ok) {
    console.error(
      `[prompts] list fetch failed: ${res.status} ${res.statusText}`,
    );
    return { response: [] };
  }
  const data = (await res.json()) as ListResponse<ContractDescriptionModel>;
  // Normalize upstream's `totalResults` -> `total` so callers can rely on one field.
  if (data.total == null && typeof data.totalResults === "number") {
    data.total = data.totalResults;
  }
  return data;
}

export async function fetchPromptById(
  id: string,
): Promise<ContractDescriptionModel | null> {
  const res = await fetch(
    `${API_BASE}/v0/contracts/descriptions/${id}`,
    withRevalidate(60),
  );
  if (!res.ok) return null;
  return (await res.json()) as ContractDescriptionModel;
}

export async function fetchContractAbi(
  chain: number,
  address: string,
): Promise<unknown[] | null> {
  try {
    const res = await fetch(
      `${API_BASE}/v0/chain/${chain}/contract/${address}/abi`,
      withRevalidate(300),
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { abi?: unknown };
    return normalizeAbi(data.abi);
  } catch (err) {
    console.error(`[prompts] abi fetch failed`, err);
    return null;
  }
}

// The upstream may return the ABI as an already-parsed array OR as a
// JSON-encoded string. Normalize to an array of entries.
function normalizeAbi(abi: unknown): unknown[] | null {
  if (!abi) return null;
  if (Array.isArray(abi)) return abi;
  if (typeof abi === "string") {
    try {
      const parsed = JSON.parse(abi);
      return Array.isArray(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
  return null;
}

export async function fetchTags(): Promise<string[]> {
  try {
    const res = await fetch(
      `${API_BASE}/v0/contracts/tags`,
      withRevalidate(3600),
    );
    if (!res.ok) return [];
    const data = (await res.json()) as string[] | { response: string[] };
    return Array.isArray(data) ? data : (data.response ?? []);
  } catch {
    return [];
  }
}

export function isReadFunction(mutability: string | undefined): boolean {
  const m = (mutability ?? "").toLowerCase();
  return m === "view" || m === "pure" || m === "read";
}

// The upstream prompt objects don't include `stateMutability`. They signal
// read-vs-write through `tags` (e.g. ["Write"] vs ["function"]) and a
// parenthetical "(read)"/"(write)" suffix in the description. This helper
// derives a best-effort mutability from those signals so classification works
// even when the ABI lookup is missing or partial (proxy contracts, overloads,
// internal helpers, etc.).
export function classifyFunctionMutability(
  fn: ContractFunctionDescription,
): "view" | "nonpayable" | null {
  const tags = (fn.tags ?? []).map((t) => t.toLowerCase());
  if (tags.includes("write")) return "nonpayable";
  if (tags.includes("read") || tags.includes("view") || tags.includes("pure"))
    return "view";
  const desc = (fn.description ?? "").toLowerCase();
  if (/\(\s*write\s*\)/.test(desc)) return "nonpayable";
  if (/\(\s*read\s*\)/.test(desc)) return "view";
  return null;
}

export function resolveFunctionMutability(
  fn: ContractFunctionDescription,
  abiMatch?: AbiFunction | null,
): string {
  return (
    classifyFunctionMutability(fn) ??
    abiMatch?.stateMutability ??
    fn.stateMutability ??
    "nonpayable"
  );
}

export function countReadWriteFunctions(
  functions: ContractFunctionDescription[] = [],
): { reads: number; writes: number } {
  let reads = 0;
  let writes = 0;
  for (const fn of functions) {
    if (isReadFunction(fn.stateMutability)) reads++;
    else writes++;
  }
  return { reads, writes };
}

type AbiInput = {
  name: string;
  type: string;
  indexed?: boolean;
  components?: AbiInput[];
};

type AbiFunction = {
  name: string;
  type: "function";
  stateMutability: string;
  inputs: AbiInput[];
  outputs: AbiInput[];
};

export type AbiEvent = {
  name: string;
  type: "event";
  anonymous?: boolean;
  inputs: AbiInput[];
};

function paramNamesMatch(
  a: ContractFunctionParam[] = [],
  b: AbiInput[] = [],
): boolean {
  if (a.length !== b.length) return false;
  const aNames = a
    .map((i) => i.name)
    .sort()
    .join(",");
  const bNames = b
    .map((i) => i.name)
    .sort()
    .join(",");
  return aNames === bNames;
}

export function extractAbiFunctions(abi: unknown): AbiFunction[] {
  if (!Array.isArray(abi)) return [];
  return abi.filter(
    (entry): entry is AbiFunction =>
      !!entry &&
      typeof entry === "object" &&
      (entry as { type?: string }).type === "function",
  );
}

export function extractAbiEvents(abi: unknown): AbiEvent[] {
  if (!Array.isArray(abi)) return [];
  return abi.filter(
    (entry): entry is AbiEvent =>
      !!entry &&
      typeof entry === "object" &&
      (entry as { type?: string }).type === "event",
  );
}

export function findAbiFunction(
  abi: unknown,
  functionName: string,
  promptFn?: ContractFunctionDescription,
): AbiFunction | null {
  const abiFns = extractAbiFunctions(abi).filter((f) => f.name === functionName);
  if (abiFns.length === 0) return null;
  if (promptFn?.inputs?.length) {
    const match = abiFns.find((abiFn) =>
      paramNamesMatch(promptFn.inputs, abiFn.inputs),
    );
    if (match) return match;
  }
  return abiFns[0];
}

export function findFunction(
  functions: ContractFunctionDescription[],
  functionName: string,
  searchParams?: URLSearchParams,
): ContractFunctionDescription | null {
  const decoded = decodeURIComponent(functionName);
  const matches = functions.filter((f) => f.name === decoded);
  if (matches.length === 0) return null;
  if (matches.length === 1) return matches[0];

  if (searchParams) {
    const paramKeys = [...searchParams.keys()].map((k) => k.toLowerCase());
    const byParams = matches.find((fn) => {
      const inputNames = (fn.inputs ?? []).map((i) => i.name.toLowerCase());
      return inputNames.some((n) => paramKeys.includes(n));
    });
    if (byParams) return byParams;
  }

  return matches[0];
}

export function enrichFunctions(
  promptFunctions: ContractFunctionDescription[] = [],
  abi: unknown,
): ContractFunctionDescription[] {
  const abiFns = extractAbiFunctions(abi);

  const byIndex = (
    a: ContractFunctionParam,
    b: ContractFunctionParam,
  ): number => (a.index ?? 0) - (b.index ?? 0);

  return promptFunctions.map((fn) => {
    const sameName = abiFns.filter((abiFn) => abiFn.name === fn.name);
    const match =
      sameName.find((abiFn) => paramNamesMatch(fn.inputs, abiFn.inputs)) ??
      sameName[0];

    // The upstream returns inputs/outputs with scrambled order; sort by `index`
    // so the param list renders in the correct positional order.
    const inputs: ContractFunctionParam[] = [...(fn.inputs ?? [])]
      .sort(byIndex)
      .map((input) => {
        const abiInput = match?.inputs.find((a) => a.name === input.name);
        return { ...input, type: abiInput?.type ?? input.type ?? "unknown" };
      });

    const outputs: ContractFunctionParam[] = [...(fn.outputs ?? [])]
      .sort(byIndex)
      .map((output) => {
        const abiOutput = match?.outputs.find((a) => a.name === output.name);
        return {
          ...output,
          type: abiOutput?.type ?? output.type ?? "unknown",
        };
      });

    // Prefer the prompt's own tag/description classification — it's the
    // authoritative signal from upstream. Fall back to the ABI match, and
    // only then to "nonpayable" as a last resort.
    const stateMutability = resolveFunctionMutability(fn, match);

    return {
      ...fn,
      inputs,
      outputs,
      stateMutability,
    };
  });
}
