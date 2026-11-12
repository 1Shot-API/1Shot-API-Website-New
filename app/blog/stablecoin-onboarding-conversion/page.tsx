import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BlogByline } from "../../components/BlogByline";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { StablecoinOnboardingFunnelDiagram } from "../../components/StablecoinOnboardingFunnelDiagram";
import { getPostBySlug } from "../../lib/blog";
import {
  BLOG_FAQ,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_TITLE_TAG,
  STABLECOIN_ONBOARDING_CONVERSION_SLUG,
} from "../../lib/blog/stablecoin-onboarding-conversion-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = STABLECOIN_ONBOARDING_CONVERSION_SLUG;
const PATH = `/blog/${SLUG}`;
const OG_IMAGE = "/images/preview/Stablecoin-onboarding-conversion.png";
const OG_IMAGE_WIDTH = 1280;
const OG_IMAGE_HEIGHT = 720;
const WALLET_PAGE = "/solutions/1shot-wallet";
const EMBEDDED_WALLETS_POST = "/blog/what-are-embedded-wallets";
const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
const VS_COINBASE = "/blog/1shot-vs-coinbase-cdp";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;
const SEO_KEYWORDS = [
  "stablecoin onboarding",
  "fiat onramp conversion",
  "embedded wallet onboarding",
  "KYC drop-off",
  "gas abstraction",
  "self-custodial wallet",
  "stablecoin payments",
  "onramp aggregator",
  "wallet funding funnel",
  "enterprise wallet stack",
];

const ONRAMPER_DATA_URL =
  "https://www.linkedin.com/pulse/onramper-round-up-data-edition-onramper-t2gae";
const ONRAMPER_CHECKOUT_URL =
  "https://onramper.com/blog/why-use-a-fiat-to-crypto-onramp-aggregator";
const SUMSUB_CASE_URL = "https://sumsub.com/customers/noah/";

const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: { absolute: SEO_TITLE },
      description: META_DESCRIPTION,
      keywords: SEO_KEYWORDS,
      category: "Stablecoin onboarding",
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
        modifiedTime: postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.category,
        tags: SEO_KEYWORDS,
        images: [
          {
            url: absoluteUrl(OG_IMAGE),
            width: OG_IMAGE_WIDTH,
            height: OG_IMAGE_HEIGHT,
            alt: SEO_HEADLINE,
          },
        ],
      },
      twitter: {
        ...TWITTER_CARD_BASE,
        title: SEO_HEADLINE,
        description: META_DESCRIPTION,
        images: [{ url: absoluteUrl(OG_IMAGE), alt: SEO_HEADLINE }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

export default function StablecoinOnboardingConversionBlogPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: SEO_HEADLINE,
    description: META_DESCRIPTION,
    url: absoluteUrl(PATH),
    datePublished: post.date,
    dateModified: post.date,
    keywords: SEO_KEYWORDS.join(", "),
    author: post.author
      ? { "@type": "Person", name: post.author.name, url: post.author.url, jobTitle: post.author.title }
      : { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
    },
    image: [absoluteUrl(OG_IMAGE)],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post.category,
    about: [
      { "@type": "Thing", name: "Stablecoin onboarding" },
      { "@type": "Thing", name: "Fiat onramp conversion" },
      { "@type": "Thing", name: "Embedded wallets" },
      { "@type": "Thing", name: "Gas abstraction" },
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
              {post.title}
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

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <StablecoinOnboardingFunnelDiagram />
              <p>
                Roughly one in three fiat onramp attempts succeeds end to end
                across the global provider, payment-method, and geography mix
                measured in{" "}
                <a
                  href={ONRAMPER_DATA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  Onramper client data
                </a>
                .
              </p>
              <p>
                That does not mean every product converts at 33%. It means the
                category has a structural conversion problem before a user makes
                the first useful transaction.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Where onboarding fails: payment, KYC, network, transfer, and
                gas
              </h2>
              <p>
                A user may encounter an unsupported payment method, a failed
                identity check, a rejected card, an unfamiliar network selector,
                or a manual wallet transfer. Even after funding succeeds, the
                user may be blocked because the wallet lacks the native token
                needed for gas.
              </p>
              <p>
                Each step may be defensible in isolation. Together, they create
                a funnel few mainstream users will tolerate.
              </p>
              <p>
                Onramper&apos;s earlier checkout analysis estimated that
                abandonment can reach 90% in broken or confusing flows. Identity
                improvements can also materially change outcomes:{" "}
                <a
                  href={SUMSUB_CASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  Sumsub reports
                </a>{" "}
                that one customer reduced onboarding time by 63%, cut drop-off
                by 56%, and increased completed verifications by 165% after
                redesigning the process. These are provider-specific examples,
                not universal benchmarks, but they show how much leverage exists
                in the flow itself.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why more onramp and wallet vendors make conversion worse
              </h2>
              <p>
                Teams often respond to each failure with another vendor: one for
                keys, one for identity, one for fiat funding, one for gas, one
                for routing, and another for execution. The enterprise then owns
                the seams between them.
              </p>
              <p>
                The user experiences those seams as redirects, repeated
                prompts, unfamiliar terms, and errors that no single provider
                can explain.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What a continuous stablecoin onboarding flow looks like
              </h2>
              <p>
                A production stablecoin experience should let a user:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>
                  create a self-custodial account inside the application;
                </li>
                <li>complete identity requirements once;</li>
                <li>fund the account without leaving the product;</li>
                <li>transact using the asset already held;</li>
                <li>move across chains when the product requires it;</li>
                <li>withdraw to traditional financial rails.</li>
              </ul>
              <p>
                The chain of actions can remain sophisticated. The interface
                should not require the user to become sophisticated first.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Onboarding metrics to measure, from signup to first transaction
              </h2>
              <p>
                Before adding another wallet feature, measure the complete path
                from signup to first successful transaction:
              </p>
              <ol className="list-decimal pl-5 space-y-2 text-slate-700">
                <li>Wallet creation rate</li>
                <li>Identity completion rate</li>
                <li>Funding attempt and success rate</li>
                <li>Time to funded wallet</li>
                <li>First-transaction completion rate</li>
                <li>Failure reason at every handoff</li>
              </ol>
              <p>
                Optimizing wallet creation alone can hide the real problem. The
                relevant outcome is a funded, usable account that completes the
                action the customer came to perform.
              </p>
              <p>
                Over the next month, we will break down the architecture behind
                that experience:{" "}
                <Link
                  href={EMBEDDED_WALLETS_POST}
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  embedded self-custody
                </Link>
                , constrained delegation,{" "}
                <Link
                  href={GAS_RELAYER_PAGE}
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  gas abstraction
                </Link>
                , and the complete enterprise wallet stack.
              </p>
              <p className="text-slate-800 font-medium">
                The future of stablecoin onboarding will not be won by the
                product that creates a wallet fastest. It will be won by the
                product that loses the fewest users before value moves.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Frequently Asked Questions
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

            <section className="rounded-2xl border border-[#239aaa]/20 bg-[#eef8f9]/60 p-6 md:p-8 space-y-4">
              <h2 className="font-headline text-lg font-semibold text-slate-900">
                Build the full journey in one product
              </h2>
              <p className="text-slate-700">
                1Shot Wallet embeds self-custodial accounts, passkey-native
                keys, and gas abstraction so users can fund and transact without
                leaving your application.
              </p>
              <Link
                href={WALLET_PAGE}
                className="inline-flex items-center gap-1 rounded-xl bg-[#239aaa] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d7f8d]"
              >
                Explore the 1Shot Wallet
                <span aria-hidden> →</span>
              </Link>
            </section>

            <section className="space-y-3 pt-2 border-t border-slate-100">
              <h2 className="font-headline text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Related reading
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href={EMBEDDED_WALLETS_POST}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    What are embedded wallets?
                  </Link>
                </li>
                <li>
                  <Link
                    href={WALLET_PAGE}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    1Shot Wallet: permissionless embedded wallet
                  </Link>
                </li>
                <li>
                  <Link
                    href={GAS_RELAYER_PAGE}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    Gas abstraction relayer
                  </Link>
                </li>
                <li>
                  <Link
                    href={VS_COINBASE}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    1Shot vs Coinbase CDP Embedded Wallets
                  </Link>
                </li>
              </ul>
            </section>

            <section className="space-y-3 pt-2 border-t border-slate-100">
              <h2 className="font-headline text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Sources
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a
                    href={ONRAMPER_DATA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    Onramper client data
                  </a>
                </li>
                <li>
                  <a
                    href={ONRAMPER_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    Onramper checkout analysis
                  </a>
                </li>
                <li>
                  <a
                    href={SUMSUB_CASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    Sumsub customer case study (Noah)
                  </a>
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
