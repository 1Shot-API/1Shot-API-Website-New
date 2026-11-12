import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BlogByline } from "../../components/BlogByline";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { getPostBySlug } from "../../lib/blog";
import {
  BLOG_FAQ,
  CONFIGURE_SNIPPET,
  COST_ROWS,
  GLANCE_ROWS,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  ONE_SHOT_VS_COINBASE_CDP_SLUG,
  ROUNDUP_PATH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
} from "../../lib/blog/1shot-vs-coinbase-cdp-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ONE_SHOT_VS_COINBASE_CDP_SLUG;
const PATH = `/blog/${SLUG}`;
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const VS_PRIVY = "/blog/1shot-vs-privy";
const VS_DYNAMIC = "/blog/1shot-vs-dynamic";
const VS_TURNKEY = "/blog/1shot-vs-turnkey";
const WHAT_ARE = "/blog/what-are-embedded-wallets";
const WHO_CONTROLS = "/blog/who-actually-controls-an-embedded-wallet";
const ONBOARDING = "/blog/stablecoin-onboarding-conversion";
const GAS_GUIDE = "/blog/gas-abstraction-stablecoin-products";
const ARC_ONRAMP = "/blog/1shot-wallet-arc-onramp-kit";
const PRICING = "/pricing";
const ARCHITECTURE = "/docs/embedded-wallet/architecture";
const BRIDGING = "/docs/embedded-wallet/usdc-bridging";
const X402 = "/docs/embedded-wallet/x402-payments";

const linkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: { absolute: SEO_TITLE },
      description: META_DESCRIPTION,
      keywords: [...SEO_KEYWORDS],
      category: postMeta.category,
      alternates: { canonical: PATH },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-snippet": -1,
          "max-image-preview": "large",
          "max-video-preview": -1,
        },
      },
      openGraph: {
        title: SEO_HEADLINE,
        description: META_DESCRIPTION,
        url: absoluteUrl(PATH),
        type: "article",
        publishedTime: postMeta.date,
        modifiedTime: postMeta.modifiedDate ?? postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.seoCategory ?? postMeta.category,
        tags: [...SEO_KEYWORDS],
        images: [
          {
            url: OG_IMAGE,
            width: OG_IMAGE_WIDTH,
            height: OG_IMAGE_HEIGHT,
            alt: OG_IMAGE_ALT,
          },
        ],
      },
      twitter: {
        ...TWITTER_CARD_BASE,
        title: SEO_HEADLINE,
        description: META_DESCRIPTION,
        images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={linkClass}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function DataTable({
  headers,
  children,
}: {
  headers: string[];
  children: ReactNode;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-[40rem] w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-900">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-4 py-3 font-semibold align-bottom">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">{children}</tbody>
      </table>
    </div>
  );
}

export default function OneShotVsCoinbaseCdpBlogPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const dateModified = post.modifiedDate ?? post.date;

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: SEO_HEADLINE,
    description: META_DESCRIPTION,
    url: absoluteUrl(PATH),
    datePublished: post.date,
    dateModified,
    keywords: SEO_KEYWORDS.join(", "),
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          url: post.author.url,
          jobTitle: post.author.title,
        }
      : { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
    },
    image: [absoluteUrl(OG_IMAGE)],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post.seoCategory ?? SEO_CATEGORY,
    about: [
      { "@type": "Thing", name: "Embedded wallet" },
      { "@type": "Thing", name: "Coinbase CDP" },
      { "@type": "Thing", name: "1Shot Wallet" },
    ],
    inLanguage: "en-US",
  };

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: SEO_HEADLINE,
        item: absoluteUrl(PATH),
      },
    ],
  };

  const faqJsonLd = {
    "@type": "FAQPage",
    mainEntity: BLOG_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd, faqJsonLd]} />
      <Nav />
      <main className="pt-20">
        <article className="max-w-3xl mx-auto px-5 sm:px-8 py-12 md:py-20">
          <header className="mb-10 md:mb-12 border-b border-slate-200 pb-8">
            <p className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              {post.category ?? "Blog"}
            </p>
            <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4 leading-tight">
              {SEO_HEADLINE}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              {post.description}
            </p>
            <p className="text-sm text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
              <BlogByline author={post.author} />
              <time dateTime={post.date}>
                {new Date(post.date + "T12:00:00").toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </p>
          </header>

          <div className="mb-10 md:mb-12 w-full min-w-0 max-w-full">
            <img
              src={OG_IMAGE}
              alt={OG_IMAGE_ALT}
              width={OG_IMAGE_WIDTH}
              height={OG_IMAGE_HEIGHT}
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <p>
              If you&apos;re choosing a stablecoin wallet platform for your app,
              Coinbase&apos;s CDP Embedded Wallets and 1Shot Wallet are two
              common options. Both give your users a stablecoin wallet inside
              your app. 1Shot charges zero onramp fee on Arc; Coinbase&apos;s
              onramp FAQ lists card and ACH fees. The differences are in
              pricing, where keys live and how much of Coinbase&apos;s platform
              you sign up for.
            </p>
            <p>
              CDP charges per wallet operation after 5,000 free a month, keeps
              keys in Coinbase-run secure enclaves, and needs a CDP Portal
              project. 1Shot is free at any scale, derives keys entirely on the
              user&apos;s device, and has no account, API key or backend
              component.
            </p>
            <p>
              CDP is the better fit if you want Coinbase&apos;s brand, its
              onramp reach and built-in swaps on Base. 1Shot is the better fit
              if you want costs that don&apos;t grow with usage, fully
              client-side keys, Bitcoin alongside EVM and Solana, or a wallet
              that follows users across apps.
            </p>
            <p>
              Coinbase details below are from its public pricing page and docs
              as of November 8, 2026. This comparison is part of{" "}
              <Link href={ROUNDUP_PATH} className={linkClass}>
                Best Embedded Wallets in 2026
              </Link>
              . See also{" "}
              <Link href={VS_PRIVY} className={linkClass}>
                1Shot vs Privy
              </Link>
              ,{" "}
              <Link href={VS_DYNAMIC} className={linkClass}>
                1Shot vs Dynamic
              </Link>{" "}
              and{" "}
              <Link href={VS_TURNKEY} className={linkClass}>
                1Shot vs Turnkey
              </Link>
              , plus{" "}
              <Link href={WHAT_ARE} className={linkClass}>
                what an embedded wallet is
              </Link>{" "}
              and{" "}
              <Link href={WHO_CONTROLS} className={linkClass}>
                who controls the key
              </Link>
              .
            </p>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                At a glance
              </h2>
              <DataTable
                headers={["", "1Shot Wallet", "Coinbase CDP Embedded Wallets"]}
              >
                {GLANCE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.cdp}</td>
                  </tr>
                ))}
              </DataTable>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What it costs as you grow
              </h2>
              <p>
                CDP is one of the cheaper paid options for small apps, and its
                cost rises with how much users transact. At 100,000 active users
                making 10 wallet operations each a month, CDP&apos;s published
                rate comes to about $4,975 a month. 1Shot stays at $0.
              </p>
              <DataTable
                headers={[
                  "Monthly active users",
                  "Wallet operations (10 per user)",
                  "1Shot Wallet",
                  "Coinbase CDP",
                ]}
              >
                {COST_ROWS.map((row) => (
                  <tr key={row.mau}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.mau}
                    </th>
                    <td className="px-4 py-3 align-top">{row.operations}</td>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.cdp}</td>
                  </tr>
                ))}
              </DataTable>
              <p>How we calculated CDP&apos;s figures:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Rate:</strong> the first 5,000 operations a month are
                  free, then $0.005 each, with no contracts or minimums.
                </li>
                <li>
                  <strong>What counts:</strong> signing a message is 1
                  operation, sending a transaction is 2, and creating an account
                  is 1. Reads are free.
                </li>
                <li>
                  <strong>Our assumption:</strong> 10 operations per user a
                  month (4 sends and 2 signatures). Wallet creation for new
                  users would add to this.
                </li>
              </ul>
              <p>
                With 1Shot, the only usage-based cost is optional: if you
                sponsor gas or let users pay gas in stablecoins on EVM, the
                relayer charges $0.01 per confirmed transaction when gas is
                under $0.01, or gas plus 20% above that.{" "}
                <Link href={PRICING} className={linkClass}>
                  1Shot pricing
                </Link>
                {" · "}
                <ExternalLink href="https://www.coinbase.com/developer-platform/pricing">
                  CDP pricing
                </ExternalLink>
                {" · "}
                <ExternalLink href="https://docs.cdp.coinbase.com/embedded-wallets/pricing">
                  CDP wallet operations
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Where the key lives, and what you trust
              </h2>
              <p>
                Both are self-custodial in the sense that users can export their
                keys and the app never sees them. They differ in where the key
                is used when a user signs.
              </p>
              <p>
                <strong>Coinbase CDP</strong> keeps keys in trusted execution
                environments inside Coinbase&apos;s own infrastructure:
                &quot;CDP handles all private key security inside a Trusted
                Execution Environment.&quot; Every signature happens on
                Coinbase&apos;s servers, so you&apos;re relying on
                Coinbase&apos;s enclaves and its word that key material
                isn&apos;t retained. For many teams, Coinbase&apos;s reputation
                makes that an easy trade.{" "}
                <ExternalLink href="https://www.coinbase.com/developer-platform/discover/launches/embedded-wallets-ga">
                  CDP Embedded Wallets
                </ExternalLink>
              </p>
              <p>
                <strong>1Shot is fully client-side.</strong> Each key is derived
                on the user&apos;s device from their passkey (WebAuthn PRF),
                inside a sandboxed signing frame that can&apos;t make network
                requests. 1Shot&apos;s servers never receive the passkey output
                or any private key. What you trust instead is the wallet code
                served from wallet.1shotapi.com, whose source is public on
                GitHub.{" "}
                <Link href={ARCHITECTURE} className={linkClass}>
                  1Shot architecture
                </Link>
              </p>
              <p>
                Both let users export their key from an isolated frame, and both
                support importing an existing key, so users can move between the
                two.{" "}
                <ExternalLink href="https://docs.cdp.coinbase.com/wallets/using-wallets/import-and-export">
                  CDP import and export
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Integration: accounts, login and your backend
              </h2>
              <p>
                <strong>Account.</strong> CDP needs a free CDP Portal account
                and a project before you start. 1Shot needs nothing: install the
                provider, point it at the hosted wallet, and you&apos;re live.
                On the user side, every step before a first transaction costs
                you users; we&apos;ve written about{" "}
                <Link href={ONBOARDING} className={linkClass}>
                  why stablecoin onboarding loses most users before their first
                  transaction
                </Link>
                .
              </p>
              <p>
                <strong>Login.</strong> CDP comes with its own sign-in (email,
                SMS, Google, Apple, X, Telegram and Sign-In with Ethereum), or
                you can plug in your own identity provider such as Auth0,
                Firebase or Cognito by pointing CDP at your JWKS endpoint. You
                pick one or the other per project. 1Shot doesn&apos;t try to be
                an identity provider: it sits alongside whatever login you
                already have, or users can sign in to your app with their wallet
                using Sign-In with Ethereum.{" "}
                <ExternalLink href="https://docs.cdp.coinbase.com/wallets/authentication/custom-authentication.md">
                  CDP custom authentication
                </ExternalLink>
              </p>
              <p>
                <strong>Backend.</strong> This is where the two differ most. A
                basic CDP wallet runs in the browser with a project ID from the
                CDP Portal and your domains added to its allowlist. But as soon
                as you add Coinbase Onramp, you need server-side code: Coinbase
                requires onramp requests to be authenticated with a JWT or
                session token generated on your backend with a CDP Secret API
                key, which you store as a server secret and expose through your
                own API routes. Server wallets, policies and key import use the
                same server-side credentials.{" "}
                <ExternalLink href="https://docs.cdp.coinbase.com/embedded-wallets/quickstart">
                  CDP Embedded Wallets quickstart
                </ExternalLink>
                {" · "}
                <ExternalLink href="https://docs.cdp.coinbase.com/embedded-wallets/onramp-integration">
                  CDP onramp integration
                </ExternalLink>
                {" · "}
                <ExternalLink href="https://docs.cdp.coinbase.com/onramp-&-offramp/session-token-authentication">
                  Onramp session tokens
                </ExternalLink>
              </p>
              <p>
                1Shot has no backend component at all, onramp included. The
                wallet is an iframe that derives keys with WebAuthn PRF in the
                user&apos;s browser, and the Circle-powered onramp runs inside
                it. There&apos;s no project ID, no domain allowlist, no secret
                to store and no server route to build:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
                <pre className="p-4 text-sm font-mono text-slate-800 whitespace-pre">
                  {CONFIGURE_SNIPPET}
                </pre>
              </div>
              <p>
                CDP also offers native SDKs, including Swift for iOS.{" "}
                <ExternalLink href="https://docs.cdp.coinbase.com/sdks/cdp-sdks-v2/mobile/swift">
                  CDP Swift SDK
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Stablecoin features
              </h2>
              <p>
                <strong>Onramp.</strong> Both offer a built-in USDC onramp
                marketed as fee-free. CDP&apos;s is Coinbase Onramp: free for
                developers, with no-fee USDC promoted on its pricing page,
                though its onramp FAQ lists card and ACH fees and a spread for
                purchases in general. Coinbase discontinued its hosted guest
                checkout on June 30, 2026, in favor of a Headless Onramp API
                that requires app approval. 1Shot&apos;s onramp is powered by
                Circle: users buy USDC by card or bank transfer on Arc with zero
                1Shot fee, and your app doesn&apos;t need approval or KYB.{" "}
                <Link href={ARC_ONRAMP} className={linkClass}>
                  How the 1Shot onramp works
                </Link>
                {" · "}
                <ExternalLink href="https://docs.cdp.coinbase.com/onramp/additional-resources/faq.md">
                  Coinbase Onramp FAQ
                </ExternalLink>
              </p>
              <p>
                <strong>Gas.</strong> Both can hide gas from users. CDP offers
                gas sponsorship through smart accounts. 1Shot&apos;s relayer can
                sponsor gas or let users pay it in stablecoins on 13 EVM
                networks, at a published fee of $0.01 per confirmed transaction,
                or gas plus 20% when gas is over $0.01. More in our guide to{" "}
                <Link href={GAS_GUIDE} className={linkClass}>
                  gas abstraction for stablecoin products
                </Link>
                .
              </p>
              <p>
                <strong>Bridging.</strong> 1Shot moves native USDC between
                Solana and EVM networks in seconds with Circle&apos;s CCTP, and
                sets up a new Solana wallet&apos;s USDC account automatically on
                the first deposit.{" "}
                <Link href={BRIDGING} className={linkClass}>
                  USDC bridging
                </Link>
              </p>
              <p>
                <strong>Swaps and rewards.</strong> CDP has built-in swaps on
                Base, and eligible US-based holders can earn up to 3.60% USDC
                rewards on balances in CDP wallets. 1Shot doesn&apos;t offer
                either.
              </p>
              <p>
                <strong>x402.</strong> Coinbase introduced x402, an open standard
                for paying for APIs and content over HTTP with stablecoins.
                1Shot Wallet supports x402 payments too, so apps can use the
                standard with either wallet.{" "}
                <ExternalLink href="https://www.coinbase.com/developer-platform/discover/launches/x402">
                  Introducing x402
                </ExternalLink>
                {" · "}
                <Link href={X402} className={linkClass}>
                  1Shot x402 payments
                </Link>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Which one to choose
              </h2>
              <p>
                <strong>Choose Coinbase CDP if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You want built-in email, SMS or social sign-in bundled with
                  the wallet.
                </li>
                <li>
                  Your product lives on Base and you want built-in swaps.
                </li>
                <li>
                  You want USDC rewards on balances (currently up to 3.60%, US
                  only).
                </li>
                <li>
                  Coinbase&apos;s brand and scale matter to your users or your
                  security review.
                </li>
                <li>
                  You also need server wallets with policies from the same
                  provider.
                </li>
              </ul>
              <p>
                <strong>Choose 1Shot if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You don&apos;t want wallet costs to grow with how much users
                  transact.
                </li>
                <li>
                  You want keys derived entirely on the user&apos;s device, with
                  no key material on anyone&apos;s servers.
                </li>
                <li>
                  You want a wallet with no account, no API keys and no backend
                  component.
                </li>
                <li>You need Bitcoin alongside Solana and EVM networks.</li>
                <li>
                  You want users to carry one wallet across apps: the same
                  passkey opens the same wallet in every app that embeds 1Shot.
                </li>
                <li>
                  You already have a login system and don&apos;t want your
                  wallet provider to become your identity provider.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                FAQ
              </h2>
              <dl className="space-y-6">
                {BLOG_FAQ.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 md:p-6"
                  >
                    <dt className="font-headline text-base md:text-lg font-semibold text-slate-900 mb-2">
                      {item.question}
                    </dt>
                    <dd className="text-slate-600 text-[15px] sm:text-base leading-relaxed">
                      {item.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Sources
              </h2>
              <p>Coinbase details as published on November 8, 2026:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <ExternalLink href="https://www.coinbase.com/developer-platform/pricing">
                    CDP pricing
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.cdp.coinbase.com/embedded-wallets/pricing">
                    CDP wallet operation pricing
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.coinbase.com/developer-platform/discover/launches/embedded-wallets-ga">
                    CDP Embedded Wallets general availability (October 15, 2025)
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.cdp.coinbase.com/embedded-wallets/faq">
                    CDP Embedded Wallets FAQ
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.cdp.coinbase.com/wallets/authentication/custom-authentication.md">
                    CDP custom authentication
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.cdp.coinbase.com/wallets/using-wallets/import-and-export">
                    CDP key import and export
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.cdp.coinbase.com/onramp/additional-resources/faq.md">
                    Coinbase Onramp FAQ
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.coinbase.com/developer-platform/discover/launches/x402">
                    Introducing x402
                  </ExternalLink>
                </li>
                <li>
                  <Link href={PRICING} className={linkClass}>
                    1Shot pricing
                  </Link>
                  ,{" "}
                  <Link href={ARCHITECTURE} className={linkClass}>
                    1Shot architecture
                  </Link>
                  ,{" "}
                  <Link href={X402} className={linkClass}>
                    1Shot x402 payments
                  </Link>
                </li>
              </ul>
            </section>
          </div>

          <p className="mt-12 pt-8 border-t border-slate-200">
            <Link
              href="/blog"
              className="text-sm font-semibold text-[#239aaa] hover:underline"
            >
              ← All posts
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
