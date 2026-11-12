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
  BEST_EMBEDDED_WALLETS_SLUG,
  BLOG_FAQ,
  DESIGN_ROWS,
  FEATURE_ROWS,
  GAS_ONRAMP_ROWS,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  PRICING_ROWS,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  VS_COINBASE_CDP_PATH,
  VS_DYNAMIC_PATH,
  VS_PRIVY_PATH,
  VS_TURNKEY_PATH,
} from "../../lib/blog/best-embedded-wallets-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = BEST_EMBEDDED_WALLETS_SLUG;
const PATH = `/blog/${SLUG}`;
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const PRICING = "/pricing";
const WALLET = "/solutions/1shot-wallet";
const ARCHITECTURE = "/docs/embedded-wallet/architecture";
const ONE_PASSKEY = "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet";
const PARA_PORTABILITY = "https://docs.getpara.com/v2/concepts/portability";
const RAINBOW_KIT = "https://www.rainbowkit.com/";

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

function TextLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  if (external) return <ExternalLink href={href}>{children}</ExternalLink>;
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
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
      <table className="min-w-[48rem] w-full text-left text-sm">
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

export default function BestEmbeddedWalletsBlogPage() {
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
      { "@type": "Thing", name: "Privy" },
      { "@type": "Thing", name: "Dynamic" },
      { "@type": "Thing", name: "Turnkey" },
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
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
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
              We compared seven embedded wallet providers on what they cost at
              1,000 to 1,000,000 users, how keys are held, which chains they
              support and what you need to integrate. Prices are from each
              provider&apos;s public pricing page as of November 4, 2026, except
              Coinbase CDP, which was checked November 8, 2026.
            </p>
            <p>
              The short version: 1Shot is the only one that&apos;s free at every
              scale with no API key. Privy, Dynamic, Turnkey, Para, thirdweb and
              Coinbase CDP all charge per user, per signature or per wallet
              operation, and each has strengths 1Shot doesn&apos;t, covered
              below.
            </p>
            <p>
              We make 1Shot, so we&apos;ve linked every competitor figure to its
              source. If something is out of date, email{" "}
              <ExternalLink href="mailto:info@1shotapi.com">
                info@1shotapi.com
              </ExternalLink>{" "}
              and we&apos;ll fix it.
            </p>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What each one costs per month
              </h2>
              <p>
                At 100,000 monthly active users, published list prices range
                from $0 (1Shot) to about $6,500 (Privy). Above that, most
                providers move you to Enterprise pricing through sales.
              </p>
              <DataTable
                headers={[
                  "Provider",
                  "Billed on",
                  "1,000 users",
                  "10,000 users",
                  "100,000 users",
                  "1,000,000 users",
                ]}
              >
                {PRICING_ROWS.map((row) => (
                  <tr key={row.provider}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      <TextLink href={row.href} external={row.external}>
                        {row.provider}
                      </TextLink>
                    </th>
                    <td className="px-4 py-3 align-top">{row.billedOn}</td>
                    <td className="px-4 py-3 align-top">{row.at1k}</td>
                    <td className="px-4 py-3 align-top">{row.at10k}</td>
                    <td className="px-4 py-3 align-top">{row.at100k}</td>
                    <td className="px-4 py-3 align-top">{row.at1m}</td>
                  </tr>
                ))}
              </DataTable>
              <p>How to read this table:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Wallet costs only.</strong> Gas, RPC, server wallets,
                  extra seats and onramp fees aren&apos;t included.
                </li>
                <li>
                  <strong>Dynamic</strong> lists its overage as $0.05 per user
                  in one place and $0.005 in another on the same page, so we
                  show both.
                </li>
                <li>
                  <strong>Privy</strong> includes 50,000 signatures a month,
                  then $0.01 each. Above 10,000 users it switches to a $2,000
                  base plus $0.05 per user.
                </li>
                <li>
                  <strong>Coinbase CDP</strong> includes 5,000 wallet operations
                  a month free, then $0.005 each. We assumed 10 operations per
                  user a month (4 sends and 2 signatures). Signing a message is
                  1 operation, sending a transaction is 2, and creating an
                  account is 1. Reads are free.
                </li>
                <li>
                  <strong>Turnkey</strong> charges per signature. We assumed 5
                  signatures per user per month on the $99 Pro plan ($0.05
                  each). Pro includes up to 2,000 wallets and Turnkey
                  doesn&apos;t list a price for more, so larger sizes show as
                  not listed.
                </li>
                <li>
                  <strong>thirdweb</strong> removed its free plan in July 2026;
                  Growth is $99 a month with the first 1,000 wallets included,
                  then $0.015 per wallet up to 100,000 and $0.01 after.
                  thirdweb doesn&apos;t say whether rates are graduated; we
                  assumed each rate applies only within its range.
                </li>
                <li>
                  <strong>1Shot&apos;s</strong> optional gas relayer on EVM
                  charges $0.01 per confirmed transaction (or gas plus 20% when
                  gas is over $0.01).{" "}
                  <Link href={PRICING} className={linkClass}>
                    1Shot pricing
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Features compared
              </h2>
              <DataTable
                headers={[
                  "Provider",
                  "Key model",
                  "Chains",
                  "API key or account to integrate",
                  "Can the app block key export?",
                  "Login methods",
                ]}
              >
                {FEATURE_ROWS.map((row) => (
                  <tr key={row.provider}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.provider}
                    </th>
                    <td className="px-4 py-3 align-top">{row.keyModel}</td>
                    <td className="px-4 py-3 align-top">{row.chains}</td>
                    <td className="px-4 py-3 align-top">{row.account}</td>
                    <td className="px-4 py-3 align-top">{row.exportBlocked}</td>
                    <td className="px-4 py-3 align-top">{row.login}</td>
                  </tr>
                ))}
              </DataTable>
              <DataTable
                headers={[
                  "Provider",
                  "Gas in stablecoins",
                  "Built-in fiat onramp",
                ]}
              >
                {GAS_ONRAMP_ROWS.map((row) => (
                  <tr key={row.provider}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.provider}
                    </th>
                    <td className="px-4 py-3 align-top">{row.gas}</td>
                    <td className="px-4 py-3 align-top">{row.onramp}</td>
                  </tr>
                ))}
              </DataTable>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Where the key lives when users sign
              </h2>
              <p>
                All seven call themselves non-custodial, but there are three very
                different designs, and they differ in what you have to take on
                trust.
              </p>
              <DataTable
                headers={[
                  "Design",
                  "Providers",
                  "Where signing happens",
                  "What you trust",
                ]}
              >
                {DESIGN_ROWS.map((row) => (
                  <tr key={row.design}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.design}
                    </th>
                    <td className="px-4 py-3 align-top">{row.providers}</td>
                    <td className="px-4 py-3 align-top">{row.signing}</td>
                    <td className="px-4 py-3 align-top">{row.trust}</td>
                  </tr>
                ))}
              </DataTable>
              <p>
                With enclave and MPC designs, key material or a key share sits
                on infrastructure you can&apos;t inspect, so you can&apos;t
                independently confirm how it&apos;s handled. With 1Shot
                there&apos;s no server-side share at all.{" "}
                <Link href={ARCHITECTURE} className={linkClass}>
                  1Shot architecture
                </Link>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Each provider in brief
              </h2>
              <p>
                <strong>
                  1Shot: best for stablecoin and multi-chain apps that
                  don&apos;t want per-user costs.
                </strong>{" "}
                Free at any scale, with no backend component: it&apos;s a
                client-side iframe, so there&apos;s no API key, no server SDK
                and no tokens to verify. One passkey gives each user EVM,
                Solana and Bitcoin wallets. Wallets are portable by default: the
                same passkey opens the same wallet in every app that embeds
                1Shot, with no extra setup from you. Built-in USDC onramp with
                zero 1Shot fee on Arc, stablecoin gas and Circle CCTP bridging.
                It isn&apos;t an identity provider, so it works alongside your
                existing login (or SIWE) and doesn&apos;t offer email or social
                sign-in itself. Trade-offs: fewer chains and a younger company
                than the others here.{" "}
                <Link href={WALLET} className={linkClass}>
                  1Shot Wallet
                </Link>
              </p>
              <p>
                <strong>
                  Privy: best for consumer apps that need many login options
                  and enterprise assurance.
                </strong>{" "}
                Now part of Stripe, with SOC 2 Type II, broad SDKs including
                mobile and Unity, and customers like Ramp and Klarna. Costs
                climb quickly past 10,000 users.{" "}
                <Link href={VS_PRIVY_PATH} className={linkClass}>
                  1Shot vs Privy
                </Link>
              </p>
              <p>
                <strong>
                  Dynamic: best for apps whose users mostly bring their own
                  wallets.
                </strong>{" "}
                Connects 800+ external wallets and supports the widest chain
                list here, including Bitcoin. Owned by Fireblocks since October
                2025. There&apos;s no free production tier, and features like
                mainnet gas sponsorship and delegated access are
                Enterprise-only.{" "}
                <Link href={VS_DYNAMIC_PATH} className={linkClass}>
                  1Shot vs Dynamic
                </Link>
              </p>
              <p>
                <strong>
                  Coinbase CDP: best for apps that want Coinbase&apos;s brand,
                  Base swaps and a built-in USDC onramp.
                </strong>{" "}
                The first 5,000 wallet operations a month are free, then $0.005
                each, so 100,000 users at 10 operations each is about $4,975 a
                month. Keys stay in Coinbase enclaves. A basic wallet needs a
                free CDP Portal project; the onramp, server wallets and key
                import need your backend and a CDP Secret API key. There is one
                wallet per user per project, and it works only on the origin
                where it was created. Chains are EVM and Solana, with no
                Bitcoin. Built-in swaps on Base and x402 payments.{" "}
                <Link href={VS_COINBASE_CDP_PATH} className={linkClass}>
                  1Shot vs Coinbase CDP
                </Link>
              </p>
              <p>
                <strong>
                  Turnkey: best for teams that want low-level key
                  infrastructure and fine-grained policies.
                </strong>{" "}
                Hardware-backed enclaves, an expressive policy engine and strong
                agent tooling, used by Polymarket and World App among others.
                Per-signature pricing adds up for active consumer apps, and Pro
                includes only 2,000 wallets, with no listed price beyond that.{" "}
                <Link href={VS_TURNKEY_PATH} className={linkClass}>
                  1Shot vs Turnkey
                </Link>
              </p>
              <p>
                <strong>
                  Para: best for teams that want predictable per-user pricing
                  with a free tier.
                </strong>{" "}
                No per-signature fees, a free tier of 1,200 users and a
                polished login modal with many sign-in options. Like 1Shot,
                Para offers wallets that work across apps; with Para&apos;s
                universal wallets, users approve permissions for each app and
                Para keeps an allow-list of participating apps. No Bitcoin
                support documented.{" "}
                <ExternalLink href={PARA_PORTABILITY}>
                  Para portability
                </ExternalLink>
              </p>
              <p>
                <strong>
                  thirdweb: best for EVM teams that want wallets, RPC,
                  contracts and payments from one vendor.
                </strong>{" "}
                Covers 2,500+ EVM chains with low per-wallet rates at scale,
                but requires a paid plan from $99 a month and charges a 2.5%
                surcharge on sponsored mainnet gas.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How to choose
              </h2>
              <p>Start with the questions that rule providers out:</p>
              <ol className="list-decimal space-y-3 pl-5">
                <li>
                  <strong>Who should own login?</strong> 1Shot doesn&apos;t try
                  to be your identity provider. If you already use Auth0,
                  Cognito or another SSO provider, 1Shot sits alongside it and
                  leaves your login flow alone. If you don&apos;t have one,
                  users can sign in to your app with their 1Shot wallet through
                  Sign-In with Ethereum (SIWE) or Sign In With Solana. Privy,
                  Dynamic and Para bundle authentication with the wallet: they
                  can accept tokens from providers like Auth0, but the wallet
                  provider then sits in your login path (at Dynamic,
                  bring-your-own auth is Enterprise-only), and Privy and Para
                  bill on authenticated users. Coinbase CDP also bundles email,
                  SMS and social sign-in, or accepts your own identity provider
                  via JWT, and its onramp needs a backend secret. If most of
                  your users bring their own wallet, look at Dynamic or the
                  open-source{" "}
                  <ExternalLink href={RAINBOW_KIT}>RainbowKit</ExternalLink>.
                </li>
                <li>
                  <strong>What will it cost at your target scale?</strong> Price
                  your 12-month user goal, not today&apos;s count. Per-user,
                  per-signature and per-operation fees are small at 1,000 users
                  and significant at 100,000.
                </li>
                <li>
                  <strong>Which chains do you need?</strong> Full Bitcoin send
                  support narrows these seven to 1Shot and Dynamic. Coinbase CDP
                  covers EVM and Solana. Many EVM chains favors thirdweb or
                  Privy.
                </li>
                <li>
                  <strong>Should users keep one wallet across apps?</strong>{" "}
                  With 1Shot, the same passkey opens the same wallet in any app
                  that embeds it. Para&apos;s universal wallets also travel
                  between participating apps. Coinbase CDP does not: one wallet
                  per user per project, and only on the origin where it was
                  created.
                </li>
                <li>
                  <strong>Can users leave with their keys?</strong> Check
                  whether the provider lets your app disable export, and what
                  happens to wallets if you switch providers.
                </li>
                <li>
                  <strong>How will users get funds in?</strong> An onramp that
                  needs your own KYB can add weeks before launch.
                </li>
                <li>
                  <strong>What does your security review require?</strong> SOC 2
                  reports and audits matter to some buyers more than features.
                </li>
              </ol>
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
              <p>
                All checked November 4, 2026. Coinbase CDP figures were checked
                November 8, 2026.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Privy:</strong>{" "}
                  <ExternalLink href="https://www.privy.io/pricing">
                    pricing
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.privy.io/guide/security/architecture">
                    security architecture
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.privy.io/wallets/overview/chains">
                    chains
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.privy.io/wallets/wallets/export">
                    key export
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.privy.io/wallets/funding/fiat-onramp">
                    onramps
                  </ExternalLink>
                </li>
                <li>
                  <strong>Dynamic:</strong>{" "}
                  <ExternalLink href="https://www.fireblocks.com/dynamic-pricing">
                    pricing
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://www.fireblocks.com/blog/fireblocks-acquires-dynamic">
                    Fireblocks acquisition
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://www.dynamic.xyz/docs/wallets/mpc/overview">
                    MPC wallets
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://www.dynamic.xyz/docs/react/wallets/embedded-wallets/mpc/import-export">
                    key export
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://www.dynamic.xyz/docs/overview/migrations/zerodev-to-native-gas-sponsorship">
                    gas sponsorship
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://www.dynamic.xyz/docs/react/money-and-funding/coinbase-onramp">
                    onramp
                  </ExternalLink>
                </li>
                <li>
                  <strong>Turnkey:</strong>{" "}
                  <ExternalLink href="https://www.turnkey.com/pricing">
                    pricing
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.turnkey.com/concepts/overview">
                    architecture
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.turnkey.com/features/networks/overview">
                    networks
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.turnkey.com/wallets/export-wallets">
                    key export
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.turnkey.com/products/embedded-wallets/features/fiat-on-ramp">
                    onramp
                  </ExternalLink>
                </li>
                <li>
                  <strong>Para:</strong>{" "}
                  <ExternalLink href="https://www.getpara.com/pricing">
                    pricing
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.getpara.com/v3/concepts/security">
                    security
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.getpara.com/v3/introduction/chain-support">
                    chains
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.getpara.com/v2/concepts/portability">
                    portability
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.getpara.com/v2/react/guides/customization/export-private-key">
                    key export
                  </ExternalLink>
                </li>
                <li>
                  <strong>thirdweb:</strong>{" "}
                  <ExternalLink href="https://thirdweb.com/pricing">
                    pricing
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://portal.thirdweb.com/wallets/security">
                    wallet security
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://portal.thirdweb.com/wallets/faq">
                    wallet FAQ
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://portal.thirdweb.com/payments/onramp-providers">
                    onramp providers
                  </ExternalLink>
                </li>
                <li>
                  <strong>Coinbase CDP:</strong>{" "}
                  <ExternalLink href="https://www.coinbase.com/developer-platform/pricing">
                    pricing
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.cdp.coinbase.com/embedded-wallets/pricing">
                    wallet operations
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://www.coinbase.com/developer-platform/discover/launches/embedded-wallets-ga">
                    embedded wallets
                  </ExternalLink>
                  ,{" "}
                  <ExternalLink href="https://docs.cdp.coinbase.com/onramp/additional-resources/faq.md">
                    onramp FAQ
                  </ExternalLink>
                </li>
                <li>
                  <strong>1Shot:</strong>{" "}
                  <Link href={PRICING} className={linkClass}>
                    pricing
                  </Link>
                  ,{" "}
                  <Link href={WALLET} className={linkClass}>
                    1Shot Wallet
                  </Link>
                  ,{" "}
                  <Link href={ONE_PASSKEY} className={linkClass}>
                    one passkey, three chains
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
