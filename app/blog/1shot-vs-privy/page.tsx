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
  ONE_SHOT_VS_PRIVY_SLUG,
  ROUNDUP_PATH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
} from "../../lib/blog/1shot-vs-privy-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ONE_SHOT_VS_PRIVY_SLUG;
const PATH = `/blog/${SLUG}`;
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const VS_DYNAMIC = "/blog/1shot-vs-dynamic";
const VS_TURNKEY = "/blog/1shot-vs-turnkey";
const VS_COINBASE = "/blog/1shot-vs-coinbase-cdp";
const WHAT_ARE = "/blog/what-are-embedded-wallets";
const WHO_CONTROLS = "/blog/who-actually-controls-an-embedded-wallet";
const RIP_ESSAY = "/blog/rip-embedded-wallets-stop-paying-privy";
const PRICING = "/pricing";
const WALLET = "/solutions/1shot-wallet";
const ARCHITECTURE = "/docs/embedded-wallet/architecture";
const QUICKSTART = "/docs/quickstarts/1shot-wallet";
const NETWORKS = "/docs/relayer/get-started/overview";
const GITHUB = "https://github.com/1Shot-API/embedded-wallet";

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

export default function OneShotVsPrivyBlogPage() {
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
              Privy and 1Shot both give your users a self-custodial wallet
              inside your app, but they&apos;re priced and built very
              differently. Privy charges by monthly active user, signature and
              transaction volume, and needs an app ID from its dashboard. 1Shot
              Wallet is free at any scale and needs no account or API key.
            </p>
            <p>
              Privy, now part of Stripe, is the more established platform, with
              more login options and a deeper enterprise feature set. 1Shot is
              the better fit if you want stablecoin and multi-chain wallets
              without per-user costs, or you want users to always be able to
              take their keys with them.
            </p>
            <p>
              Pricing below is from Privy&apos;s public pricing page as of
              November 4, 2026. This comparison is part of{" "}
              <Link href={ROUNDUP_PATH} className={linkClass}>
                Best Embedded Wallets in 2026
              </Link>
              . See also{" "}
              <Link href={VS_DYNAMIC} className={linkClass}>
                1Shot vs Dynamic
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
              . The opinion piece is{" "}
              <Link href={RIP_ESSAY} className={linkClass}>
                RIP Embedded Wallets
              </Link>
              .
            </p>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                At a glance
              </h2>
              <DataTable headers={["", "1Shot Wallet", "Privy"]}>
                {GLANCE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.privy}</td>
                  </tr>
                ))}
              </DataTable>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What it costs as you grow
              </h2>
              <p>
                At 100,000 monthly active users, Privy&apos;s published
                pay-as-you-go rates come to about $6,500 a month for users
                alone. 1Shot Wallet stays at $0.
              </p>
              <DataTable
                headers={[
                  "Monthly active users",
                  "1Shot Wallet",
                  "Privy (published rates)",
                ]}
              >
                {COST_ROWS.map((row) => (
                  <tr key={row.mau}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.mau}
                    </th>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.privy}</td>
                  </tr>
                ))}
              </DataTable>
              <p>How we calculated Privy&apos;s figures:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Users only.</strong> Every plan includes 50,000
                  signatures a month; above that Privy charges $0.01 per
                  signature. At 5 signatures per user, 100,000 users adds about
                  $4,500 a month.
                </li>
                <li>
                  <strong>List prices.</strong> Privy recommends Enterprise for
                  large apps, which is priced through sales and is likely lower
                  than these pay-as-you-go figures.
                </li>
                <li>
                  <strong>Our assumption:</strong> the $2,000 pay-as-you-go base
                  replaces the plan fee. Privy&apos;s page doesn&apos;t say.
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
                <ExternalLink href="https://www.privy.io/pricing">
                  Privy pricing
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Custody, key export and lock-in
              </h2>
              <p>
                Both wallets are called non-custodial, but they mean different
                things. The real question is where the private key is used when
                a user signs, and what you have to take on trust.
              </p>
              <p>
                <strong>Privy</strong> splits each key into shares. By default,
                one share lives in an AWS Nitro Enclave and an encrypted auth
                share is stored by Privy. When a user signs, the shares are
                combined and the complete private key exists, briefly, inside an
                enclave running on Privy&apos;s infrastructure. Privy says it
                never stores a complete private key and can&apos;t sign on its
                own. But that&apos;s a promise about servers you don&apos;t
                control: from your app, there&apos;s no way to verify that a
                user&apos;s share or the assembled key isn&apos;t retained, by
                accident or by design. Privy also offers an opt-in mode that
                keeps signing on the user&apos;s device. Users can export their
                key, but apps can block export with a policy.{" "}
                <ExternalLink href="https://docs.privy.io/guide/security/architecture">
                  Privy security architecture
                </ExternalLink>
                {" · "}
                <ExternalLink href="https://docs.privy.io/wallets/wallets/export">
                  Privy key export
                </ExternalLink>
              </p>
              <p>
                <strong>1Shot is fully client-side.</strong> Each key is derived
                on the user&apos;s device from their passkey (WebAuthn PRF),
                inside a sandboxed signing frame that can&apos;t make network
                requests. 1Shot&apos;s servers never receive the passkey output
                or any private key, so there&apos;s no share or key on our side
                to retain or leak. What you do trust is the wallet code served
                from wallet.1shotapi.com, and its source is public on GitHub for
                anyone to audit. Users can export each chain&apos;s key at any
                time, and no app setting can turn that off. If the passkey was
                not synced and the device is lost, the wallet cannot be
                recovered unless the user already exported the key.{" "}
                <Link href={ARCHITECTURE} className={linkClass}>
                  How 1Shot&apos;s architecture works
                </Link>
                {" · "}
                <ExternalLink href={GITHUB}>Source on GitHub</ExternalLink>
              </p>
              <p>
                For you as the developer, lock-in also means billing. Leaving
                Privy means migrating users through its export tools. With 1Shot
                there&apos;s no account to close: you remove the iframe and your
                users keep their wallets.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Getting started
              </h2>
              <p>
                1Shot has no backend component. It&apos;s an iframe that runs
                entirely in the user&apos;s browser: no app ID, no app secret,
                no tokens to verify and nothing to deploy on your servers.
              </p>
              <p>
                Privy reaches into your backend. You need an app ID from its
                dashboard before your first line of code, and because Privy
                handles login, your backend is expected to verify Privy-issued
                access tokens (with your app ID and Privy&apos;s verification
                key) before trusting a request. Server wallets and other
                server-side features also need your app secret.{" "}
                <ExternalLink href="https://docs.privy.io/guide/server/authorization/verification">
                  Privy token verification
                </ExternalLink>
              </p>
              <p>
                With 1Shot, you install the provider, point it at the hosted
                wallet, and you&apos;re live:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
                <pre className="p-4 text-sm font-mono text-slate-800 whitespace-pre">
                  {CONFIGURE_SNIPPET}
                </pre>
              </div>
              <p>
                EVM apps talk to the wallet through a standard EIP-1193
                provider, so viem and ethers work unchanged. Solana and Bitcoin
                use the same iframe.{" "}
                <Link href={QUICKSTART} className={linkClass}>
                  Quickstart
                </Link>
              </p>
              <p>
                Privy&apos;s SDK coverage is broader: React, React Native,
                Swift, Android and Unity, plus server SDKs for Node, Python, Go
                and Ruby.{" "}
                <ExternalLink href="https://docs.privy.io/basics/react/setup">
                  Privy React setup
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Chains, gas and onramps
              </h2>
              <p>
                <strong>Chains.</strong> Privy supports more networks overall,
                in tiers: full support on EVM-compatible chains, Solana, Tempo
                and Tron; transaction signing on XRPL, Sui, Stellar, Aptos and
                Near; and raw signing only on Bitcoin and others. 1Shot supports
                13 EVM networks (Ethereum, Base, Arbitrum, Optimism, Polygon,
                BNB Smart Chain, Linea, Celo, Monad, Sonic, Unichain, Arc and
                Robinhood Chain) plus Solana and Bitcoin (Native SegWit), with
                full sending on every one. One passkey gives each user an
                address on all of them.{" "}
                <ExternalLink href="https://docs.privy.io/wallets/overview/chains">
                  Privy chain support
                </ExternalLink>
                {" · "}
                <Link href={NETWORKS} className={linkClass}>
                  1Shot supported networks
                </Link>
              </p>
              <p>
                <strong>Gas.</strong> Both let you sponsor gas or let users pay
                it in stablecoins. Privy&apos;s stablecoin gas runs through
                Alchemy&apos;s paymaster on Ethereum, Base, Optimism, Arbitrum
                and Polygon, billed at network cost plus an unpublished
                convenience fee. 1Shot&apos;s relayer accepts USDC on all 13 of
                its EVM networks, plus USDT, USDG or mUSD on some, and publishes
                its fee: $0.01 per confirmed transaction, or gas plus 20% when
                gas is over $0.01. Neither offers stablecoin gas on Solana
                today.{" "}
                <ExternalLink href="https://docs.privy.io/wallets/gas-and-asset-management/gas/overview">
                  Privy gas
                </ExternalLink>
              </p>
              <p>
                <strong>Onramps.</strong> Privy offers Stripe, MoonPay, Coinbase
                and Meld, with fees available through sales; Meld requires your
                company to pass KYB. 1Shot has one built-in onramp, powered by
                Circle: users buy USDC by card or bank transfer, with zero 1Shot
                onramp fee on Arc, and your app doesn&apos;t need KYB to offer
                it.{" "}
                <ExternalLink href="https://docs.privy.io/wallets/funding/fiat-onramp">
                  Privy onramps
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Which one to choose
              </h2>
              <p>
                <strong>Choose Privy if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You don&apos;t have a login system yet and want one bundled
                  with the wallet: email, SMS and social sign-in.
                </li>
                <li>You need native mobile SDKs or Unity.</li>
                <li>
                  You need chains beyond EVM, Solana and Bitcoin, such as Sui,
                  Aptos or XRPL.
                </li>
                <li>
                  Your procurement process requires SOC 2 Type II, which Privy
                  has held since April 2026, or Stripe&apos;s backing.
                </li>
                <li>
                  You want server wallets with an in-enclave policy engine.
                </li>
              </ul>
              <p>
                <strong>Choose 1Shot if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You don&apos;t want wallet costs to grow with your user count.
                </li>
                <li>
                  You want a wallet with no backend component: no account, no
                  API keys, no tokens to verify, just a client-side iframe.
                </li>
                <li>
                  You want users to always be able to export their keys, by
                  design.
                </li>
                <li>
                  You want users to carry one wallet across apps: the same
                  passkey opens the same wallet in every app that embeds 1Shot.
                </li>
                <li>
                  You&apos;re building around stablecoins: a USDC onramp with
                  zero 1Shot fee on Arc and no KYB, plus stablecoin gas and
                  Circle CCTP bridging, are built in.
                </li>
                <li>
                  You need Bitcoin sending, not just signing, alongside Solana
                  and EVM networks.
                </li>
              </ul>
              <p>
                Privy also has scale to point to: it lists Ramp, Deel,
                Hyperliquid and Klarna as customers.{" "}
                <ExternalLink href="https://www.privy.io/">Privy</ExternalLink>
              </p>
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
              <p>Privy details as published on November 4, 2026:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <ExternalLink href="https://www.privy.io/pricing">
                    Privy pricing
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.privy.io/guide/security/architecture">
                    Privy security architecture
                  </ExternalLink>{" "}
                  and{" "}
                  <ExternalLink href="https://docs.privy.io/security/security-faqs">
                    security FAQ
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.privy.io/wallets/wallets/export">
                    Privy key export
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.privy.io/wallets/overview/chains">
                    Privy supported chains
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.privy.io/basics/react/setup">
                    Privy React setup
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.privy.io/wallets/gas-and-asset-management/gas/overview">
                    Privy gas sponsorship
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.privy.io/wallets/funding/fiat-onramp">
                    Privy fiat onramps
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.privy.io/security">
                    Privy security and SOC 2
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://siliconangle.com/2025/06/11/stripe-acquires-crypto-wallet-infrastructure-provider-privy/">
                    Stripe acquires Privy (SiliconANGLE, June 11, 2025)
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
