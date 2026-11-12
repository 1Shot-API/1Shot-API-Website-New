import { encodeFunctionData } from "viem";

import { getChainInfo } from "./chains";
import {
  countReadWriteFunctions,
  enrichFunctions,
  extractAbiEvents,
  fetchContractAbi,
  fetchPromptById,
  fetchPromptList,
  findAbiFunction,
  findFunction,
  isReadFunction,
  PROMPTS_PAGE_SIZE,
  type ContractFunctionDescription,
  type ContractFunctionParam,
} from "./prompts";
import { absoluteUrl } from "./site";

function compactText(text: string | undefined | null): string {
  return (text ?? "")
    .replace(/\r?\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatNetwork(chainId: number): string {
  const info = getChainInfo(chainId);
  return `${info.name} (${chainId})`;
}

function promptDetailUrl(id: string): string {
  return absoluteUrl(`/1shotprompts/${id}`);
}

function promptFunctionUrl(id: string, functionName: string): string {
  return absoluteUrl(
    `/1shotprompts/${id}/${encodeURIComponent(functionName)}`,
  );
}

function formatParamLine(param: ContractFunctionParam): string {
  const type = param.type ?? "unknown";
  const desc = compactText(param.description);
  return desc
    ? `- ${param.name} (${type}): ${desc}`
    : `- ${param.name} (${type})`;
}

function formatFunctionBlock(
  fn: ContractFunctionDescription,
  promptId: string,
  includeFunctionLink: boolean,
): string {
  const lines: string[] = [];
  const desc = compactText(fn.description);
  lines.push(`### ${fn.name}`);
  if (desc) lines.push(desc);
  if (includeFunctionLink) {
    lines.push(`function: ${promptFunctionUrl(promptId, fn.name)}`);
  }
  if (fn.inputs?.length) {
    lines.push("inputs:");
    for (const input of fn.inputs) lines.push(formatParamLine(input));
  }
  if (fn.outputs?.length) {
    lines.push("outputs:");
    for (const output of fn.outputs) lines.push(formatParamLine(output));
  }
  return lines.join("\n");
}

export type MarkdownBuildResult = {
  markdown: string;
  status: number;
};

export async function buildPromptSearchMarkdown(
  searchParams: URLSearchParams,
): Promise<MarkdownBuildResult> {
  const search = searchParams.get("search")?.trim() || undefined;
  const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
  const chainId = searchParams.get("chainId") ?? undefined;
  const tag = searchParams.get("tag") ?? undefined;

  const data = await fetchPromptList({
    search,
    page,
    pageSize: PROMPTS_PAGE_SIZE,
    chainId,
    tag,
  });

  const prompts = data.response ?? [];
  const total = data.total ?? data.totalResults;
  const pageSize = data.pageSize ?? PROMPTS_PAGE_SIZE;

  const enriched = await Promise.all(
    prompts.map(async (summary) => {
      const detail = await fetchPromptById(summary.id);
      let counts = { reads: 0, writes: 0 };
      if (detail?.functions?.length) {
        const abi = await fetchContractAbi(
          detail.chain,
          detail.contractAddress,
        );
        counts = countReadWriteFunctions(
          enrichFunctions(detail.functions, abi),
        );
      }
      return { summary: detail ?? summary, counts };
    }),
  );

  const lines: string[] = [
    "# 1Shot Prompts",
    "",
    `search: ${search ?? "(none)"} | page: ${page} | pageSize: ${pageSize}${typeof total === "number" ? ` | total: ${total}` : ""}`,
    "",
    "Request markdown: `Accept: text/markdown`",
    "",
  ];

  if (enriched.length === 0) {
    lines.push("No prompts found.");
    return { markdown: lines.join("\n"), status: 200 };
  }

  for (const { summary, counts } of enriched) {
    lines.push(`## ${summary.name}`);
    lines.push(`id: ${summary.id}`);
    lines.push(`network: ${formatNetwork(summary.chain)}`);
    lines.push(`address: ${summary.contractAddress}`);
    lines.push(`reads: ${counts.reads} | writes: ${counts.writes}`);
    const desc = compactText(summary.description);
    if (desc) lines.push(`description: ${desc}`);
    lines.push(`detail: ${promptDetailUrl(summary.id)}`);
    lines.push("");
  }

  const hasNext =
    typeof total === "number" ? page * pageSize < total : prompts.length === pageSize;
  if (page > 1 || hasNext) {
    lines.push("## pagination");
    if (page > 1) {
      const prev = new URLSearchParams(searchParams);
      prev.set("page", String(page - 1));
      lines.push(`prev: ${absoluteUrl(`/1shotprompts?${prev.toString()}`)}`);
    }
    if (hasNext) {
      const next = new URLSearchParams(searchParams);
      next.set("page", String(page + 1));
      lines.push(`next: ${absoluteUrl(`/1shotprompts?${next.toString()}`)}`);
    }
  }

  return { markdown: lines.join("\n"), status: 200 };
}

export async function buildPromptDetailMarkdown(
  id: string,
): Promise<MarkdownBuildResult> {
  const prompt = await fetchPromptById(id);
  if (!prompt) {
    return {
      markdown: `# Prompt not found\n\nNo prompt with id \`${id}\`.`,
      status: 404,
    };
  }

  const abi = await fetchContractAbi(prompt.chain, prompt.contractAddress);
  const functions = enrichFunctions(prompt.functions ?? [], abi);
  const readFns = functions.filter((f) => isReadFunction(f.stateMutability));
  const writeFns = functions.filter((f) => !isReadFunction(f.stateMutability));
  const events = extractAbiEvents(abi);

  const lines: string[] = [
    `# ${prompt.name}`,
    "",
    compactText(prompt.description) || "(no description)",
    "",
    `id: ${prompt.id}`,
    `network: ${formatNetwork(prompt.chain)}`,
    `address: ${prompt.contractAddress}`,
  ];

  if (prompt.tags?.length) {
    lines.push(`tags: ${prompt.tags.join(", ")}`);
  }

  lines.push("", "## read functions");
  if (readFns.length === 0) {
    lines.push("(none)");
  } else {
    for (const fn of readFns) {
      lines.push("");
      lines.push(formatFunctionBlock(fn, prompt.id, true));
    }
  }

  lines.push("", "## write functions");
  if (writeFns.length === 0) {
    lines.push("(none)");
  } else {
    for (const fn of writeFns) {
      lines.push("");
      lines.push(formatFunctionBlock(fn, prompt.id, true));
    }
  }

  lines.push("", "## events");
  if (events.length === 0) {
    lines.push("(none in ABI)");
  } else {
    for (const event of events) {
      lines.push("");
      lines.push(`### ${event.name}`);
      if (event.inputs?.length) {
        lines.push("inputs:");
        for (const input of event.inputs) {
          const indexed = input.indexed ? " indexed" : "";
          lines.push(`- ${input.name} (${input.type}${indexed})`);
        }
      }
    }
  }

  return { markdown: lines.join("\n"), status: 200 };
}

export function coerceParamValue(
  solidityType: string,
  rawValue: string,
): { ok: true; value: unknown } | { ok: false; error: string } {
  const type = solidityType.trim();
  const value = rawValue.trim();

  if (type.endsWith("[]")) {
    return {
      ok: false,
      error: `Array type \`${type}\` is not supported via URL params; use JSON encoding in a future release.`,
    };
  }
  if (type.startsWith("(") || type.includes("tuple")) {
    return {
      ok: false,
      error: `Tuple/struct type \`${type}\` is not supported via URL params.`,
    };
  }

  if (type === "address") {
    if (!/^0x[a-fA-F0-9]{40}$/.test(value)) {
      return { ok: false, error: `Invalid address: ${value}` };
    }
    return { ok: true, value };
  }

  if (type === "bool") {
    const lower = value.toLowerCase();
    if (lower === "true" || lower === "1") return { ok: true, value: true };
    if (lower === "false" || lower === "0") return { ok: true, value: false };
    return { ok: false, error: `Invalid bool: ${value}` };
  }

  if (type.startsWith("uint") || type.startsWith("int")) {
    try {
      return { ok: true, value: BigInt(value) };
    } catch {
      return { ok: false, error: `Invalid integer for ${type}: ${value}` };
    }
  }

  if (type === "bytes" || type.startsWith("bytes")) {
    if (!/^0x[a-fA-F0-9]*$/.test(value)) {
      return { ok: false, error: `Invalid bytes hex: ${value}` };
    }
    return { ok: true, value };
  }

  if (type === "string") {
    return { ok: true, value };
  }

  return { ok: true, value };
}

function getQueryParam(
  searchParams: URLSearchParams,
  paramName: string,
): string | undefined {
  if (searchParams.has(paramName)) {
    return searchParams.get(paramName) ?? undefined;
  }
  const lower = paramName.toLowerCase();
  for (const [key, val] of searchParams.entries()) {
    if (key.toLowerCase() === lower) return val;
  }
  return undefined;
}

export async function buildPromptFunctionMarkdown(
  id: string,
  functionName: string,
  searchParams: URLSearchParams,
): Promise<MarkdownBuildResult> {
  const prompt = await fetchPromptById(id);
  if (!prompt) {
    return {
      markdown: `# Prompt not found\n\nNo prompt with id \`${id}\`.`,
      status: 404,
    };
  }

  const abi = await fetchContractAbi(prompt.chain, prompt.contractAddress);
  const functions = enrichFunctions(prompt.functions ?? [], abi);
  const fn = findFunction(functions, functionName, searchParams);

  if (!fn) {
    return {
      markdown: `# Function not found\n\nNo function \`${decodeURIComponent(functionName)}\` on prompt \`${id}\`.`,
      status: 404,
    };
  }

  const lines: string[] = [
    `# ${fn.name}`,
    "",
    "## contract",
    `name: ${prompt.name}`,
  ];

  const contractDesc = compactText(prompt.description);
  if (contractDesc) lines.push(`description: ${contractDesc}`);
  lines.push(
    `network: ${formatNetwork(prompt.chain)}`,
    `address: ${prompt.contractAddress}`,
    `id: ${prompt.id}`,
    "",
    "## function",
  );

  const fnDesc = compactText(fn.description);
  if (fnDesc) lines.push(fnDesc);

  if (fn.inputs?.length) {
    lines.push("", "inputs:");
    for (const input of fn.inputs) lines.push(formatParamLine(input));
  }
  if (fn.outputs?.length) {
    lines.push("", "outputs:");
    for (const output of fn.outputs) lines.push(formatParamLine(output));
  }

  const isWrite = !isReadFunction(fn.stateMutability);
  if (!isWrite) {
    return { markdown: lines.join("\n"), status: 200 };
  }

  const inputs = fn.inputs ?? [];
  const abiFn = findAbiFunction(abi, fn.name, fn);
  if (!abiFn) {
    lines.push("", "## calldata", "ABI function not found; cannot encode.");
    return { markdown: lines.join("\n"), status: 200 };
  }

  const missing: string[] = [];
  const coercedArgs: unknown[] = [];
  const errors: string[] = [];

  for (const input of inputs) {
    const raw = getQueryParam(searchParams, input.name);
    if (raw === undefined) {
      missing.push(input.name);
      continue;
    }
    const type = input.type ?? "string";
    const result = coerceParamValue(type, raw);
    if (!result.ok) {
      errors.push(`${input.name}: ${result.error}`);
    } else {
      coercedArgs.push(result.value);
    }
  }

  lines.push("", "## calldata");

  if (errors.length) {
    for (const err of errors) lines.push(`error: ${err}`);
    lines.push(
      "Provide all input param names as URL query params to encode calldata.",
    );
    return { markdown: lines.join("\n"), status: 200 };
  }

  if (missing.length) {
    lines.push(`missing params: ${missing.join(", ")}`);
    lines.push(
      "Provide all input param names as URL query params to encode calldata.",
    );
    return { markdown: lines.join("\n"), status: 200 };
  }

  try {
    const calldata = encodeFunctionData({
      abi: [abiFn],
      functionName: fn.name,
      args: coercedArgs,
    });
    lines.push(`selector+args: ${calldata}`);
    lines.push(`contract: ${prompt.contractAddress}`);
    lines.push(`chain: ${prompt.chain}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    lines.push(`encoding error: ${message}`);
  }

  return { markdown: lines.join("\n"), status: 200 };
}
