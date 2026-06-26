export function createMarkdownHeaders(markdown: string): HeadersInit {
  return {
    "Content-Type": "text/markdown; charset=utf-8",
    "x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
    "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    Vary: "Accept",
  };
}

export function markdownResponse(
  markdown: string,
  status = 200,
): Response {
  return new Response(markdown, {
    status,
    headers: createMarkdownHeaders(markdown),
  });
}

export function markdownHead(markdown: string, status = 200): Response {
  return new Response(null, {
    status,
    headers: createMarkdownHeaders(markdown),
  });
}
