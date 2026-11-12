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
  ONE_SHOT_VS_TURNKEY_SLUG,
  ROUNDUP_PATH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
} from "../../lib/blog/1shot-vs-turnkey-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ONE_SHOT_VS_TURNKEY_SLUG;
const PATH = `/blog/${SLUG}`;
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const VS_PRIVY = "/blog/1shot-vs-privy";
const VS_DYNAMIC = "/blog/1shot-vs-dynamic";
const VS_COINBASE = "/blog/1shot-vs-coinbase-cdp";
const WHAT_ARE = "/blog/what-are-embedded-wallets";
const WHO_CONTROLS = "/blog/who-actually-controls-an-embedded-wallet";
const RIP_ESSAY = "/blog/rip-embedded-wallets-stop-paying-privy";
const PRICING = "/pricing";
const WALLET = "/solutions/1shot-wallet";
const ARCHITECTURE = "/docs/embedded-wallet/architecture";
const QUICKSTART = "/docs/quickstarts/1shot-wallet";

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

export default function OneShotVsTurnkeyBlogPage() {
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
      { "@type": "Thing", name: "Turnkey" },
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
              Turnkey and 1Shot solve different layers of the same problem.
              Turnkey is key infrastructure: secure enclaves, a policy engine
              and APIs you build a wallet on top of, billed per signature. 1Shot
              is a finished, hosted wallet your users see and use, free at any
              scale with no API key.
            </p>
            <p>
              If you want fine-grained control over every signature, or
              you&apos;re building treasury, payouts or agent systems with
              strict policies, Turnkey is a strong foundation. If you want users
              holding, sending and funding stablecoins this week without
              building a wallet or paying per transaction, 1Shot is faster and
              cheaper.
            </p>
            <p>
              Turnkey&apos;s pricing below is from its public pricing page as of
              November 4, 2026. This comparison is part of{" "}
              <Link href={ROUNDUP_PATH} className={linkClass}>
                Best Embedded Wallets in 2026
              </Link>
              . See also{" "}
              <Link href={VS_PRIVY} className={linkClass}>
                1Shot vs Privy
              </Link>{" "}
              and{" "}
              <Link href={VS_DYNAMIC} className={linkClass}>
                1Shot vs Dynamic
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
              <DataTable headers={["", "1Shot Wallet", "Turnkey"]}>
                {GLANCE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.turnkey}</td>
                  </tr>
                ))}
              </DataTable>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What it costs
              </h2>
              <p>
                Turnkey charges for activity, not users: every signature costs
                money, and so does every transaction it broadcasts. For a
                consumer app where each user signs 5 times a month, 1,000 users
                costs about $349 a month on Turnkey&apos;s Pro plan. Pro
                includes up to 2,000 wallets, and Turnkey doesn&apos;t list a
                price for more, so larger apps are pointed to Enterprise. 1Shot
                is $0 at every size.
              </p>
              <DataTable
                headers={[
                  "Monthly active users",
                  "Signatures a month (5 per user)",
                  "1Shot Wallet",
                  "Turnkey",
                ]}
              >
                {COST_ROWS.map((row) => (
                  <tr key={row.mau}>
                    <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                      {row.mau}
                    </th>
                    <td className="px-4 py-3 align-top">{row.signatures}</td>
                    <td className="px-4 py-3 align-top">{row.oneshot}</td>
                    <td className="px-4 py-3 align-top">{row.turnkey}</td>
                  </tr>
                ))}
              </DataTable>
              <p>Notes:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Broadcast fees are extra.</strong> If Turnkey also
                  sends the transactions, Pro adds $0.10 per transaction.
                </li>
                <li>
                  <strong>Enterprise can be much cheaper.</strong> Turnkey
                  advertises signatures &quot;as low as $0.0015&quot; on
                  Enterprise, which would be $750 a month at 500,000 signatures.
                  That&apos;s a floor, not a quote.
                </li>
                <li>
                  <strong>The 5-signatures assumption is ours.</strong> Trading
                  and payments apps often sign more; savings apps often sign
                  less.
                </li>
              </ul>
              <p>
                With 1Shot, the only usage-based cost is the optional gas
                relayer on EVM: $0.01 per confirmed transaction, or gas plus 20%
                when gas is over $0.01.{" "}
                <Link href={PRICING} className={linkClass}>
                  1Shot pricing
                </Link>
                {" · "}
                <ExternalLink href="https://www.turnkey.com/pricing">
                  Turnkey pricing
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Building blocks vs a finished wallet
              </h2>
              <p>
                <strong>Turnkey gives you primitives.</strong> You create an
                organization, typically give each user their own
                sub-organization, set up authentication, write policies and call
                signing APIs from your app. Turnkey provides SDKs to help, but
                the wallet experience your users see is yours to design and
                maintain. In return you get very fine control: policies run
                inside the enclave and can allow, deny or require approval from
                several parties for any action.{" "}
                <ExternalLink href="https://docs.turnkey.com/concepts/overview">
                  Turnkey architecture
                </ExternalLink>
              </p>
              <p>
                <strong>1Shot gives you the wallet.</strong> Balances, sending,
                receiving, the onramp, bridging, signing prompts and key export
                are already built, in an iframe you brand with your name, colors
                and copy. It has no backend component at all: it&apos;s an
                iframe that runs entirely in the user&apos;s browser, so
                there&apos;s no API key to protect, no server-side SDK and
                nothing to deploy. Turnkey, by contrast, is driven by signed API
                requests, and your organization&apos;s API key belongs on your
                server. You add 1Shot with a few lines of front-end code:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
                <pre className="p-4 text-sm font-mono text-slate-800 whitespace-pre">
                  {CONFIGURE_SNIPPET}
                </pre>
              </div>
              <p>
                The trade-off is control. With 1Shot you work within the
                wallet&apos;s built-in flows and configuration options; with
                Turnkey you can build almost anything, at the cost of building
                it.{" "}
                <Link href={QUICKSTART} className={linkClass}>
                  1Shot quickstart
                </Link>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Custody, export, chains, gas and onramps
              </h2>
              <p>
                <strong>Custody.</strong> Turnkey generates and uses complete
                keys inside hardware-backed secure enclaves on its
                infrastructure; only addresses and signatures leave, and Turnkey
                says keys are never exposed to Turnkey, your app or your team.
                That rests on the enclave hardware and Turnkey&apos;s
                attestations, since every signature happens on servers you
                don&apos;t control. Root users in an organization can also
                bypass the policy engine, so how you set up roots matters. 1Shot
                takes the opposite approach: it&apos;s fully client-side. Each
                key is derived on the user&apos;s device from their passkey
                (WebAuthn PRF), in a sandboxed signing frame with no network
                access, and 1Shot&apos;s servers never receive the passkey
                output or any key. What you trust instead is the wallet code
                served from wallet.1shotapi.com, whose source is public.{" "}
                <ExternalLink href="https://docs.turnkey.com/concepts/overview">
                  Turnkey architecture
                </ExternalLink>
                {" · "}
                <Link href={ARCHITECTURE} className={linkClass}>
                  1Shot architecture
                </Link>
              </p>
              <p>
                <strong>Key export.</strong> Turnkey encrypts the exported key
                to a key the user holds; afterwards the wallet still exists in
                Turnkey, flagged as exported. 1Shot users can export each
                chain&apos;s key at any time.{" "}
                <ExternalLink href="https://docs.turnkey.com/wallets/export-wallets">
                  Turnkey key export
                </ExternalLink>
              </p>
              <p>
                <strong>Chains.</strong> Turnkey signs at the curve level, so it
                can sign for any secp256k1 or Ed25519 chain, with full SDK
                support on EVM and Solana. Bitcoin is supported for addresses
                and policies but not full SDK transaction building. 1Shot
                supports holding and sending on 13 EVM networks, Solana and
                Bitcoin.{" "}
                <ExternalLink href="https://docs.turnkey.com/features/networks/overview">
                  Turnkey networks
                </ExternalLink>
              </p>
              <p>
                <strong>Gas.</strong> Turnkey can sponsor gas through its own
                gas station contracts or EIP-7702 on about 10 EVM chains and
                Solana, with spend caps; its pricing page includes $10–$25 a
                month of sponsorship on the Pay as You Go and Pro plans, while
                its docs describe sponsorship as Enterprise. 1Shot&apos;s
                relayer sponsors gas or lets users pay in USDC, USDT, USDG or
                mUSD on EVM at a published fee.{" "}
                <ExternalLink href="https://docs.turnkey.com/features/transaction-management">
                  Turnkey transaction management
                </ExternalLink>
              </p>
              <p>
                <strong>Onramps.</strong> Turnkey integrates Coinbase and
                MoonPay, but you need your own account with the provider and
                must pass its KYB, which Turnkey says takes 1–4+ business days.
                1Shot&apos;s Circle-powered onramp lets users buy USDC with zero
                1Shot onramp fee on Arc, and your app doesn&apos;t need KYB.{" "}
                <ExternalLink href="https://docs.turnkey.com/products/embedded-wallets/features/fiat-on-ramp">
                  Turnkey onramp
                </ExternalLink>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Which one to choose
              </h2>
              <p>
                <strong>Choose Turnkey if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You&apos;re building company wallets for treasury, payouts or
                  exchanges and need multi-party approval on transactions.
                </li>
                <li>
                  You want to design every part of the wallet experience
                  yourself.
                </li>
                <li>
                  You need to sign for chains beyond EVM, Solana and Bitcoin.
                </li>
                <li>
                  Your users sign rarely, or you can negotiate Enterprise
                  per-signature rates.
                </li>
                <li>
                  You want a provider with a long customer list, including
                  Polymarket, World App and Alchemy, and backing from Bain
                  Capital Crypto, Sequoia and Circle Ventures.
                </li>
              </ul>
              <p>
                <strong>Choose 1Shot if:</strong>
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You want a finished, branded consumer wallet instead of
                  building one.
                </li>
                <li>
                  You want users to carry one wallet across apps: the same
                  passkey opens the same wallet in every app that embeds 1Shot.
                  With Turnkey, each app&apos;s wallets live in that app&apos;s
                  organization.
                </li>
                <li>
                  Your users transact often and per-signature fees would add up.
                </li>
                <li>
                  You&apos;re past Turnkey Pro&apos;s 2,000 included wallets and
                  don&apos;t want to negotiate an Enterprise contract.
                </li>
                <li>
                  You want users to fund their wallets with USDC without your
                  company going through onramp KYB.
                </li>
                <li>
                  You want a wallet with no backend component: no account, no
                  API keys, just a client-side iframe.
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
              <p>Turnkey details as published on November 4, 2026:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <ExternalLink href="https://www.turnkey.com/pricing">
                    Turnkey pricing
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.turnkey.com/concepts/overview">
                    Turnkey architecture
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.turnkey.com/wallets/export-wallets">
                    Turnkey key export
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.turnkey.com/features/networks/overview">
                    Turnkey supported networks
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.turnkey.com/features/transaction-management">
                    Turnkey transaction management and gas
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.turnkey.com/products/embedded-wallets/features/fiat-on-ramp">
                    Turnkey fiat onramp
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://docs.turnkey.com/solutions/company-wallets/agentic-wallets">
                    Turnkey agentic wallets
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.turnkey.com/blog/turnkey-strategic-investment-crypto-verifiable-compute">
                    Turnkey strategic investment (May 2026)
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href="https://www.theblock.co/post/357445/former-coinbase-employees-raise-30-million-series-b-crypto-infrastructure-startup-turnkey">
                    Turnkey Series B (The Block)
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
