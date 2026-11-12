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
  COST_ROWS,
  GLANCE_ROWS,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  ONE_SHOT_VS_DYNAMIC_SLUG,
  ROUNDUP_PATH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
} from "../../lib/blog/1shot-vs-dynamic-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ONE_SHOT_VS_DYNAMIC_SLUG;
const PATH = `/blog/${SLUG}`;
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const VS_PRIVY = "/blog/1shot-vs-privy";
const VS_TURNKEY = "/blog/1shot-vs-turnkey";
const VS_COINBASE = "/blog/1shot-vs-coinbase-cdp";
const WHAT_ARE = "/blog/what-are-embedded-wallets";
const WHO_CONTROLS = "/blog/who-actually-controls-an-embedded-wallet";
const PRICING = "/pricing";
const WALLET = "/solutions/1shot-wallet";
const ARCHITECTURE = "/docs/embedded-wallet/architecture";
const ONE_PASSKEY = "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet";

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

export default function OneShotVsDynamicBlogPage() {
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
      { "@type": "Thing", name: "Dynamic" },
      { "@type": "Thing", name: "Fireblocks" },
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
              Dynamic is built around connecting the wallets users already have,
              with an embedded wallet for everyone else. 1Shot is built around
              the embedded wallet itself: a passkey wallet on EVM, Solana and
              Bitcoin that&apos;s free at any scale and needs no API key.
            </p>
            <p>
              If most of your users arrive with MetaMask or Phantom,
              Dynamic&apos;s 800+ wallet connectors are hard to beat. If you
              want every user to get a wallet inside your product without
              per-user fees, 1Shot is the simpler, cheaper option.
            </p>
            <p>
              Dynamic&apos;s pricing below is from its public pricing page, now
              hosted by Fireblocks, as of November 4, 2026. This comparison is
              part of{" "}
              <Link href={ROUNDUP_PATH} className={linkClass}>
                Best Embedded Wallets in 2026
              </Link>
              . See also{" "}
              <Link href={VS_PRIVY} className={linkClass}>
                1Shot vs Privy
              </Link>{" "}
              and{" "}
              <Link href={VS_TURNKEY} className={linkClass}>
                1Shot vs Turnkey
              </Link>{" "}
              and{" "}
              <Link href={VS_COINBASE} className={linkClass}>
                1Shot vs Coinbase CDP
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
              <DataTable headers={["", "1Shot Wallet", "Dynamic"]}>
                {GLANCE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.dynamic}</td>
                  </tr>
                ))}
              </DataTable>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What it costs
              </h2>
              <p>
                Dynamic has no free production tier: going live starts at $249 a
                month. At 100,000 monthly active users, its published rates come
                to between $724 and $4,999 a month. 1Shot is $0 at every size.
              </p>
              <DataTable
                headers={[
                  "Monthly active users",
                  "1Shot Wallet",
                  "Dynamic Growth",
                ]}
              >
                {COST_ROWS.map((row) => (
                  <tr key={row.mau}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.mau}
                    </th>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.dynamic}</td>
                  </tr>
                ))}
              </DataTable>
              <p>
                Why the ranges: Dynamic&apos;s pricing page lists overage above
                5,000 users as $0.05 per user in its plan details and $0.005 per
                user in its FAQ. We&apos;ve shown both. Large apps will likely
                be quoted Enterprise pricing instead.
              </p>
              <p>
                <strong>
                  Several features are Enterprise-only at Dynamic,
                </strong>{" "}
                so an app that needs them is in &quot;contact sales&quot;
                territory at any size:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Gas sponsorship on mainnet (EVM and Solana)</li>
                <li>Delegated access for agents and backends in production</li>
                <li>Webhooks, bring-your-own auth and SSO</li>
                <li>The hosted wallet-connect page</li>
              </ul>
              <p>
                With 1Shot, everything is available to every app. The only
                usage-based cost is the optional gas relayer on EVM: $0.01 per
                confirmed transaction, or gas plus 20% when gas is over $0.01.{" "}
                <Link href={PRICING} className={linkClass}>
                  1Shot pricing
                </Link>
                {" · "}
                <ExternalLink href="https://www.fireblocks.com/dynamic-pricing">
                  Dynamic pricing
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Connecting wallets vs embedding one
              </h2>
              <p>
                This is the biggest difference in what the two products are for.
              </p>
              <p>
                <strong>Dynamic</strong> is strongest when your users are
                already crypto-native. It connects 800+ external wallets across
                EVM, Solana and Bitcoin, lets one user link several wallets and
                switch between them, and offers an embedded wallet for people
                who don&apos;t have one. Fireblocks says Dynamic has onboarded
                more than 50 million users.{" "}
                <ExternalLink href="https://www.dynamic.xyz/docs/react/wallets/external-wallets/multi-wallet">
                  Dynamic multi-wallet
                </ExternalLink>
              </p>
              <p>
                <strong>1Shot</strong> is for products where most users have
                never owned a wallet: fintech and neobank apps, payouts,
                marketplaces, savings apps. Every user gets a wallet the moment
                they create a passkey, with no seed phrase, no extension and no
                extra app. It doesn&apos;t connect external wallets, so
                it&apos;s not the right fit if your users expect to sign in with
                MetaMask.{" "}
                <Link href={WALLET} className={linkClass}>
                  How 1Shot Wallet works
                </Link>
              </p>
              <p>
                Many apps need both: an embedded wallet for new users and a
                connector for existing crypto users. If you only need to connect
                EVM wallets,{" "}
                <ExternalLink href="https://github.com/rainbow-me/rainbowkit">
                  RainbowKit
                </ExternalLink>{" "}
                is a free, open-source alternative to a paid connector, and it
                can sit alongside 1Shot in the same app.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Custody, export, chains and onramps
              </h2>
              <p>
                <strong>Custody.</strong> Dynamic uses threshold MPC: one key
                share stays on the user&apos;s device and a second share, held
                by Dynamic, signs inside a secure enclave on its servers. No
                complete key exists in one place, which is a real strength. But
                Dynamic&apos;s share and signing service take part in every
                transaction, so you&apos;re trusting servers you can&apos;t
                inspect to handle that share correctly and stay online. 1Shot is
                fully client-side: each key is derived on the user&apos;s device
                from their passkey (WebAuthn PRF), in a sandboxed signing frame
                with no network access, and 1Shot&apos;s servers never receive
                the passkey output or any key. What you trust instead is the
                wallet code served from wallet.1shotapi.com, whose source is
                public.{" "}
                <ExternalLink href="https://www.dynamic.xyz/docs/wallets/mpc/overview">
                  Dynamic MPC
                </ExternalLink>
                {" · "}
                <Link href={ARCHITECTURE} className={linkClass}>
                  1Shot architecture
                </Link>
              </p>
              <p>
                <strong>Key export.</strong> Dynamic users can export by
                default, but developers can switch export off in the console.
                1Shot users can always export the key for each chain, and no app
                setting removes that.{" "}
                <ExternalLink href="https://www.dynamic.xyz/docs/react/wallets/embedded-wallets/mpc/import-export">
                  Dynamic key export
                </ExternalLink>
              </p>
              <p>
                <strong>Chains.</strong> Dynamic supports more: EVM, Solana,
                Bitcoin, Sui, TON, Stellar and Tron fully, plus several
                experimental chains. 1Shot covers 13 EVM networks, Solana and
                Bitcoin from a single passkey.{" "}
                <Link href={ONE_PASSKEY} className={linkClass}>
                  One passkey, three chains
                </Link>
              </p>
              <p>
                <strong>Onramps.</strong> Dynamic offers Coinbase Onramp,
                including Apple Pay guest checkout for US users up to $500 a
                week; fees are quoted per order. 1Shot&apos;s built-in onramp,
                powered by Circle, lets users buy USDC by card or bank transfer,
                with zero 1Shot onramp fee on Arc, and your app doesn&apos;t
                need KYB.{" "}
                <ExternalLink href="https://www.dynamic.xyz/docs/react/money-and-funding/coinbase-onramp">
                  Dynamic onramp
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Which one to choose
              </h2>
              <p>
                <strong>Choose Dynamic if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Many of your users already have wallets and expect to connect
                  them.
                </li>
                <li>You need chains beyond EVM, Solana and Bitcoin.</li>
                <li>
                  You don&apos;t have a login system yet and want email, SMS and
                  social sign-in bundled with the wallet.
                </li>
                <li>
                  You want Fireblocks&apos; backing, SOC 2 Type II and CCSS
                  Level 3, and you&apos;re comfortable with Enterprise pricing
                  for gas sponsorship and delegated access.
                </li>
              </ul>
              <p>
                <strong>Choose 1Shot if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Most of your users are new to crypto and should get a wallet
                  without installing anything.
                </li>
                <li>
                  You want users to carry one wallet across apps: the same
                  passkey opens the same wallet in every app that embeds 1Shot.
                </li>
                <li>
                  You want to launch in production for free with no backend
                  component: no dashboard account, no environment ID, just a
                  client-side iframe.
                </li>
                <li>
                  You need gas sponsorship, stablecoin gas or agent permissions
                  without an Enterprise contract.
                </li>
                <li>
                  You&apos;re building on stablecoins and want a USDC onramp
                  with zero 1Shot fee on Arc that doesn&apos;t require your own
                  KYB.
                </li>
                <li>You want users to always be able to export their keys.</li>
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
              <p>Dynamic details as published on November 4, 2026:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <ExternalLink href="https://www.fireblocks.com/dynamic-pricing">
                    Dynamic pricing (Fireblocks)
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.fireblocks.com/blog/fireblocks-acquires-dynamic">
                    Fireblocks acquires Dynamic
                  </ExternalLink>{" "}
                  and{" "}
                  <ExternalLink href="https://www.fireblocks.com/dynamic">
                    Dynamic product page
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.dynamic.xyz/docs/wallets/mpc/overview">
                    Dynamic MPC wallets
                  </ExternalLink>{" "}
                  and{" "}
                  <ExternalLink href="https://www.dynamic.xyz/docs/react/wallets/embedded-wallets/mpc/import-export">
                    key import/export
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.dynamic.xyz/docs/react/wallets/external-wallets/multi-wallet">
                    Dynamic multi-wallet
                  </ExternalLink>{" "}
                  and{" "}
                  <ExternalLink href="https://www.dynamic.xyz/docs/connections/overview">
                    connections
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.dynamic.xyz/docs/overview/migrations/zerodev-to-native-gas-sponsorship">
                    Dynamic gas sponsorship
                  </ExternalLink>{" "}
                  and{" "}
                  <ExternalLink href="https://www.dynamic.xyz/docs/react/smart-wallets/svm-gas-sponsorship">
                    Solana gas sponsorship
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.dynamic.xyz/docs/overview/wallets/embedded-wallets/mpc/delegated-access/overview">
                    Dynamic delegated access
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.dynamic.xyz/docs/react/money-and-funding/coinbase-onramp">
                    Dynamic Coinbase onramp
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.dynamic.xyz/docs/react/reference/quickstart">
                    Dynamic quickstart
                  </ExternalLink>
                </li>
                <li>
                  <Link href={PRICING} className={linkClass}>
                    1Shot pricing
                  </Link>{" "}
                  and{" "}
                  <Link href={WALLET} className={linkClass}>
                    1Shot Wallet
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
