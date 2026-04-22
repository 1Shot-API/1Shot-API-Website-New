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
  total?: number;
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
  return (await res.json()) as ListResponse<ContractDescriptionModel>;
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
  return mutability === "view" || mutability === "pure";
}

type AbiInput = {
  name: string;
  type: string;
  components?: AbiInput[];
};

type AbiFunction = {
  name: string;
  type: "function";
  stateMutability: string;
  inputs: AbiInput[];
  outputs: AbiInput[];
};

export function extractAbiFunctions(abi: unknown): AbiFunction[] {
  if (!Array.isArray(abi)) return [];
  return abi.filter(
    (entry): entry is AbiFunction =>
      !!entry &&
      typeof entry === "object" &&
      (entry as { type?: string }).type === "function",
  );
}

export function enrichFunctions(
  promptFunctions: ContractFunctionDescription[] = [],
  abi: unknown,
): ContractFunctionDescription[] {
  const abiFns = extractAbiFunctions(abi);

  const namesMatch = (
    a: ContractFunctionParam[] = [],
    b: AbiInput[] = [],
  ): boolean => {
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
  };

  return promptFunctions.map((fn) => {
    const sameName = abiFns.filter((abiFn) => abiFn.name === fn.name);
    const match =
      sameName.find((abiFn) => namesMatch(fn.inputs, abiFn.inputs)) ??
      sameName[0];

    const inputs: ContractFunctionParam[] = (fn.inputs ?? []).map((input) => {
      const abiInput = match?.inputs.find((a) => a.name === input.name);
      return { ...input, type: abiInput?.type ?? input.type ?? "unknown" };
    });

    const outputs: ContractFunctionParam[] = (fn.outputs ?? []).map(
      (output) => {
        const abiOutput = match?.outputs.find((a) => a.name === output.name);
        return {
          ...output,
          type: abiOutput?.type ?? output.type ?? "unknown",
        };
      },
    );

    return {
      ...fn,
      inputs,
      outputs,
      stateMutability:
        match?.stateMutability ?? fn.stateMutability ?? "nonpayable",
    };
  });
}
