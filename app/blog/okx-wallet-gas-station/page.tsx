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
import { pageMetaDescription } from "../../lib/meta-description";

const SLUG = "okx-wallet-gas-station";
const PATH = `/blog/${SLUG}`;
const PREVIEW_IMAGE = "/images/preview/OKXGasStation.png";

const postMeta = getPostBySlug(SLUG);
const metaDescription = postMeta
  ? pageMetaDescription(postMeta.description)
  : "";

export const metadata: Metadata = postMeta
  ? {
      title: { absolute: `${postMeta.title} | 1Shot API Blog` },
      description: metaDescription,
      alternates: { canonical: PATH },
      openGraph: {
        title: postMeta.title,
        description: metaDescription,
        url: absoluteUrl(PATH),
        type: "article",
        publishedTime: postMeta.date,
        modifiedTime: postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.category,
        images: [
          { url: PREVIEW_IMAGE, width: 1200, height: 630, alt: postMeta.title },
        ],
      },
      twitter: {
        ...TWITTER_CARD_BASE,
        title: postMeta.title,
        description: metaDescription,
        images: [{ url: PREVIEW_IMAGE, alt: postMeta.title }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

export default function OkxWalletGasStationPostPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: post!.title,
    description: metaDescription,
    url: absoluteUrl(PATH),
    datePublished: post!.date,
    dateModified: post!.date,
    author: post!.author
      ? { "@type": "Person", name: post!.author.name, url: post!.author.url }
      : { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
    },
    image: [absoluteUrl(PREVIEW_IMAGE)],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post!.category,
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
        name: post!.title,
        item: absoluteUrl(PATH),
      },
    ],
  };

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <Nav />
      <main className="pt-20">
        <article className="max-w-3xl mx-auto px-5 sm:px-8 py-12 md:py-20">
          <header className="mb-10 md:mb-12 border-b border-slate-200 pb-8">
            <p className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              {post.category ?? "Blog"}
            </p>
            <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4 leading-tight">
              Powering OKX Wallet&apos;s Gas Station: High-Performance Gas
              Abstraction for the Smart Wallet Era
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              Custom transaction relay infrastructure for one of the
              world&apos;s most widely used self-custodial wallets.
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
            <p className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-slate-500 mb-3">
              Video
            </p>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900/5 shadow-sm">
              <iframe
                title="OKX Wallet Gas Station (YouTube)"
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/yEajoT6l4dU"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Overview
              </h2>
              <p>
                OKX Wallet is one of the largest self-custodial wallets in the
                world, with over 3 million users transacting across dozens of
                blockchains every day. When the OKX team set out to launch Gas
                Station — a native gas abstraction feature built for their new
                EIP-7702 smart wallet — they needed a relayer backend that could
                match the scale and reliability their users demand.
              </p>
              <p>
                They partnered with 1Shot API to build the infrastructure
                underneath.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The Challenge: Gas Abstraction at Scale
              </h2>
              <p>
                EIP-7702 is a meaningful leap forward for wallet UX. It lets
                traditional Ethereum EOA accounts temporarily behave like smart
                contract accounts — unlocking sponsored transactions, batch
                operations, and flexible gas payment without requiring users to
                hold native gas tokens on every chain they interact with.
              </p>
              <p>
                But enabling this cleanly across millions of users requires more
                than a standard smart account setup. Gas Station needed a
                publicly accessible, high-performance transaction relayer that
                could accept sponsored transactions, handle gas payment in
                stablecoins, and operate reliably across a broad set of networks
                — all without adding latency or friction to the wallet
                experience.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What 1Shot API Built
              </h2>
              <p>
                1Shot API designed and deployed a custom public transaction
                relayer purpose-built for OKX Wallet&apos;s EIP-7702 smart
                wallet standard. The Gas Station relayer supports:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  <strong className="text-slate-900">
                    12 blockchain networks
                  </strong>
                  , giving OKX users gas abstraction across the chains they use
                  most
                </li>
                <li>
                  <strong className="text-slate-900">
                    Stablecoin gas payment
                  </strong>{" "}
                  in USDT, USDG, and USDC — no native tokens required
                </li>
                <li>
                  <strong className="text-slate-900">
                    Public accessibility
                  </strong>
                  , so any OKX Wallet user can benefit without additional setup
                </li>
                <li>
                  <strong className="text-slate-900">
                    High-performance throughput
                  </strong>
                  , engineered for the transaction volumes a 3M+ user wallet
                  generates
                </li>
              </ul>
              <p>
                The result is a seamless experience where users can transact on
                supported networks without ever thinking about which gas token
                they need or whether they have enough of it.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Immediate Adoption
              </h2>
              <p>
                Gas Station launched on April 8, 2026 and saw immediate usage
                from day one. The feature was announced directly by the OKX
                Wallet team and quickly picked up by the community — a
                reflection of how much demand exists for this kind of
                frictionless, chain-agnostic experience in self-custodial
                wallets. Try it in{" "}
                <Link
                  href="https://chromewebstore.google.com/detail/okx-wallet/mcohilncbfahbmgdjkbpemcciiolgcge"
                  className="font-semibold text-[#239aaa] hover:underline"
                >
                  OKX Wallet for Chrome
                </Link>{" "}
                or visit the app store for iOS and Android.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why It Matters
              </h2>
              <p>
                The smart wallet transition — driven by standards like EIP-7702
                and EIP-7710 — is moving fast, and gas abstraction is one of the
                highest-impact UX improvements it enables. But the
                infrastructure to support it at production scale is non-trivial.
                Wallets need relayers that are reliable, fast, multi-chain, and
                designed for the specific transaction formats these new
                standards introduce.
              </p>
              <p>
                This is exactly what 1Shot API is built to deliver:
                purpose-built web3 infrastructure for the new generation of
                smart wallets, ready to deploy when teams need it most.
              </p>
            </section>

            <p className="pt-2 border-t border-slate-100 text-slate-800 font-medium">
              Building a smart wallet and need gas abstraction infrastructure?{" "}
              <a
                href="mailto:info@1shotapi.com?subject=Gas%20abstraction%20infrastructure"
                className="text-[#239aaa] font-semibold hover:underline inline-flex items-center gap-0.5"
              >
                Get in touch with 1Shot API
                <span aria-hidden> →</span>
              </a>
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
