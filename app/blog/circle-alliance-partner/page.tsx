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

const SLUG = "circle-alliance-partner";
const PATH = `/blog/${SLUG}`;
const HERO_IMAGE = "/images/blog/Circle-Alliance.png";
const OG_IMAGE = "/images/blog/Circle-Alliance-og.png";
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;
const CIRCLE_GRANTS = "https://www.circle.com/grant";
const CIRCLE_PARTNER_DIRECTORY =
  "https://partners.circle.com/partner/1shot-api";
const WALLET_PAGE = "/solutions/1shot-wallet";
const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
const OKX_GAS_STATION_POST = "/blog/okx-wallet-gas-station";

const SEO_KEYWORDS = [
  "Circle Alliance Partner",
  "Circle Developer Grants",
  "1Shot API",
  "USDC",
  "stablecoin infrastructure",
  "embedded wallets",
  "gas abstraction",
  "Arc",
  "Circle Developer Platform",
] as const;

const postMeta = getPostBySlug(SLUG);
const metaDescription = postMeta
  ? pageMetaDescription(postMeta.description)
  : "";

export const metadata: Metadata = postMeta
  ? {
      title: { absolute: `${postMeta.title} | 1Shot API Blog` },
      description: metaDescription,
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
        title: postMeta.title,
        description: metaDescription,
        url: absoluteUrl(PATH),
        type: "article",
        publishedTime: postMeta.date,
        modifiedTime: postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.category,
        tags: [...SEO_KEYWORDS],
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
        title: postMeta.title,
        description: metaDescription,
        images: [{ url: absoluteUrl(OG_IMAGE), alt: postMeta.title }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

export default function CircleAlliancePartnerPostPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const seoKeywordsJoined = SEO_KEYWORDS.join(", ");

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: post.title,
    description: metaDescription,
    url: absoluteUrl(PATH),
    datePublished: post.date,
    dateModified: post.date,
    keywords: seoKeywordsJoined,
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
      { "@type": "Organization", name: "Circle", url: "https://www.circle.com" },
      { "@type": "Thing", name: "Circle Alliance Partner Program" },
      { "@type": "Thing", name: "USDC" },
      { "@type": "Thing", name: "Embedded wallets" },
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
              1Shot API Joins the Circle Alliance Partner Network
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
              alt="1Shot API joins the Circle Alliance Partner network"
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-6 text-[15px] sm:text-base">
            <p>
              We&apos;re excited to announce that 1Shot API is now a Circle
              Alliance Partner.
            </p>
            <p>
              Joining the Circle Alliance Partner network marks an important
              milestone for 1Shot as we continue building infrastructure that
              makes programmable stablecoin payments and embedded wallets easier
              for businesses to adopt and scale.
            </p>
            <p>
              1Shot provides{" "}
              <Link
                href={WALLET_PAGE}
                className="font-semibold text-[#239aaa] hover:underline"
              >
                non-custodial embedded wallets
              </Link>
              ,{" "}
              <Link
                href={GAS_RELAYER_PAGE}
                className="font-semibold text-[#239aaa] hover:underline"
              >
                gas abstraction
              </Link>
              , and programmable transaction infrastructure designed for
              fintechs, wallets, neobanks, and AI-powered applications.
            </p>
            <p>
              This also builds on our participation in Circle&apos;s Developer
              Grant Program, where 1Shot was selected as a recipient in Cohort
              2. The program supports teams building on Arc and the Circle
              Developer Platform through funding, technical guidance, ecosystem
              access, and co-marketing support.{" "}
              <a
                href={CIRCLE_GRANTS}
                className="font-semibold text-[#239aaa] hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn more about Circle Developer Grants
              </a>
              .
            </p>
            <p>
              We&apos;re grateful to the Circle team for supporting 1Shot and
              excited to continue working together to make stablecoin-based
              financial products more accessible to developers and their users.
            </p>
            <p>
              <a
                href={CIRCLE_PARTNER_DIRECTORY}
                className="font-semibold text-[#239aaa] hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn more about 1Shot in the Circle Alliance Partner Directory
              </a>
              .
            </p>

            <section className="space-y-3 pt-2 border-t border-slate-100">
              <h2 className="font-headline text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Related reading
              </h2>
              <ul className="space-y-2 text-sm">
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
                    Gas abstraction relayer for stablecoin-native transactions
                  </Link>
                </li>
                <li>
                  <Link
                    href={OKX_GAS_STATION_POST}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    Powering OKX Wallet&apos;s Gas Station with USDC gas payments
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
