// vinext does not yet support Next.js' magic `app/robots.ts` convention,
// so we serve the file via a standard route handler.
import { SITE_URL } from "../lib/site";

export function GET(): Response {
  const lines = [
    "# 1Shot API welcomes AI crawlers for discovery, retrieval, and training.",
    "# Priority machine-readable content lives under /docs/ and /.well-known/agent-skills/.",
    "",
    "User-agent: *",
    "# Content-Signal: search=yes,ai-input=yes,ai-train=yes",
    "Allow: /",
    "Allow: /docs/",
    "Allow: /.well-known/agent-skills/",
    // The business API is proxied through /api/** purely for server use;
    // there's nothing useful for search crawlers.
    "Disallow: /api/",
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `Sitemap: ${SITE_URL}/sitemap-ai.xml`,
    "",
  ].join("\n");

  return new Response(lines, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, must-revalidate",
    },
  });
}
