import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const HOMEPAGE_LINK_HEADERS = [
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</openrpc/openrpc.json>; rel="service-desc"; type="application/openrpc+json"',
  '</openapi/m2mGatewaySpec.yaml>; rel="service-desc"; type="application/yaml"',
  '</docs/api-reference/public-relayer>; rel="service-doc"; type="text/html"',
  '</docs/api-reference/dev-platform>; rel="service-doc"; type="text/html"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
];

const INTERNAL_MARKDOWN_BYPASS_HEADER = "x-agent-markdown-internal";

function shouldReturnMarkdown(request: NextRequest): boolean {
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  return accept.includes("text/markdown");
}

function decodeEntities(value: string): string {
  return value
    .replaceAll("&nbsp;", " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function stripTags(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, "")
    .replace(/<\/(h[1-6]|p|div|section|article|li|ul|ol|main|br)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
}

function htmlToMarkdown(html: string): string {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const description = html
    .match(
      /<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i,
    )?.[1]
    ?.trim();

  const bodyHtml =
    html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ??
    html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ??
    html;

  const textBody = decodeEntities(stripTags(bodyHtml))
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();

  const parts: string[] = ["---"];
  if (title) parts.push(`title: ${decodeEntities(title)}`);
  if (description) parts.push(`description: ${decodeEntities(description)}`);
  parts.push("---", "");
  if (title) parts.push(`# ${decodeEntities(title)}`, "");
  if (description) parts.push(`${decodeEntities(description)}`, "");
  parts.push(textBody);
  return parts.join("\n").trim() + "\n";
}

function attachHomepageLinkHeaders(headers: Headers): void {
  headers.delete("Link");
  for (const linkValue of HOMEPAGE_LINK_HEADERS) {
    headers.append("Link", linkValue);
  }
}

export async function proxy(request: NextRequest): Promise<Response> {
  if (request.nextUrl.pathname !== "/") {
    return NextResponse.next();
  }

  const bypass = request.headers.get(INTERNAL_MARKDOWN_BYPASS_HEADER) === "1";
  const wantsMarkdown = shouldReturnMarkdown(request);

  if (!bypass && wantsMarkdown && request.method === "GET") {
    const upstreamHeaders = new Headers(request.headers);
    upstreamHeaders.set("accept", "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8");
    upstreamHeaders.set(INTERNAL_MARKDOWN_BYPASS_HEADER, "1");
    const upstreamRequest = new Request(request.url, {
      method: "GET",
      headers: upstreamHeaders,
      redirect: "follow",
    });
    const upstream = await fetch(upstreamRequest);
    const html = await upstream.text();
    const markdown = htmlToMarkdown(html);
    const responseHeaders = new Headers();
    responseHeaders.set("Content-Type", "text/markdown; charset=utf-8");
    responseHeaders.set("x-markdown-tokens", String(Math.ceil(markdown.length / 4)));
    responseHeaders.set("Vary", "Accept");

    return new Response(markdown, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  }

  const response = NextResponse.next();
  attachHomepageLinkHeaders(response.headers);
  return response;
}

export const config = {
  matcher: "/",
};
