import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import { getPostBySlug } from "../../lib/blog";

const SLUG = "what-are-embedded-wallets";
const PATH = `/blog/${SLUG}`;
const OG_IMAGE = "/images/preview/What-are-embedded-wallets.png";
const OG_IMAGE_WIDTH = 1280;
const OG_IMAGE_HEIGHT = 720;
const HERO_IMAGE = "/images/blog/1Shot-Wallet-Demo.gif";
const SEO_HEADLINE =
  "Embedded Wallets Explained: What They Are, How They Work & Tradeoffs";
const SEO_TITLE = `${SEO_HEADLINE} | 1Shot`;
const SEO_DESCRIPTION =
  "Embedded wallets let customers receive and spend stablecoins inside your app without separate wallet software. Learn how they work, the tradeoffs of provider-managed keys, and how permissionless passkey wallets change the model.";
const SEO_KEYWORDS = [
  "embedded wallets",
  "what is an embedded wallet",
  "stablecoin payments",
  "passkey wallet",
  "WebAuthn PRF",
  "non-custodial embedded wallet",
  "permissionless wallet",
  "MPC wallet",
  "TPM wallet infrastructure",
  "EIP-7715",
  "consumer wallet",
  "treasury wallet",
];

const BLOG_FAQ = [
  {
    question: "What is an embedded wallet?",
    answer:
      "An embedded wallet is a blockchain wallet built directly into a web or mobile app, so users can hold and spend digital assets without installing separate wallet software. To the customer, it appears as an ordinary account or balance within the application, while a provider or the app itself supplies the underlying wallet infrastructure.",
  },
  {
    question: "How do embedded wallets work?",
    answer:
      "Most embedded wallet providers store or manage cryptographic keys using TPM or MPC infrastructure hosted in the cloud. The business integrates the provider's APIs into its product. When an authenticated customer requests a transaction, the application sends that request to the wallet provider, which uses its key infrastructure to authorize and sign the blockchain transaction. The business typically pays the provider for each wallet it creates and for each signing action.",
  },
  {
    question: "Are embedded wallets custodial?",
    answer:
      "The custodial label alone is misleading. Many embedded wallets are described as non-custodial because the provider does not directly own or control the user's funds — but the provider still controls the infrastructure required to access and use the wallet. The provider can restrict access, and recovery can become difficult if it shuts down. The important questions are who controls the keys, who controls access, whether the wallet works outside the host application, and how the user recovers if a provider disappears.",
  },
  {
    question: "What's the difference between an embedded wallet and MetaMask?",
    answer:
      "MetaMask is a browser extension wallet that users install separately and connect to many websites via the standard EIP-1193 interface. An embedded wallet is built directly into a single application's UI — users never download separate wallet software or manage recovery phrases in the traditional sense. Extension wallets prioritize portability across the open web; embedded wallets prioritize low-friction onboarding within one product.",
  },
  {
    question:
      "What is the difference between 1Shot and Privy, Dynamic, etc.?",
    answer:
      "Privy, Dynamic, Thirdweb, Turnkey, and similar vendors are hosted embedded wallet platforms: they store or manage keys in TPM/MPC cloud infrastructure, require API keys and vendor contracts, and typically charge per user or per signature. Accounts are often siloed per application. 1Shot takes a permissionless approach — keys are derived client-side from a passkey via WebAuthn PRF and live on the user's device, not inside a proprietary wallet platform. You embed the wallet as an iframe with no API key or subscription, users keep portable cross-app identity, and an outage or shutdown of the wallet provider does not strand their assets.",
  },
] as const;

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: { absolute: SEO_TITLE },
      description: SEO_DESCRIPTION,
      keywords: SEO_KEYWORDS,
      category: "Embedded wallets",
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
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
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
            alt: postMeta.title,
          },
        ],
      },
      twitter: {
        ...TWITTER_CARD_BASE,
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
        images: [{ url: absoluteUrl(OG_IMAGE), alt: postMeta.title }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

export default function WhatAreEmbeddedWalletsBlogPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: SEO_HEADLINE,
    description: SEO_DESCRIPTION,
    url: absoluteUrl(PATH),
    datePublished: post.date,
    dateModified: post.date,
    keywords: SEO_KEYWORDS.join(", "),
    author: post.author
      ? { "@type": "Person", name: post.author.name, url: post.author.url }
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
      { "@type": "Thing", name: "Embedded wallets" },
      { "@type": "Thing", name: "Stablecoin payments" },
      { "@type": "Thing", name: "WebAuthn PRF" },
      { "@type": "Thing", name: "Passkey wallets" },
      { "@type": "Thing", name: "Self-custody" },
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
        name: post.title,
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
              {post.author ? (
                <>
                  <span>
                    By{" "}
                    <span className="text-slate-700 font-semibold">
                      {post.author.name}
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              ) : null}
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
              src={HERO_IMAGE}
              alt="Demo of an embedded wallet inside a web application"
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              loading="lazy"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why Businesses Use Embedded Wallets
              </h2>
              <p>
                An embedded wallet is a blockchain wallet built directly into a
                web or mobile app, so users can hold and spend digital assets
                without installing separate wallet software.
              </p>
              <p>
                More and more businesses are starting to accept stablecoin
                payments. Stablecoins allow them to receive payments from
                customers around the world, settle transactions quickly, and
                avoid some of the cost and complexity of traditional payment
                systems.
              </p>
              <p>
                But customers need a blockchain wallet to receive, hold, or spend
                stablecoins. Requiring them to leave the business&apos;s
                application, download separate software, create a wallet, and
                learn how to use it creates substantial friction. As a result,
                many customers will abandon the process before completing a
                transaction.
              </p>
              <p>
                An embedded wallet solves this problem by building the wallet
                directly into the business&apos;s web or mobile application.
                Customers can receive and use stablecoins without downloading
                separate software or dealing with recovery phrases, blockchain
                addresses, and other unfamiliar concepts.
              </p>
              <p>
                To the customer, the wallet appears as an ordinary account or
                balance within the application. The business controls the
                customer experience, while a third-party provider supplies the
                underlying wallet infrastructure.
              </p>
              <p>
                Different types of wallets serve different purposes. Consumer
                embedded wallets are designed for individual users and are
                perfect for fintech and neobank onboarding as well as gaming
                and dApps. Business wallets support multiple users, roles, and
                approval processes and are appropriate for managing funds within
                the context of internal business operations. Treasury wallets
                provide stronger security controls for holding larger amounts
                and making fewer transactions and are intended to be used by
                DAOs, stablecoin issuers, and licensed custodial services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How Most Embedded Wallets Work
              </h2>
              <p>
                Most established embedded-wallet providers use a similar
                architecture.
              </p>
              <p>
                The provider stores or manages the wallet&apos;s cryptographic
                keys using a trusted platform module, or TPM, infrastructure or
                multi-party computation, or MPC. This infrastructure is usually
                hosted by a large cloud provider.
              </p>
              <p>
                The business integrates the wallet provider&apos;s APIs into
                its product. When an authenticated customer requests a
                transaction, the application sends that request to the wallet
                provider. The provider then uses its key infrastructure to
                authorize and sign the blockchain transaction.
              </p>
              <p>
                The business pays the provider for each wallet it creates and
                for each signing action. These fees cover the provider&apos;s
                cloud infrastructure and generate a profit for the provider.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The Tradeoffs
              </h2>
              <p>
                This model creates a simple user experience, but it also
                introduces several important limitations.
              </p>
              <p>
                First, it fragments users and their assets across applications.
                If Alice receives stablecoins through one application, that
                wallet does not automatically follow her to another application.
                She can end up with separate wallets, balances, and identities
                across many services.
              </p>
              <p>
                Second, the user depends on the wallet provider. These wallets
                are often described as non-custodial because the provider does
                not directly own or control the user&apos;s funds. But the
                provider still controls the infrastructure required to access
                and use the wallet.
              </p>
              <p>
                The provider can restrict or deny access. If it shuts down,
                stops supporting the product, or loses access to critical
                infrastructure, recovering the user&apos;s wallet can become
                extremely difficult or impossible.
              </p>
              <p>
                Third, the user is not given a direct relationship with the
                wallet provider. The embedded wallet is presented only through
                the host application, and the user might not know which company
                manages the underlying keys or what will happen if that company
                fails.
              </p>
              <p>
                Finally, most existing embedded wallets introduce centralized
                points of control and failure. They depend on the wallet
                provider, its cloud infrastructure, and its account-recovery
                systems. These are precisely the kinds of centralized
                dependencies that blockchain technology was designed to reduce.
              </p>
              <p>
                Provider-assisted security and account recovery make embedded
                wallets easier for ordinary users. But that convenience comes
                with a tradeoff: the user must rely on third parties to maintain
                the keys, authorize access, and remain available over time.
              </p>
              <p>
                The key questions are therefore not simply whether an embedded
                wallet is called custodial or non-custodial. The important
                questions are who controls the keys, who controls access,
                whether the wallet works outside the host application, and how
                the user recovers the wallet if one of the providers disappears.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                A Permissionless Embedded Wallet
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        &nbsp;
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Traditional embedded wallet
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Permissionless embedded wallet
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap"
                      >
                        Key storage
                      </th>
                      <td className="px-4 py-3">Provider TPM/MPC cloud</td>
                      <td className="px-4 py-3">
                        User device (passkey / HSM)
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap"
                      >
                        Portability
                      </th>
                      <td className="px-4 py-3">Per-app wallet silo</td>
                      <td className="px-4 py-3">Cross-app identity</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap"
                      >
                        Provider dependency
                      </th>
                      <td className="px-4 py-3">High</td>
                      <td className="px-4 py-3">Low</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap"
                      >
                        Works outside host app
                      </th>
                      <td className="px-4 py-3">No</td>
                      <td className="px-4 py-3">Yes</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap"
                      >
                        Integration
                      </th>
                      <td className="px-4 py-3">
                        API keys, vendor contract, per-wallet fees
                      </td>
                      <td className="px-4 py-3">
                        iframe embed, no subscription required
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                1Shot takes a radically different approach to the embedded
                wallet product category. 1Shot separates the user&apos;s keys from
                the wallet service provider. Keys are controlled by the user and
                exist client-side in their device&apos;s hardware security module
                rather than as an account inside a proprietary wallet platform.
                This is possible thanks to the recent widespread adoption of the{" "}
                <a
                  href="https://bitwarden.com/blog/prf-webauthn-and-its-role-in-passkeys/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  WebAuthn PRF extension
                </a>{" "}
                for passkeys. Passkeys provide a familiar login experience
                without requiring seed phrases or separate wallet software while
                enabling full self-custody on any blockchain network. The wallet
                UI/UX is served as a simple, customizable iframe that can be
                embedded as-is in any web application without the need for API
                keys or business subscriptions.
              </p>
              <p>
                As a result, an outage, account suspension, or shutdown of the
                wallet provider does not strand the user&apos;s assets. The keys
                continue to exist on the user&apos;s device, and the user can
                recover control and access it through another compatible
                interface. This gives businesses the convenience of an embedded
                wallet without making continued access dependent on a single
                provider&apos;s infrastructure.
              </p>
              <p>
                Programmable permissions preserve the convenience and safety of
                an embedded experience. Users can authorize an application or
                agent to perform narrowly defined actions, with limits on assets,
                counterparties, transaction amounts, frequency, and duration. The
                application receives only the authority it needs, rather than
                control over the wallet itself.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The Consumer Wallet Endgame
              </h2>
              <p>
                1Shot preserves the simplicity and utility of an embedded wallet
                while replacing dependence on a centralized key provider with
                open, permissionless, value-aligned infrastructure. Businesses
                still receive the seamless user experience that makes embedded
                wallets useful, while users retain control, portability, and a
                path to recovery that does not depend on one wallet company
                remaining online. This closes the gap between the convenience of
                embedded wallets and the permissionless architecture that gives
                blockchain technology its value.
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

            <p className="pt-2 border-t border-slate-100 text-slate-800 font-medium">
              Ready to embed a permissionless passkey wallet in your app?{" "}
              <Link
                href="/solutions/1shot-wallet"
                className="text-[#239aaa] font-semibold hover:underline inline-flex items-center gap-0.5"
              >
                Explore the 1Shot Wallet
                <span aria-hidden> →</span>
              </Link>
            </p>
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
