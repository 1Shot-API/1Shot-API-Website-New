import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "../components/Footer";
import { Icon } from "../components/Icon";
import { JsonLd } from "../components/JsonLd";
import { Nav } from "../components/Nav";
import { BLOG_POSTS } from "../lib/blog";
import { pageMetaDescription } from "../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../lib/site";

const PATH = "/blog";
const TITLE = "Blog";
const DESCRIPTION =
  "Product updates, customer stories, and technical notes from the 1Shot API team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    type: "website",
  },
  twitter: { ...TWITTER_CARD_BASE, title: TITLE, description: DESCRIPTION },
};

const BLOG_JSONLD = {
  "@type": "Blog",
  name: "1Shot API Blog",
  description: DESCRIPTION,
  url: absoluteUrl(PATH),
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: pageMetaDescription(post.description),
    url: absoluteUrl(`/blog/${post.slug}`),
    datePublished: post.date,
    dateModified: post.date,
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          url: post.author.url,
          jobTitle: post.author.title,
        }
      : undefined,
  })),
};

function formatDate(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={BLOG_JSONLD} />
      <Nav />
      <main className="site-main">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 md:py-24">
          <header className="mb-14">
            <div className="content-page-eyebrow">
              Blog
            </div>
            <h1 className="content-page-title">
              Insights from 1Shot
            </h1>
            <p className="content-page-intro">
              Case studies, launches, and technical deep dives.
            </p>
          </header>

          <ul className="flex flex-col gap-0 divide-y divide-slate-200 border-t border-slate-200">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block py-8 first:pt-0 hover:opacity-95 transition-opacity"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    {post.category ? (
                      <span className="text-[10px] font-label font-bold uppercase tracking-widest text-[#239aaa]">
                        {post.category}
                      </span>
                    ) : null}
                    <time
                      dateTime={post.date}
                      className="text-sm text-slate-500 sm:text-right shrink-0"
                    >
                      {formatDate(post.date)}
                    </time>
                  </div>
                  <h2 className="font-headline text-xl sm:text-2xl font-semibold text-slate-900 group-hover:text-[#1d7f8d] transition-colors leading-snug mb-2">
                    {post.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-3">
                    {post.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#239aaa]">
                    Read article
                    <Icon
                      name="arrow_forward"
                      className="text-base group-hover:translate-x-0.5 transition-transform"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
