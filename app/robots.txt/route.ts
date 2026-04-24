// vinext does not yet support Next.js' magic `app/robots.ts` convention,
// so we serve the file via a standard route handler.
import { SITE_URL } from "../lib/site";

export function GET(): Response {
  const lines = [
    "User-agent: *",
    "Allow: /",
    // The business API is proxied through /api/** purely for server use;
    // there's nothing useful for search crawlers.
    "Disallow: /api/",
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(lines, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400, must-revalidate",
    },
  });
}
