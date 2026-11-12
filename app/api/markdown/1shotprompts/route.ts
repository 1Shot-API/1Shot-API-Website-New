import { markdownHead, markdownResponse } from "../../../lib/markdown-response";
import { buildPromptSearchMarkdown } from "../../../lib/prompts-markdown";

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const { markdown, status } = await buildPromptSearchMarkdown(searchParams);
  return markdownResponse(markdown, status);
}

export async function HEAD(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const { markdown, status } = await buildPromptSearchMarkdown(searchParams);
  return markdownHead(markdown, status);
}
