// vinext does not yet support Next.js' magic `app/sitemap.ts` convention,
// so we expose the sitemap as a regular route handler at `/sitemap.xml`.
// The URL list is derived from the same static routes + dynamic blog
// posts + dynamic prompt pages we surface in the app.

import { BLOG_POSTS } from "../lib/blog";
import { fetchPromptList } from "../lib/prompts";
import {
  fetchPublishedSkills,
  WELL_KNOWN_AGENT_SKILLS_PREFIX,
} from "../lib/skills";
import { SITE_URL } from "../lib/site";
import { DOC_INDEXABLE_PATHS } from "../docs/docs-content";

type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

type SitemapEntry = {
  url: string;
  lastModified: Date;
  changeFrequency: ChangeFrequency;
  priority: number;
};

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: ChangeFrequency;
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/pricing", changeFrequency: "weekly", priority: 0.9 },
  { path: "/solutions/gas-relayer", changeFrequency: "weekly", priority: 0.9 },
  { path: "/solutions/devplatform", changeFrequency: "weekly", priority: 0.9 },
  {
    path: "/solutions/1shot-wallet",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  { path: "/1shotprompts", changeFrequency: "daily", priority: 0.8 },
  { path: "/playground", changeFrequency: "weekly", priority: 0.8 },
  {
    path: "/.well-known/agent-skills/index.json",
    changeFrequency: "daily",
    priority: 0.8,
  },
  {
    path: "/.well-known/mcp/server-card.json",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/.well-known/openid-configuration",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/.well-known/oauth-protected-resource",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.3 },
  {
    path: "/legal/public-infrastructure-terms",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  { path: "/legal/developer-terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/legal/wallet-terms", changeFrequency: "yearly", priority: 0.3 },
  {
    path: "/legal/acceptable-use-policy",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

// Keep the prompt list bounded so a slow upstream page doesn't block
// crawlers or produce an oversized document.
const PROMPT_SITEMAP_PAGE_SIZE = 100;

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIso(date: Date | string): string {
  return (typeof date === "string" ? new Date(date) : date).toISOString();
}

function renderSitemap(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      return [
        "  <url>",
        `    <loc>${xmlEscape(entry.url)}</loc>`,
        `    <lastmod>${toIso(entry.lastModified)}</lastmod>`,
        `    <changefreq>${entry.changeFrequency}</changefreq>`,
        `    <priority>${entry.priority.toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export async function GET(): Promise<Response> {
  const now = new Date();

  const staticEntries: SitemapEntry[] = STATIC_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const blogEntries: SitemapEntry[] = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.modifiedDate ?? post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const docsEntries: SitemapEntry[] = DOC_INDEXABLE_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/docs" ? 0.8 : 0.6,
  }));

  let promptEntries: SitemapEntry[] = [];
  try {
    const list = await fetchPromptList({
      page: 1,
      pageSize: PROMPT_SITEMAP_PAGE_SIZE,
    });
    promptEntries = (list.response ?? []).map((p) => ({
      url: `${SITE_URL}/1shotprompts/${p.id}`,
      lastModified: new Date(p.updatedAt ?? p.createdAt ?? now),
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  } catch (err) {
    console.error("[sitemap] prompt fetch failed", err);
  }

  let skillEntries: SitemapEntry[] = [];
  try {
    const skills = await fetchPublishedSkills();
    skillEntries = skills.map((skill) => ({
      url: `${SITE_URL}${WELL_KNOWN_AGENT_SKILLS_PREFIX}/${skill.slug}/SKILL.md`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    }));
  } catch (err) {
    console.error("[sitemap] skills fetch failed", err);
  }

  const body = renderSitemap([
    ...staticEntries,
    ...blogEntries,
    ...docsEntries,
    ...promptEntries,
    ...skillEntries,
  ]);

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    },
  });
}
