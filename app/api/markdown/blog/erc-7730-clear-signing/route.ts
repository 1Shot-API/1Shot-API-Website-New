import { buildErc7730ClearSigningMarkdown } from "../../../../lib/blog/erc-7730-clear-signing-markdown";

function createMarkdownHeaders(markdown: string): HeadersInit {
  return {
    "Content-Type": "text/markdown; charset=utf-8",
    "x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
    "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    Vary: "Accept",
  };
}

export async function GET(): Promise<Response> {
  const markdown = buildErc7730ClearSigningMarkdown();
  return new Response(markdown, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}

export async function HEAD(): Promise<Response> {
  const markdown = buildErc7730ClearSigningMarkdown();
  return new Response(null, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}
