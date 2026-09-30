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

const SLUG = "namefi-agent-native-domain";
const PATH = `/blog/${SLUG}`;
const PREVIEW_IMAGE = "/images/blog/namefi.png";
const NAMEFI_SITE = "https://namefi.io";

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
          { url: PREVIEW_IMAGE, width: 1200, height: 800, alt: postMeta.title },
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

export default function NamefiAgentNativeDomainPostPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: post.title,
    description: metaDescription,
    url: absoluteUrl(PATH),
    datePublished: post.date,
    dateModified: post.date,
    author: post.author
      ? { "@type": "Person", name: post.author.name, url: post.author.url }
      : { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
    },
    image: [absoluteUrl(PREVIEW_IMAGE)],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post.category,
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
              Powering Namefi&apos;s Agent-Native Domain Registry: Autonomous
              Domain Management with x402 and SIWE
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-4">
              The infrastructure behind the first domain registrar where AI
              agents can purchase, own, and manage domain names end-to-end —
              without human intervention.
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
                title="Namefi agent-native domain demo (YouTube)"
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/OYboYi4cn04"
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
                <a
                  href={NAMEFI_SITE}
                  className="font-semibold text-[#239aaa] hover:underline"
                >
                  Namefi.io
                </a>{" "}
                is an ICANN-accredited domain name registrar built for the
                onchain era. On Ethereum and Base, users can buy, sell, and
                trade domain names as onchain assets — bringing the $5B+ domain
                market into the world of programmable ownership. When the Namefi
                team set out to make their platform truly agent-native, they
                needed payment and authentication infrastructure that could keep
                up with how AI agents actually operate.
              </p>
              <p>They chose 1Shot API.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The Challenge: Giving Agents Ownership
              </h2>
              <p>
                The vision was straightforward but technically demanding: an AI
                agent should be able to purchase a domain name, pay for it, and
                configure its own DNS records — all without a human ever logging
                into a portal.
              </p>
              <p>
                That requires solving two distinct problems. First,{" "}
                <strong className="text-slate-900">payment</strong>: agents need
                a way to spend onchain funds autonomously, which means a payment
                layer that works with smart contract accounts, not just
                human-held EOA wallets. Second,{" "}
                <strong className="text-slate-900">authentication</strong>: DNS
                management portals are built around human login flows, which
                agents can&apos;t participate in natively.
              </p>
              <p>
                Off-the-shelf solutions don&apos;t address either cleanly at the
                infrastructure level.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What 1Shot API Provided
              </h2>

              <h3 className="font-headline text-lg font-semibold text-slate-900 pt-1">
                x402 Payment Facilitation
              </h3>
              <p>
                1Shot API&apos;s x402 facilitator handles stablecoin payments on
                Base using the emerging x402 payment standard, enabling agents
                to purchase domain names using USDC without any human-initiated
                transaction flow. Three details made this the right fit for
                Namefi:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  <strong className="text-slate-900">
                    Dedicated private facilitator wallet
                  </strong>{" "}
                  — each integration gets its own isolated wallet, keeping
                  payment flows clean and auditable
                </li>
                <li>
                  <strong className="text-slate-900">
                    EIP-1271 smart contract signature compatibility
                  </strong>{" "}
                  — agents operating through smart contract accounts can sign
                  and authorize payments natively, without EOA workarounds
                </li>
                <li>
                  <strong className="text-slate-900">
                    Static call payment simulation
                  </strong>{" "}
                  — 1Shot API simulates payments via static calls before
                  checkout, so transactions from smart contract accounts pass
                  pre-checkout validation without reverting on-chain. This is
                  the difference between an agent that can reliably transact and
                  one that fails unpredictably at the last step.
                </li>
              </ul>

              <h3 className="font-headline text-lg font-semibold text-slate-900 pt-2">
                Sign In With Ethereum (SIWE) for DNS Management
              </h3>
              <p>
                Once a domain is purchased, agents need to manage it.
                Namefi&apos;s DNS management layer uses Sign In With Ethereum,
                which lets agents authenticate using their onchain identity
                rather than a username and password. This means an agent that
                owns a domain can update DNS records, configure subdomains, and
                manage its namespace entirely through cryptographic signatures —
                no portal login required.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Agents Buy Their Own Domains, End-to-End
              </h2>
              <p>
                To demonstrate what this looks like in practice, the 1Shot API
                team built a working demo using the Replit agent and{" "}
                <a
                  href="https://1shotpay.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#239aaa] hover:underline"
                >
                  1ShotPay
                </a>
                . In the walkthrough, the agent autonomously purchases a domain
                name, pays in USDC via x402, and then configures the custom
                domain directly on its own Replit project — all without a single
                login to a DNS management interface.
              </p>
              <p>
                The video shows this isn&apos;t a future capability; it actually
                works today.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                A New Category: The Agent-Native Registrar
              </h2>
              <p>
                With x402 payments and SIWE-based DNS management live, Namefi is
                now the first and only agent-native domain name registrar on the
                market. Agents can handle every aspect of domain ownership
                autonomously — acquisition, payment, and configuration — closing
                the loop on a workflow that previously required human
                intervention at every step.
              </p>
              <p>
                As agentic AI systems take on more operational responsibility,
                the infrastructure they depend on needs to meet them where they
                are. Namefi built the registrar. 1Shot API built the payment and
                authentication layer that makes it autonomous.
              </p>
            </section>

            <p className="pt-2 border-t border-slate-100 text-slate-800 font-medium">
              Building an agent-native product that needs x402 payment
              infrastructure or smart contract account support?{" "}
              <a
                href="mailto:info@1shotapi.com?subject=Agent-native%20x402%20infrastructure"
                className="text-[#239aaa] font-semibold hover:underline inline-flex items-center gap-0.5"
              >
                Talk to the 1Shot API team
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
