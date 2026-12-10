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
  GAS_RELAYER_PAGE,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  SKILL_INSTALL_COMMAND,
  SOLANA_FEE_SPONSORSHIP_SLUG,
  SOLANA_GUIDE,
  SOLANA_SERVER_WALLETS_POST,
} from "../../lib/blog/solana-fee-sponsorship-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = SOLANA_FEE_SPONSORSHIP_SLUG;
const PATH = `/blog/${SLUG}`;
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const linkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);
const OG_IMAGE_URL = absoluteUrl(encodeURI(OG_IMAGE));

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: { absolute: SEO_TITLE },
      description: META_DESCRIPTION,
      keywords: [...SEO_KEYWORDS],
      category: SEO_CATEGORY,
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
        section: postMeta.seoCategory ?? SEO_CATEGORY,
        tags: [...SEO_KEYWORDS],
        images: [
          {
            url: OG_IMAGE_URL,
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
        images: [{ url: OG_IMAGE_URL, alt: OG_IMAGE_ALT }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

function CodeBlock({ children }: { children: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
      <pre className="p-4 text-sm font-mono text-slate-800 whitespace-pre">
        {children}
      </pre>
    </div>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.92em]">{children}</code>;
}

function Strong({ children }: { children: ReactNode }) {
  return (
    <strong className="font-semibold text-slate-900">{children}</strong>
  );
}

export default function SolanaFeeSponsorshipBlogPage() {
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
    image: [OG_IMAGE_URL],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post.seoCategory ?? SEO_CATEGORY,
    about: [
      { "@type": "Thing", name: "Solana" },
      { "@type": "Thing", name: "Gas sponsorship" },
      { "@type": "Thing", name: "Fee payer" },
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

          <div className="mb-10 md:mb-12 w-full min-w-0 max-w-full overflow-hidden">
            <img
              src={encodeURI(OG_IMAGE)}
              alt={OG_IMAGE_ALT}
              width={OG_IMAGE_WIDTH}
              height={OG_IMAGE_HEIGHT}
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <p>
                Every Solana transaction needs a fee payer, and that fee payer
                needs SOL. For a new user who just received USDC, that means one
                more token to buy before they can do anything. Every extra step
                costs users.
              </p>
              <p>
                Starting today,{" "}
                <Strong>
                  the 1Shot public relayer sponsors Solana transactions.
                </Strong>{" "}
                The relayer acts as the fee payer, so your users get gasless
                Solana transactions. They pay the fee in USDC with a token
                transfer inside the same transaction they sign, so they never
                need to hold SOL. There&apos;s no API key, no
                paymaster contract and no business signup.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How it works
              </h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  <Strong>Get a quote.</Strong> Call{" "}
                  <Code>relayer_getFeeData</Code> with{" "}
                  <Code>solana:mainnet</Code>. The response includes the
                  relayer&apos;s fee payer address, the token account that
                  receives the fee, the rate and a signed quote.
                </li>
                <li>
                  <Strong>Build the transaction.</Strong> Set the relayer as fee
                  payer, add your instructions, and add one USDC transfer to the
                  relayer&apos;s fee account.
                </li>
                <li>
                  <Strong>Estimate.</Strong> Estimation needs a signed
                  transaction, so the user signs a draft with a placeholder fee.{" "}
                  <Code>relayer_estimateSolanaTransaction</Code> simulates it and
                  returns the exact USDC amount.
                </li>
                <li>
                  <Strong>Send.</Strong> Set the transfer to that amount and have
                  the user sign the final transaction. Submit it with{" "}
                  <Code>relayer_sendSolanaTransaction</Code>. The relayer adds
                  its fee-payer signature and broadcasts it.
                </li>
                <li>
                  <Strong>Track it.</Strong> Poll <Code>relayer_getStatus</Code>{" "}
                  or receive a signed webhook when the transaction reaches a
                  final status.
                </li>
              </ol>
              <p>
                It&apos;s the same <Code>POST /relayers</Code> JSON-RPC endpoint
                you already use for EVM. You only add two Solana methods.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why this matters
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <Strong>No SOL onboarding step.</Strong> Users who hold USDC
                  can transact right away. You don&apos;t need to airdrop SOL to
                  every new wallet or run your own fee-payer service.
                </li>
                <li>
                  <Strong>The user still signs everything.</Strong> The relayer
                  can&apos;t change the transaction. It only adds its own
                  signature as fee payer. The payment and your instructions are
                  exactly what the user approved.
                </li>
                <li>
                  <Strong>You know what happened.</Strong> Confirmed means the
                  transaction landed. Rejected means it never landed, so nothing
                  was charged. Reverted means it landed but a program failed.
                  The USDC payment rolls back with it, and the program error is
                  in the status message.
                </li>
                <li>
                  <Strong>Permissionless.</Strong> Point at{" "}
                  <Code>relayer.1shotapi.com/relayers</Code> and start sending.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How it differs from EVM sponsorship
              </h2>
              <p>
                On EVM chains, the relayer executes through an EIP-7710
                delegation from the user&apos;s smart account. Solana doesn&apos;t
                need that: a transaction can name a separate fee payer, so
                there&apos;s no delegation, no <Code>permissionContext</Code> and
                no <Code>delegationSecret</Code>. The user signs a normal Solana
                transaction, and the relayer co-signs it as fee payer.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What&apos;s supported
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <Strong>Mainnet:</Strong> <Code>solana:mainnet</Code> on{" "}
                  <Code>relayer.1shotapi.com</Code>, with fees paid in USDC.
                </li>
                <li>
                  <Strong>Devnet:</Strong> <Code>solana:devnet</Code> on{" "}
                  <Code>relayer.1shotapi.dev</Code>, with devnet USDC, for
                  testing.
                </li>
                <li>
                  <Strong>Transactions:</Strong> legacy, v0 and v1 transactions
                  that include a compute unit limit.
                </li>
                <li>
                  <Strong>Webhooks:</Strong> one webhook when the transaction
                  reaches a final status, signed with Ed25519. You can verify it
                  against <Code>/.well-known/jwks.json</Code> on the relayer host
                  for that network.
                </li>
              </ul>
              <p>
                Call <Code>relayer_getCapabilities</Code> to confirm the live set
                of chains and tokens.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Get started
              </h2>
              <p>
                The{" "}
                <Link href={SOLANA_GUIDE} className={linkClass}>
                  Solana sponsorship guide
                </Link>{" "}
                walks through the full flow. It includes a runnable TypeScript
                example built on <Code>@solana/kit</Code> that targets devnet. If
                you work with a coding agent, install the skill:
              </p>
              <CodeBlock>{SKILL_INSTALL_COMMAND}</CodeBlock>
              <p>
                Learn more about the{" "}
                <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                  1Shot gas relayer
                </Link>
                , or read about{" "}
                <Link href={SOLANA_SERVER_WALLETS_POST} className={linkClass}>
                  Solana server wallets on 1Shot API
                </Link>{" "}
                for backend-driven flows.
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
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
