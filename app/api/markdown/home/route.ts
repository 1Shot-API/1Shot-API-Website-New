import { buildHomepageMarkdown } from "../../../lib/markdown/home-page-content";
import { markdownHead, markdownResponse } from "../../../lib/markdown-response";

export async function GET(): Promise<Response> {
  return markdownResponse(buildHomepageMarkdown());
}

export async function HEAD(): Promise<Response> {
  return markdownHead(buildHomepageMarkdown());
}
