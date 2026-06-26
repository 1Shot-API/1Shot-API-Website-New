import { buildPromptDetailMarkdown } from "../../../../lib/prompts-markdown";
import { markdownHead, markdownResponse } from "../../../../lib/markdown-response";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, ctx: Params): Promise<Response> {
  const { id } = await ctx.params;
  const { markdown, status } = await buildPromptDetailMarkdown(id);
  return markdownResponse(markdown, status);
}

export async function HEAD(_request: Request, ctx: Params): Promise<Response> {
  const { id } = await ctx.params;
  const { markdown, status } = await buildPromptDetailMarkdown(id);
  return markdownHead(markdown, status);
}
