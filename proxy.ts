import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const INTERNAL_MARKDOWN_BYPASS_HEADER = "x-agent-markdown-internal";
const INTERNAL_MARKDOWN_BYPASS_QUERY = "__agent_md_internal";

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

export async function proxy(request: NextRequest): Promise<Response> {
  if (request.nextUrl.pathname !== "/") {
    return NextResponse.next();
  }

  const bypass =
    request.headers.get(INTERNAL_MARKDOWN_BYPASS_HEADER) === "1" ||
    request.nextUrl.searchParams.get(INTERNAL_MARKDOWN_BYPASS_QUERY) === "1";
  const wantsMarkdown = shouldReturnMarkdown(request);

  if (!bypass && wantsMarkdown && request.method === "GET") {
    const internalUrl = new URL(request.url);
    internalUrl.searchParams.set(INTERNAL_MARKDOWN_BYPASS_QUERY, "1");

    const upstreamHeaders = new Headers(request.headers);
    upstreamHeaders.set("accept", "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8");
    upstreamHeaders.set(INTERNAL_MARKDOWN_BYPASS_HEADER, "1");
    const upstreamRequest = new Request(internalUrl.toString(), {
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

  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
