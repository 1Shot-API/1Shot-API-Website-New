# AGENTS.md

Guidance for AI agents working on the **1Shot API marketing site**. Primary goals: **discoverability**, **SEO**, and **agent-readable machine content** — not app logic or backend APIs.

## Stack

- **Framework:** [vinext](https://github.com/hi-ogawa/vinext) (Vite-powered Next.js App Router) on **Cloudflare Workers**
- **UI:** React 19, Tailwind CSS v4 (`app/globals.css` `@theme`)
- **Language:** TypeScript (ESM, Node ≥ 22)
- **Deploy:** GitHub Actions → `@vinext/cloudflare deploy` (see `.github/workflows/deploy.yml`)

## Commands

```bash
yarn install
yarn dev       # http://localhost:5173
yarn build
yarn deploy    # production Workers deploy
yarn lint
```

Do **not** rewrite `next/*` imports — vinext shims them (`next/link`, `next/image`, `next/server`, etc.).

## Layout

```
app/
  layout.tsx              Root metadata, fonts, JSON-LD, analytics
  page.tsx                Home
  lib/site.ts             Canonical SEO constants (single source of truth)
  lib/blog.ts             Blog index entries
  lib/skills.ts           Agent skills (GitHub proxy + fallbacks)
  docs/docs-content.ts    All /docs pages (DOC_PAGES → DOC_PATHS)
  components/             Marketing UI
  [wellKnown]/            Serves /.well-known/* routes
  robots.txt/route.ts     /robots.txt
  sitemap.xml/route.ts    /sitemap.xml
  sitemap-ai.xml/route.ts /sitemap-ai.xml (docs + agent skills)
  api/markdown/           Markdown rewrites for agent Accept headers
proxy.ts                  Request proxy: markdown rewrites + homepage Link headers
public/                   Static assets, llms.txt, OpenAPI/OpenRPC specs
```

Production domain: `https://1shotapi.com` (override with `NEXT_PUBLIC_SITE_URL`; www redirects here).

## Conventions

- Keep changes **focused** — mostly static marketing pages; match existing component and metadata patterns.
- Page metadata: use `app/lib/site.ts` helpers (`absoluteUrl`, `TWITTER_CARD_BASE`, `SOCIAL_LINK_PREVIEW`, etc.).
- New docs pages: add to `DOC_PAGES` in `app/docs/docs-content.ts` — they auto-appear in both sitemaps via `DOC_PATHS`.
- New blog posts: add `app/blog/<slug>/page.tsx` **and** an entry in `app/lib/blog.ts`. The blog index, `/sitemap.xml` blog URLs, and index JSON-LD all derive from `BLOG_POSTS` automatically — no manual sitemap edit. For major technical launches, also add the post to `public/llms.txt` and `public/llms-full.txt`.
- New solution/marketing routes: add `app/.../page.tsx` with proper `metadata` / JSON-LD where siblings do.
- Cloudflare bindings: `import { env } from "cloudflare:workers"` in server code only.

### Markdown / HTML alignment

Routes listed in `proxy.ts` `MARKDOWN_REWRITES` (and the `/1shotprompts` prefix) serve agent-readable markdown when the client sends `Accept: text/markdown`. **Markdown and HTML must stay aligned.**

- **Single source of truth:** put shared copy in `app/lib/markdown/*-content.ts`, `*-page-seo.ts`, or `app/lib/blog/*-markdown.ts` — not duplicated in `app/api/markdown/**/route.ts`.
- **When changing marketing copy:** update the shared module first; verify with `curl -H 'Accept: text/markdown' <url>` against the browser page.
- **1shotprompts:** markdown is generated dynamically from live prompt API data (`app/lib/prompts-markdown.ts`) — no static sync step.
- **Docs (`/docs/*`):** HTML-only today; not subject to markdown sync until explicitly added to `proxy.ts` `MARKDOWN_REWRITES`. If docs markdown is added later, register paths in `proxy.ts` and add `app/api/markdown/docs/...` builders sourced from `app/docs/docs-content.ts`.

## SEO & discoverability checklist

**When adding, renaming, or removing public routes, update all of the following that apply.** Missing updates are the most common source of SEO regressions.

### 1. Central site config — `app/lib/site.ts`

Update when the production URL, tagline, social handles, or default OG image change. Root layout metadata, canonical URLs, Open Graph/Twitter cards, JSON-LD, sitemaps, and `robots.txt` all read from here.

### 2. Sitemaps

vinext does not support Next.js magic `app/sitemap.ts`; sitemaps are route handlers:

| File | Purpose |
|------|---------|
| `app/sitemap.xml/route.ts` | Full site: static pages, blog, docs, prompts, agent skills |
| `app/sitemap-ai.xml/route.ts` | AI/agent priority: docs + `/.well-known/agent-skills/` |

**Static marketing routes** live in `STATIC_ROUTES` inside `app/sitemap.xml/route.ts`. Add new solution pages, legal pages, and other top-level routes there.

Blog slugs come from `app/lib/blog.ts` (auto-included in `/sitemap.xml`). Doc paths come from `DOC_PATHS`. Prompt and skill URLs are fetched at request time. `/sitemap-ai.xml` does not list blog posts — only docs and agent skills.

After changes, verify live output: `/sitemap.xml`, `/sitemap-ai.xml`.

### 3. `robots.txt` — `app/robots.txt/route.ts`

Served via route handler (not `app/robots.ts`). References `SITE_URL` and both sitemap URLs. Update if crawl policy changes (new disallowed prefixes, Content-Signal lines, etc.). `/api/` is disallowed — it is server/proxy traffic, not public content.

Post-deploy: confirm Cloudflare managed bot blocking has not injected unwanted `Disallow` rules (see README).

### 4. `.well-known` endpoints — `app/[wellKnown]/`

Routes under `app/[wellKnown]/` map to `/.well-known/`:

| Path | Handler |
|------|---------|
| `/.well-known/api-catalog` | RFC 9727 linkset — API discovery (`api-catalog/route.ts`) |
| `/.well-known/mcp/server-card.json` | MCP Server Card (SEP-1649); card body in `app/lib/mcp-server-card.ts` |
| `/.well-known/openid-configuration` | OIDC discovery for Auth0/MCP auth; body in `app/lib/oauth-discovery.ts` |
| `/.well-known/oauth-protected-resource` | RFC 9728 metadata for this public marketing site (`resource` = request origin; empty auth servers/scopes) |
| `/.well-known/agent-skills/index.json` | Published agent skills index |
| `/.well-known/agent-skills/{slug}/SKILL.md` | Proxied from `1Shot-API/skills` on GitHub |
| `/.well-known/skills/…` | Legacy alias (same upstream) |

When adding API specs or service docs, update:

- `app/[wellKnown]/api-catalog/route.ts` — linkset entries
- `proxy.ts` → `HOMEPAGE_DISCOVERY_LINKS` (homepage `Link` headers; vinext does not apply `next.config` `headers()` on Cloudflare)
- `public/openrpc/` and `public/openapi/` static specs if applicable

Skill slugs are discovered from GitHub; keep `FALLBACK_SKILLS` in `app/lib/skills.ts` in sync for offline/resilience.

### 5. Agent & LLM discovery files

| File | When to update |
|------|----------------|
| `proxy.ts` | New markdown agent pages; new homepage discovery `Link` headers |
| `public/llms.txt` | High-priority pages for LLM crawlers (short index) |
| `public/llms-full.txt` | Expanded LLM-oriented site map |
| `app/api/markdown/` | Markdown bodies for pages in `MARKDOWN_REWRITES` and dynamic `/1shotprompts/*` routes |
| `app/components/WebMcp.tsx` + `app/lib/webmcp-prompts.ts` | WebMCP tools (`navigator.modelContext.registerTool`) for 1Shot Prompts search/retrieval |

`proxy.ts` rewrites GET/HEAD requests with `Accept: text/markdown` to `/api/markdown/*` (static marketing paths plus `/1shotprompts` prefix) and attaches RFC 8288 `Link` headers on `/`.

### WebMCP (browser agent tools)

On page load, `WebMcp` registers read-only prompt search tools plus a navigation tool via the [WebMCP API](https://webmachinelearning.github.io/webmcp/) (`registerTool`, not `provideContext`). Requires a secure context and a browser with `navigator.modelContext`. Tool definitions live in `app/lib/webmcp-prompts.ts`; add new tools there and mount remains in root layout.

### 6. Navigation & cross-links

Update `app/components/Nav.tsx` and `Footer.tsx` when adding major sections so humans and crawlers can reach new pages.

### 7. Environment variables (Cloudflare Worker)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Plausible analytics |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Google Analytics 4 |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | Public WalletConnect Cloud project id for the `/walletconnect` host. Inlined at build time. The page loads the wallet iframe without it and shows that WalletConnect is not configured. |

## Post-deploy verification

1. `/robots.txt`, `/sitemap.xml`, `/sitemap-ai.xml` — valid on live domain
2. `/.well-known/api-catalog` and `/.well-known/agent-skills/index.json` — valid JSON
3. Homepage response includes expected `Link` discovery headers
4. Lighthouse SEO score 100 on `/`, a solution page, and a blog post
5. Resubmit sitemaps in Google Search Console / Bing Webmaster Tools when URL set changes materially

## vinext notes

- `next.config.ts` is minimal; prefer route handlers over unsupported Next.js conventions (`robots.ts`, `sitemap.ts`, runtime `headers()`).
- Cursor skill for vinext/Cloudflare details: `.agents/skills/migrate-to-vinext/SKILL.md`
- Do not commit secrets (`.env`, API tokens).
