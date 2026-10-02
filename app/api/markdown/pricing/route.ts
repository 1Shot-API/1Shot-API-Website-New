import { buildPricingMarkdown } from "../../../pricing/pricing-page-content";
import { markdownHead, markdownResponse } from "../../../lib/markdown-response";

export async function GET(): Promise<Response> {
  return markdownResponse(buildPricingMarkdown());
}

export async function HEAD(): Promise<Response> {
  return markdownHead(buildPricingMarkdown());
}
