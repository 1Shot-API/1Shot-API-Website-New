import { buildPromptFunctionMarkdown } from "../../../../../lib/prompts-markdown";
import { markdownHead, markdownResponse } from "../../../../../lib/markdown-response";

type Params = { params: Promise<{ id: string; functionName: string }> };

export async function GET(request: Request, ctx: Params): Promise<Response> {
  const { id, functionName } = await ctx.params;
  const { searchParams } = new URL(request.url);
  const { markdown, status } = await buildPromptFunctionMarkdown(
    id,
    functionName,
    searchParams,
  );
  return markdownResponse(markdown, status);
}

export async function HEAD(request: Request, ctx: Params): Promise<Response> {
  const { id, functionName } = await ctx.params;
  const { searchParams } = new URL(request.url);
  const { markdown, status } = await buildPromptFunctionMarkdown(
    id,
    functionName,
    searchParams,
  );
  return markdownHead(markdown, status);
}
