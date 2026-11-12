import { markdownHead, markdownResponse } from "../../../lib/markdown-response";
import { buildPricingMarkdown } from "../../../pricing/pricing-page-content";

export async function GET(): Promise<Response> {
  return markdownResponse(buildPricingMarkdown());
}

export async function HEAD(): Promise<Response> {
  return markdownHead(buildPricingMarkdown());
}
