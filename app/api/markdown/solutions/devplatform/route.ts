import { buildDevplatformMarkdown } from "../../../../solutions/devplatform/devplatform-page-content";
import { markdownHead, markdownResponse } from "../../../../lib/markdown-response";

export async function GET(): Promise<Response> {
  return markdownResponse(buildDevplatformMarkdown());
}

export async function HEAD(): Promise<Response> {
  return markdownHead(buildDevplatformMarkdown());
}
