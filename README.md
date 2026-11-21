# 1Shot API Marketing Site

Marketing site for 1Shot API, built with **[vinext](https://github.com/hi-ogawa/vinext)** (Vite-powered Next.js reimplementation) and deployed to **Cloudflare Workers**.

## Stack

- **Framework:** vinext (Next.js App Router on Vite 8)
- **UI:** React 19 + Tailwind CSS v4 (CSS-first `@theme` config)
- **Runtime:** Cloudflare Workers (via `@cloudflare/vite-plugin`)
- **CI/CD:** GitHub Actions → `wrangler`/`vinext deploy`
- **Language:** TypeScript

## Local development

```bash
yarn install
yarn dev
```

The dev server starts at `http://localhost:5173` with HMR. File layout follows Next.js App Router conventions; no `next/*` imports need rewriting — vinext shims them.

## Scripts

| Script            | Purpose                                                |
| ----------------- | ------------------------------------------------------ |
| `yarn dev`         | Vite dev server with HMR                               |
| `yarn build`       | Production build (multi-environment App Router)        |
| `yarn start`       | Run the built output locally                           |
| `yarn deploy`      | Build + deploy to Cloudflare Workers (production)      |
| `yarn preview`     | Build + deploy to a Workers preview environment        |
| `yarn lint`        | Lint (delegates to eslint/oxlint)                      |
| `yarn check:doc-meta`     | Validate docs page meta descriptions            |
| `yarn check:home-markdown`     | Validate homepage agent markdown alignment |
| `yarn cf-typegen`     | Generate TypeScript types from `wrangler.jsonc`     |

## Project structure

```
app/
  layout.tsx            Root HTML shell + fonts + metadata
  page.tsx              Marketing home page
  globals.css           Tailwind v4 entry + @theme tokens + custom utilities
  components/
    Nav.tsx             Top navigation
    Hero.tsx            Hero section w/ embedded wallet preview
    HomeProductJourney.tsx  Signup-to-stablecoin journey steps
    HomeEnterpriseBenefits.tsx  Stablecoin payment benefits grid
    OKXCustomerSpotlight.tsx    OKX Gas Station case study + stats
    HomeUseCases.tsx    Vertical use-case cards
    HomeTechnicalSection.tsx  Architecture trust points + OWS embed sample
    OwsProxyTerminal.tsx  Shared OWSProxy code sample (also in agent markdown)
    FinalCta.tsx        Bottom call-to-action
    Footer.tsx          Footer
    Icon.tsx            Lucide icon wrapper (maps Material-style names via lib/icon-map.ts)
  lib/
    icon-map.ts         Material-style name → Lucide component registry
public/
  favicon.svg
  images/
    hero-wallet.jpg     Hero visualization background
    tech-pattern.jpg    Feature card accent pattern
vite.config.ts          vinext + Cloudflare + Tailwind plugins
wrangler.jsonc          Cloudflare Workers config
next.config.ts          Next.js config (consumed by vinext)
.github/workflows/
  deploy.yml            CI: build & deploy on push to main
```

## Deploying to Cloudflare Workers

### One-time Cloudflare setup

1. Sign in at <https://dash.cloudflare.com/>.
2. Find your **Account ID**: it's shown on the right side of the Workers & Pages dashboard, or in the URL after `/accounts/` when you're in the dashboard (e.g. `https://dash.cloudflare.com/abc123.../workers-and-pages`).
3. Create an **API Token** scoped for Workers deploys:
   - Go to <https://dash.cloudflare.com/profile/api-tokens>
   - Click **Create Token** → **Create Custom Token**
   - Token name: `oneshot-marketing-deploy`
   - Permissions:
     - `Account` → `Workers Scripts` → **Edit**
     - `Account` → `Workers Routes` → **Edit** (only needed if using a custom domain)
     - `Account` → `Account Settings` → **Read**
     - `User` → `User Details` → **Read**
   - Account Resources: include the account you chose above.
   - Zone Resources: `All zones` (only needed if using a custom domain).
   - Click **Continue** → **Create Token** and copy the value — you'll only see it once.

### One-time GitHub setup

In your GitHub repository, go to **Settings → Secrets and variables → Actions** and add two repository secrets:

| Secret name             | Value                                      |
| ----------------------- | ------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`  | The API token you just created             |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare Account ID                 |

The default workflow environment is named `production`. If you want a manual approval gate, create a GitHub Environment called `production` under **Settings → Environments** and add the same two secrets there instead (they'll take precedence over repo-level secrets when the workflow runs in that environment).

### First deploy

Once the secrets are in place, push to `main`:

```bash
git add .
git commit -m "Initial marketing site"
git push origin main
```

The workflow will build and deploy automatically. Successful deploys show the URL in the job logs — by default `https://oneshot-marketing.<your-subdomain>.workers.dev`.

You can also trigger a deploy manually from the **Actions** tab → **Deploy to Cloudflare Workers** → **Run workflow**, and optionally choose `preview` to deploy to a preview worker environment.

### Deploying locally

```bash
npx wrangler login    # first time only
yarn deploy
```

## Adding a custom domain later

1. Add the domain to your Cloudflare account (as a zone).
2. Update `wrangler.jsonc` with a `routes` entry or a `workers_dev: false` + `route` / `routes` configuration. Example:

   ```jsonc
   {
     "routes": [{ "pattern": "1shotapi.com", "custom_domain": true }]
   }
   ```

3. Make sure the API token used in CI has **Zone → Workers Routes → Edit** permission for that zone.

## SEO, analytics, and search verification

All SEO-related constants live in [`app/lib/site.ts`](app/lib/site.ts). Update that file when the production URL, tagline, or social handles change — root metadata, canonical URLs, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, and JSON-LD all read from it.

### Environment variables

Set these on your Cloudflare Worker (or in a local `.env` for testing):

| Variable                                  | Purpose                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`                    | Canonical site origin (production: `https://1shotapi.com`). Drives `metadataBase`, sitemap, JSON-LD. Set on every production build (CI does this). |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`    | Google Search Console meta-tag verification value (the HTML tag content).                 |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`            | Enables Plausible. Set to the domain registered in Plausible (e.g. `1shotapi.com`).       |
| `NEXT_PUBLIC_PLAUSIBLE_SRC`               | (optional) Override the Plausible script URL for self-hosted instances.                    |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID`          | Enables Google Analytics 4. Use the `G-XXXXXXXXXX` measurement ID.                        |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`    | Public WalletConnect Cloud project id for `/walletconnect`. Inlined at build time. Without it the page still loads the wallet and shows that WalletConnect is not configured. |

If none of the analytics variables are set, no tracking script is emitted.

### Post-deploy checklist

1. In Cloudflare, disable or relax managed robots/content-signal bot blocking so AI crawlers are not injected as `Disallow` in `robots.txt`.
2. Hit `/robots.txt`, `/sitemap.xml`, and `/sitemap-ai.xml` on the live domain and confirm they render correctly.
3. Submit the sitemap in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters).
4. Run a fresh Lighthouse audit on `/`, a solution page, and the blog post; the SEO score should be 100.
5. Validate rich results with the [Rich Results Test](https://search.google.com/test/rich-results) (expect `Organization`, `WebSite`, and `Article` on the blog post).
6. Re-check social cards with the [Twitter Card Validator](https://cards-dev.twitter.com/validator) and the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
7. After canonical URL changes: confirm `www` still 301s to apex (`curl -I https://www.1shotapi.com/`), view-source canonical/`og:url` on `/`, a doc, and a blog post use `https://1shotapi.com`, and resubmit sitemaps in Google Search Console.

## Notes on vinext

- `next/*` imports (`next/link`, `next/image`, `next/server`, etc.) work as-is — do not rewrite them.
- `next.config.ts` is read by vinext for redirects, rewrites, headers, i18n, images, and env.
- For Cloudflare bindings (KV, R2, D1, AI, etc.) use `import { env } from "cloudflare:workers"` inside server components or route handlers. See [migrate-to-vinext skill](./.agents/skills/migrate-to-vinext/SKILL.md) for details.
- The skill is a Cursor agent skill; see `.agents/skills/migrate-to-vinext/` for full reference docs.
