import type { ContractDescriptionModel, ListResponse } from "./prompts";
import { PROMPTS_PAGE_SIZE } from "./prompts";
import type { WebMcpTool } from "./webmcp-types";

const PROMPTS_PATH = "/1shotprompts";

type SearchInput = {
  search?: string;
  chainId?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
};

type GetPromptInput = {
  id?: string;
  includeAbi?: boolean;
};

type NavigateInput = {
  id?: string;
};

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(path, { headers: { accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }
  return (await res.json()) as T;
}

function promptSummary(prompt: ContractDescriptionModel) {
  return {
    id: prompt.id,
    name: prompt.name,
    description: prompt.description,
    chain: prompt.chain,
    contractAddress: prompt.contractAddress,
    tags: prompt.tags ?? [],
    functionCount: prompt.functionCount ?? 0,
    url: `${typeof window !== "undefined" ? window.location.origin : ""}${PROMPTS_PATH}/${prompt.id}`,
  };
}

function buildListParams(filters: SearchInput): URLSearchParams {
  const params = new URLSearchParams();
  params.set("page", String(filters.page ?? 1));
  params.set("pageSize", String(filters.pageSize ?? PROMPTS_PAGE_SIZE));
  if (filters.search?.trim()) params.set("name", filters.search.trim());
  if (filters.chainId && filters.chainId !== "All") {
    params.set("chainId", filters.chainId);
  }
  if (filters.tag && filters.tag !== "All") params.set("tag", filters.tag);
  return params;
}

export const WEBMCP_PROMPT_TOOLS: WebMcpTool[] = [
  {
    name: "search_1shot_prompts",
    title: "Search 1Shot Prompts",
    description:
      "Search the 1Shot Prompts library of annotated smart contracts. Filter by name, blockchain chain ID, or tag. Returns matching prompts with IDs and detail page URLs.",
    inputSchema: {
      type: "object",
      properties: {
        search: {
          type: "string",
          description:
            "Free-text search against prompt or protocol names (maps to the site search box).",
        },
        chainId: {
          type: "string",
          description:
            'EVM chain ID to filter by (e.g. "1" for Ethereum, "8453" for Base). Omit or use "All" for every chain.',
        },
        tag: {
          type: "string",
          description:
            'Category tag to filter by (e.g. "DeFi", "NFT"). Omit or use "All" for every tag.',
        },
        page: {
          type: "number",
          description: "1-based page number for paginated results.",
          minimum: 1,
          default: 1,
        },
        pageSize: {
          type: "number",
          description: "Number of prompts per page (max 50).",
          minimum: 1,
          maximum: 50,
          default: PROMPTS_PAGE_SIZE,
        },
      },
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const filters = input as SearchInput;
      const params = buildListParams(filters);
      const data = await fetchJson<ListResponse<ContractDescriptionModel>>(
        `/api/1shot/v0/contracts/descriptions?${params.toString()}`,
      );
      const total = data.total ?? data.totalResults;
      const page = filters.page ?? 1;
      const pageSize = filters.pageSize ?? PROMPTS_PAGE_SIZE;

      return {
        prompts: (data.response ?? []).map(promptSummary),
        total,
        page,
        pageSize,
        galleryUrl: `${window.location.origin}${PROMPTS_PATH}`,
      };
    },
  },
  {
    name: "get_1shot_prompt",
    title: "Get 1Shot Prompt",
    description:
      "Fetch full details for a single 1Shot Prompt by ID, including annotated contract functions. Optionally include the contract ABI JSON.",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: {
          type: "string",
          description: "Prompt ID from search_1shot_prompts results.",
        },
        includeAbi: {
          type: "boolean",
          description: "When true, attach the contract ABI JSON if available.",
          default: false,
        },
      },
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const { id, includeAbi } = input as GetPromptInput;
      if (!id?.trim()) {
        throw new Error("id is required.");
      }

      const prompt = await fetchJson<ContractDescriptionModel>(
        `/api/1shot/v0/contracts/descriptions/${encodeURIComponent(id.trim())}`,
      );

      const result: Record<string, unknown> = {
        ...promptSummary(prompt),
        functions: prompt.functions ?? [],
        createdAt: prompt.createdAt,
        updatedAt: prompt.updatedAt,
      };

      if (includeAbi) {
        try {
          const abiData = await fetchJson<{ abi?: unknown }>(
            `/api/1shot/v0/chain/${prompt.chain}/contract/${prompt.contractAddress}/abi`,
          );
          result.abi = abiData.abi ?? null;
        } catch {
          result.abi = null;
        }
      }

      return result;
    },
  },
  {
    name: "list_1shot_prompt_tags",
    title: "List 1Shot Prompt tags",
    description:
      "Return the tag labels available for filtering the 1Shot Prompts gallery.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    annotations: { readOnlyHint: true },
    async execute() {
      const tags = await fetchJson<string[] | { response: string[] }>(
        "/api/1shot/v0/contracts/tags",
      );
      return {
        tags: Array.isArray(tags) ? tags : (tags.response ?? []),
        galleryUrl: `${window.location.origin}${PROMPTS_PATH}`,
      };
    },
  },
  {
    name: "open_1shot_prompt",
    title: "Open 1Shot Prompt page",
    description:
      "Navigate the browser to a specific 1Shot Prompt detail page so the user can review functions and contract metadata in the UI.",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: {
          type: "string",
          description: "Prompt ID to open.",
        },
      },
    },
    async execute(input) {
      const { id } = input as NavigateInput;
      if (!id?.trim()) {
        throw new Error("id is required.");
      }

      const url = `${window.location.origin}${PROMPTS_PATH}/${encodeURIComponent(id.trim())}`;
      window.location.assign(url);
      return { navigated: true, url };
    },
  },
];
