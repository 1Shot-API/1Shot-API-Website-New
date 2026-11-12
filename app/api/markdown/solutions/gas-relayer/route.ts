import { markdownHead, markdownResponse } from "../../../../lib/markdown-response";
import { buildGasRelayerMarkdown } from "../../../../solutions/gas-relayer/gas-relayer-page-content";

export async function GET(): Promise<Response> {
  return markdownResponse(buildGasRelayerMarkdown());
}

export async function HEAD(): Promise<Response> {
  return markdownHead(buildGasRelayerMarkdown());
}
