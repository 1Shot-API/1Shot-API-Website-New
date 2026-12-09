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
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  ONE_SHOT_WALLET_WALLETCONNECT_SLUG,
  REOWN_APPKIT_URL,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  SUPPORTED_EVM_MAINNETS,
  SUPPORTED_EVM_METHODS,
  SUPPORTED_EVM_TESTNETS,
  WALLETCONNECT_URL,
} from "../../lib/blog/1shot-wallet-walletconnect-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ONE_SHOT_WALLET_WALLETCONNECT_SLUG;
const PATH = `/blog/${SLUG}`;
const WALLET_PAGE = "/solutions/1shot-wallet";
const WALLET_QUICKSTART = "/docs/quickstarts/1shot-wallet";
const RELAYER_DOCS = "/docs/relayer/get-started/overview";
const CLEAR_SIGNING_POST = "/blog/erc-7730-clear-signing";
const ONE_PASSKEY_POST = "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;
const WALLETCONNECT_SELECT_VIDEO =
  "/images/blog/WalletConnect-Select.mp4";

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

function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.92em]">{children}</code>;
}

function Strong({ children }: { children: ReactNode }) {
  return (
    <strong className="font-semibold text-slate-900">{children}</strong>
  );
}

export default function OneShotWalletWalletConnectBlogPage() {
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
      { "@type": "Thing", name: "WalletConnect" },
      { "@type": "Thing", name: "Passkey wallet" },
      { "@type": "Thing", name: "Self-custodial wallet" },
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
                Until now, your 1Shot Wallet lived inside the apps that
                embedded it. If a team built on 1Shot, you could sign in with a
                passkey and go. If you wanted to use the same account somewhere
                else, such as a DEX, an NFT marketplace or a governance portal,
                you were out of luck.
              </p>
              <p>
                Starting today,{" "}
                <Strong>
                  1Shot Wallet is a{" "}
                  <ExternalLink href={WALLETCONNECT_URL}>
                    WalletConnect
                  </ExternalLink>{" "}
                  wallet.
                </Strong>{" "}
                Any dApp that shows the WalletConnect modal can now connect to
                your 1Shot account. You don&apos;t install an extension,
                download a mobile app or write down a seed phrase. You only
                need your passkey.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How it works
              </h2>
              <div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <video
                  src={WALLETCONNECT_SELECT_VIDEO}
                  className="w-full h-auto"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label='Demo: searching "1Shot" in the WalletConnect modal and selecting 1Shot Wallet'
                />
              </div>
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  <Strong>Open the dApp&apos;s connect screen.</Strong> Click
                  &quot;Connect Wallet&quot; on any site that uses WalletConnect
                  (
                  <ExternalLink href={REOWN_APPKIT_URL}>
                    Reown AppKit
                  </ExternalLink>
                  , Web3Modal, RainbowKit and other WalletConnect-powered
                  modals).
                </li>
                <li>
                  <Strong>Search for &quot;1Shot&quot;.</Strong> In the wallet
                  search tab, type <em>1Shot</em> and pick{" "}
                  <Strong>1Shot Wallet</Strong>.
                </li>
                <li>
                  <Strong>Approve with your passkey.</Strong> 1Shot Wallet
                  opens in a new browser tab, shows you which app is asking to
                  connect, and asks you to confirm. Use Face ID, Touch ID,
                  Windows Hello or your security key.
                </li>
                <li>
                  <Strong>Use it like any other wallet.</Strong> Swaps, mints,
                  approvals and message signatures all come back to your 1Shot
                  Wallet for review. You approve each one with your passkey,
                  and the dApp gets the result.
                </li>
              </ol>
              <p>
                That&apos;s the whole setup. Because your wallet runs in the
                browser, it works the same on a laptop, a borrowed computer or
                your phone.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why this matters
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <Strong>No extension, no app store.</Strong> Browser-extension
                  wallets ask you to trust a piece of software with broad
                  access to every page you visit. Mobile wallets ask you to
                  switch devices in the middle of a flow. 1Shot Wallet is a web
                  wallet secured by a passkey, so the only thing you carry
                  around is a credential your device already protects.
                </li>
                <li>
                  <Strong>One account everywhere.</Strong> The account you
                  created inside a 1Shot-powered app is the same account you
                  can now bring to the wider ecosystem, with the same address
                  and balances.
                </li>
                <li>
                  <Strong>Self-custodial by design.</Strong> Your keys are
                  derived from your passkey inside an isolated signing layer.
                  Neither 1Shot nor the dApp you&apos;re connecting to ever
                  holds them.
                </li>
                <li>
                  <Strong>You can read what you sign.</Strong> Transaction
                  prompts use{" "}
                  <Link href={CLEAR_SIGNING_POST} className={linkClass}>
                    ERC-7730 clear signing
                  </Link>{" "}
                  when a descriptor exists, so you see &quot;Swap 1,500 USDC
                  for 0.42 ETH&quot; instead of a wall of hex. WalletConnect&apos;s
                  Verify API also runs on every connection, and 1Shot Wallet
                  blocks sites flagged as malicious before you can approve
                  them.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What&apos;s supported
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <Strong>EVM networks:</Strong>{" "}
                  {SUPPORTED_EVM_MAINNETS.join(", ")}, plus the{" "}
                  {SUPPORTED_EVM_TESTNETS.join(", ")} testnets.
                </li>
                <li>
                  <Strong>Beyond EVM:</Strong> dApps that request Solana or
                  Bitcoin sessions over WalletConnect can connect to your 1Shot
                  account&apos;s Solana and Bitcoin addresses too, using{" "}
                  <Link href={ONE_PASSKEY_POST} className={linkClass}>
                    the same passkey
                  </Link>
                  .
                </li>
                <li>
                  <Strong>Standard wallet methods:</Strong> account and chain
                  requests,{" "}
                  {SUPPORTED_EVM_METHODS.map((method, i) => (
                    <span key={method}>
                      <Code>{method}</Code>
                      {i < SUPPORTED_EVM_METHODS.length - 1 ? ", " : ""}
                    </span>
                  ))}{" "}
                  and the rest of the methods dApps already rely on. dApps
                  that already work with WalletConnect don&apos;t need any
                  changes.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                For builders
              </h2>
              <p>
                If your dApp already uses WalletConnect, you&apos;re done: 1Shot
                Wallet shows up in your modal&apos;s search results
                automatically.
              </p>
              <p>
                If you&apos;d rather give users a passkey wallet inside your
                own app, with your branding, gasless transactions through the{" "}
                <Link href={RELAYER_DOCS} className={linkClass}>
                  1Shot public relayer
                </Link>{" "}
                and a fiat onramp,{" "}
                <Link href={WALLET_QUICKSTART} className={linkClass}>
                  embed 1Shot Wallet directly
                </Link>
                . Either way, your users get the same account. Learn more about{" "}
                <Link href={WALLET_PAGE} className={linkClass}>
                  1Shot Wallet
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Try it now
              </h2>
              <p>
                Open your favorite dApp, click <Strong>Connect Wallet</Strong>,
                search for <Strong>1Shot</Strong>, and approve with your
                passkey.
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
