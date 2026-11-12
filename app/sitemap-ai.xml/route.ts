import { DOC_INDEXABLE_PATHS } from "../docs/docs-content";
import { SITE_URL } from "../lib/site";
import {
  fetchPublishedSkills,
  WELL_KNOWN_AGENT_SKILLS_PREFIX,
} from "../lib/skills";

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
    .map((entry) =>
      [
        "  <url>",
        `    <loc>${xmlEscape(entry.url)}</loc>`,
        `    <lastmod>${toIso(entry.lastModified)}</lastmod>`,
        `    <changefreq>${entry.changeFrequency}</changefreq>`,
        `    <priority>${entry.priority.toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n"),
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export async function GET(): Promise<Response> {
  const now = new Date();

  const docsEntries: SitemapEntry[] = DOC_INDEXABLE_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/docs" ? 1.0 : 0.9,
  }));

  let skillEntries: SitemapEntry[] = [
    {
      url: `${SITE_URL}/.well-known/agent-skills/index.json`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/.well-known/mcp/server-card.json`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/.well-known/openid-configuration`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/.well-known/oauth-protected-resource`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];

  try {
    const skills = await fetchPublishedSkills();
    skillEntries = [
      ...skillEntries,
      ...skills.map((skill) => ({
        url: `${SITE_URL}${WELL_KNOWN_AGENT_SKILLS_PREFIX}/${skill.slug}/SKILL.md`,
        lastModified: now,
        changeFrequency: "daily" as const,
        priority: 0.9,
      })),
    ];
  } catch (err) {
    console.error("[sitemap-ai] skills fetch failed", err);
  }

  const body = renderSitemap([...docsEntries, ...skillEntries]);

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    },
  });
}
