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

const SLUG = "metamask-1shot-api-dev-cook-off";
const PATH = `/blog/${SLUG}`;
const PREVIEW_IMAGE = "/images/blog/Dev%20Cookoff%20Announcement.png";

const RELAYER_DOCS_PATH = "/docs/quickstarts/gas-sponsorship-eip7710";
const HACKQUEST_REGISTER =
  "https://www.hackquest.io/hackathons/MetaMask-Smart-Accounts-Kit-x-1Shot-API-x-Venice-AI-Dev-Cook-Off";
const VENICE_AI = "https://venice.ai";

const SEO_DESCRIPTION =
  "$16,000 MetaMask x 1Shot x Venice AI hackathon. Smart Accounts Kit, ERC-7710/EIP-7710, x402 & relayer tracks. Kickoff May 19; submit by June 15, 2026.";

const SEO_KEYWORDS = [
  "MetaMask Smart Accounts Kit",
  "ERC-7715",
  "EIP-7710",
  "ERC-7710",
  "x402",
  "Venice AI",
  "HackQuest",
  "Web3 hackathon",
  "1Shot API",
  "permissionless relayer",
  "gas abstraction",
  "redelegation",
  "agent-to-agent",
  "EIP-7702",
  "autonomous agents",
  "delegated execution",
] as const;
const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: {
        absolute: "MetaMask x 1Shot Dev Cook Off Hackathon | 1Shot API Blog",
      },
      description: META_DESCRIPTION,
      keywords: [...SEO_KEYWORDS],
      category: "Announcement",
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
        description: META_DESCRIPTION,
        url: absoluteUrl(PATH),
        type: "article",
        publishedTime: postMeta.date,
        modifiedTime: postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.category,
        tags: [...SEO_KEYWORDS],
        images: [
          { url: PREVIEW_IMAGE, width: 1280, height: 720, alt: postMeta.title },
        ],
      },
      twitter: {
        ...TWITTER_CARD_BASE,
        title: postMeta.title,
        description: META_DESCRIPTION,
        images: [{ url: PREVIEW_IMAGE, alt: postMeta.title }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

function ArticleDivider() {
  return <hr className="border-slate-200 my-10 md:my-12" />;
}

export default function Metamask1shotApiDevCookOffPostPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const seoKeywordsJoined = SEO_KEYWORDS.join(", ");

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: post.title,
    description: META_DESCRIPTION,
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
    image: [absoluteUrl(PREVIEW_IMAGE)],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post.category,
    about: [
      { "@type": "Thing", name: "MetaMask Smart Accounts Kit" },
      { "@type": "Thing", name: "ERC-7710" },
      { "@type": "Thing", name: "EIP-7710" },
      { "@type": "Thing", name: "ERC-7715" },
      { "@type": "Thing", name: "x402" },
      { "@type": "Thing", name: "Venice AI" },
      { "@type": "Thing", name: "1Shot Permissionless Relayer" },
      {
        "@type": "Thing",
        name: "MetaMask Smart Accounts Kit x 1Shot API Dev Cook Off",
      },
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

  const eventJsonLd = {
    "@type": "Event",
    name: "MetaMask Smart Accounts Kit x 1Shot API Dev Cook Off",
    description: META_DESCRIPTION,
    startDate: "2026-05-19",
    endDate: "2026-06-15",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: {
      "@type": "VirtualLocation",
      url: HACKQUEST_REGISTER,
    },
    image: [absoluteUrl(PREVIEW_IMAGE)],
    organizer: [
      { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      { "@type": "Organization", name: "MetaMask", url: "https://metamask.io" },
      { "@type": "Organization", name: "Venice AI", url: VENICE_AI },
    ],
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: HACKQUEST_REGISTER,
      name: "Hackathon registration",
    },
    url: absoluteUrl(PATH),
    sameAs: [HACKQUEST_REGISTER],
  };

  return (
    <>
      <JsonLd data={[articleJsonLd, eventJsonLd, breadcrumbJsonLd]} />
      <Nav />
      <main className="pt-20">
        <article className="max-w-3xl mx-auto px-5 sm:px-8 py-12 md:py-20">
          <header className="mb-10 md:mb-12 border-b border-slate-200 pb-8">
            <p className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
              {post.category ?? "Blog"}
            </p>
            <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 mb-4 leading-tight">
              We&apos;re Co-Hosting a Hackathon with MetaMask — Here&apos;s What
              You Need to Know
            </h1>
            <p className="text-lg font-semibold text-slate-800 leading-relaxed mb-4">
              $16,000 in prizes. Four technical tracks. One goal: ship the most
              capable Web3 agents ever built.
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
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900/5 shadow-sm">
              <iframe
                title="MetaMask Smart Accounts Kit x 1Shot API x Venice AI Dev Cook Off kickoff (YouTube)"
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/wrtzlw0zFKA"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <p>
                We&apos;re thrilled to announce that 1Shot API is co-hosting the{" "}
                <strong className="text-slate-900">
                  MetaMask Smart Accounts Kit x 1Shot API Dev Cook Off
                </strong>{" "}
                alongside MetaMask and Venice AI. If you&apos;re building
                autonomous agents, intelligent wallets, or permission-driven
                dApps, this hackathon was made for you.
              </p>
              <p>
                Submissions close{" "}
                <strong className="text-slate-900">June 15, 2026</strong>. Prize
                announcements go out{" "}
                <strong className="text-slate-900">June 22, 2026</strong>.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why This Hackathon Matters
              </h2>
              <p>Two things are converging right now in Web3:</p>
              <ol className="list-decimal pl-6 space-y-3 marker:text-[#239aaa]">
                <li>
                  <strong className="text-slate-900">
                    Smart accounts are finally composable.
                  </strong>{" "}
                  ERC-7710 and ERC-7715 make it possible for agents to hold and
                  delegate granular permissions — meaning users can authorize
                  autonomous behavior without handing over full wallet control.
                </li>
                <li>
                  <strong className="text-slate-900">
                    Gas abstraction is no longer a pain.
                  </strong>{" "}
                  1Shot&apos;s{" "}
                  <Link
                    href={RELAYER_DOCS_PATH}
                    className="font-semibold text-[#239aaa] hover:underline"
                  >
                    Permissionless Relayer
                  </Link>{" "}
                  lets you execute EIP-7710 transactions and pay gas in
                  stablecoins (USDC, USDT, USDG, MUSD) with zero signup, zero
                  tier management, and zero pre-funded paymaster infrastructure.
                </li>
              </ol>
              <p>
                Put those two things together and you have the building blocks
                for a new generation of agentic Web3 applications. That&apos;s
                exactly what this hackathon is designed to surface.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-8">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The Four Tracks
              </h2>

              <div className="space-y-4">
                <h3 className="font-headline text-lg font-semibold text-slate-900">
                  <span aria-hidden>🏆 </span>
                  Best x402 + ERC-7710 — $3,000 total ($1,500 / $1,000 / $500)
                </h3>
                <p>
                  Build a project that uses ERC-7710 to power{" "}
                  <strong className="text-slate-900">
                    subscription and streaming payments via x402
                  </strong>
                  . The x402 protocol enables machine-readable payment flows —
                  pairing it with ERC-7710 smart accounts means you can build
                  agents that pay per request, subscribe autonomously, or stream
                  micropayments without any manual wallet interaction.
                </p>
                <p>
                  <strong className="text-slate-900">
                    What judges are looking for:
                  </strong>{" "}
                  A working integration where ERC-7710 permissions drive real
                  x402 payment calls. If you&apos;re using 1Shot API, your demo
                  should show it in action.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-headline text-lg font-semibold text-slate-900">
                  <span aria-hidden>🤖 </span>
                  Best Agent — $3,000 total ($1,500 / $1,000 / $500)
                </h3>
                <p>
                  Build the ultimate autonomous agent using MetaMask Smart
                  Accounts or Advanced Permissions (ERC-7715). There&apos;s
                  intentional latitude here — judges want to see creative,
                  well-executed ideas, not just technically correct
                  implementations.
                </p>
                <p>
                  <strong className="text-slate-900">
                    What judges are looking for:
                  </strong>{" "}
                  An agent where ERC-7710/7715 permissions are central to the
                  user experience — not bolted on. The MetaMask Smart Accounts
                  Kit integration must be visible in the demo&apos;s main flow.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-headline text-lg font-semibold text-slate-900">
                  <span aria-hidden>🔗 </span>
                  Best A2A Coordination — $3,000 total ($1,500 / $1,000 / $500)
                </h3>
                <p>
                  This is the most technically ambitious track. Build a system
                  where{" "}
                  <strong className="text-slate-900">
                    agents coordinate with each other via redelegation
                  </strong>{" "}
                  — ERC-7710&apos;s permission-hopping mechanism that lets one
                  agent pass scoped permissions to another.
                </p>
                <p>
                  This is the track for anyone thinking seriously about
                  multi-agent architectures. A user delegates to Agent A; Agent
                  A redelegates a narrower permission to Agent B; Agent B
                  executes. No intermediate approval prompts. No full key
                  exposure. Just composable, auditable delegation chains.
                </p>
                <p>
                  <strong className="text-slate-900">
                    What judges are looking for:
                  </strong>{" "}
                  Demonstrated redelegation in the demo. The more meaningfully
                  the A2A coordination maps to a real use case, the better.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-headline text-lg font-semibold text-slate-900">
                  <span aria-hidden>⛽ </span>
                  Best Use of 1Shot Permissionless Relayer — $1,000 total ($500
                  x2)
                </h3>
                <p>
                  Two prizes, open to all tracks. Use 1Shot&apos;s
                  permissionless relayer to:
                </p>
                <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                  <li>
                    Execute EIP-7710 transactions with gas paid in stablecoins
                  </li>
                  <li>
                    Use EIP-7702 authorizations to upgrade EOAs to smart
                    accounts through the relayer
                  </li>
                </ul>
                <p>
                  Projects that use{" "}
                  <strong className="text-slate-900">
                    relayer webhooks for transaction status updates
                  </strong>{" "}
                  (rather than polling) will score higher. The relayer is
                  designed to pair naturally with every other track —
                  there&apos;s no reason not to include it.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-headline text-lg font-semibold text-slate-900">
                  <span aria-hidden>🧠 </span>
                  Best Use of Venice AI
                </h3>
                <p>
                  Venice AI is joining this hackathon as a co-host, and for good
                  reason — privacy-preserving AI is a natural fit for autonomous
                  agent applications where users shouldn&apos;t have to choose
                  between capability and surveillance.
                </p>
                <p>
                  Venice is a privacy-first AI platform with 200+ frontier and
                  open-source models across text, image, video, code, and audio,
                  used by over 3 million people. It supports models from OpenAI,
                  Anthropic, xAI, and Google alongside Venice&apos;s own
                  uncensored and fully-private open-source models — all without
                  the data collection. Venice is accessible through its app, an
                  OpenAI-compatible API, or permissionlessly via staking.
                </p>
                <p>
                  For hackathon builders, Venice&apos;s OpenAI-compatible API
                  means you can drop it into any existing agent stack with
                  minimal friction. If your agent needs to reason, generate, or
                  decide — and you want to do that without your users&apos; data
                  being logged or used for training — Venice is the layer to
                  reach for.
                </p>
                <p>
                  <a
                    href={VENICE_AI}
                    className="font-semibold text-[#239aaa] hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Learn more at venice.ai
                  </a>
                </p>
              </div>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Technical Requirements at a Glance
              </h2>
              <p>
                All submissions must use either{" "}
                <strong className="text-slate-900">
                  MetaMask Smart Accounts
                </strong>{" "}
                or{" "}
                <strong className="text-slate-900">
                  Advanced Permissions (ERC-7715)
                </strong>{" "}
                via the MetaMask Smart Accounts Kit. The Kit is signer-agnostic
                — you can use MetaMask extension, MetaMask Embedded Wallets,
                Dynamic, Privy, or any compatible wallet provider.
              </p>
              <p>
                Your demo video must show a{" "}
                <strong className="text-slate-900">
                  working MetaMask Smart Accounts Kit integration in the main
                  flow
                </strong>{" "}
                of the app. Judges will not award track prizes for integrations
                that are peripheral or cosmetic.
              </p>
              <p>If you use 1Shot API, your demo must show it being used.</p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why Use 1Shot in Your Submission?
              </h2>
              <p>
                The 1Shot Permissionless Relayer is the fastest path to gas
                abstraction for EIP-7710 smart accounts:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  <strong className="text-slate-900">No signup.</strong> No
                  business account. No API key tiers.
                </li>
                <li>
                  <strong className="text-slate-900">
                    No paymaster infrastructure.
                  </strong>{" "}
                  You don&apos;t pre-fund anything. 1Shot handles operational
                  capacity.
                </li>
                <li>
                  <strong className="text-slate-900">JSON-RPC native.</strong>{" "}
                  Integrate directly. Ship immediately.
                </li>
                <li>
                  <strong className="text-slate-900">
                    Stablecoin gas payments.
                  </strong>{" "}
                  USDC, USDT, USDG, MUSD — pick what works for your users.
                </li>
                <li>
                  <strong className="text-slate-900">Enterprise-scale.</strong>{" "}
                  When traffic spikes, you don&apos;t upgrade a plan. It just
                  works.
                </li>
              </ul>
              <p>
                We&apos;ve also published a public{" "}
                <strong className="text-slate-900">relayer skill</strong> for
                agentic coding environments (Cursor, Copilot, Claude, etc.) so
                you can get the relayer wired up in minutes and spend the rest
                of your time on product.
              </p>
              <p>
                <Link
                  href={RELAYER_DOCS_PATH}
                  className="font-semibold text-[#239aaa] hover:underline"
                >
                  Relayer docs, quickstarts, and skills
                </Link>
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Key Dates
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Event
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-3">Hackathon announced</td>
                      <td className="px-4 py-3">May 15, 2026</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Kickoff livestream</td>
                      <td className="px-4 py-3">May 19, 2026</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Mentoring session</td>
                      <td className="px-4 py-3">Mid-hackathon</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Submission deadline</td>
                      <td className="px-4 py-3">
                        <strong className="text-slate-900">
                          June 15, 2026
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3">Prize announcement</td>
                      <td className="px-4 py-3">June 22, 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Workshops on x402 + 7710 and building agents with delegations
                will be announced in Discord and Telegram — follow along so you
                don&apos;t miss the live sessions.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-6">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Get Started
              </h2>
              <ul className="space-y-4">
                <li>
                  <strong className="text-slate-900">Register:</strong>{" "}
                  <a
                    href={HACKQUEST_REGISTER}
                    className="text-[#239aaa] font-semibold hover:underline break-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    hackquest.io/hackathons/MetaMask-Smart-Accounts-Kit-x-1Shot-API-x-Venice-AI-Dev-Cook-Off
                  </a>
                </li>
                <li>
                  <strong className="text-slate-900">1Shot API docs:</strong>{" "}
                  <Link
                    href={RELAYER_DOCS_PATH}
                    className="text-[#239aaa] font-semibold hover:underline break-all"
                  >
                    Read the gas sponsorship (EIP-7710) quickstart →
                  </Link>
                </li>
                <li>
                  <strong className="text-slate-900">
                    MetaMask Smart Accounts Kit:
                  </strong>{" "}
                  See the MetaMask developer resources for contracts, libraries,
                  and integration guides.
                </li>
              </ul>
              <p>
                If you&apos;re building in the agentic Web3 space, this is the
                moment. The infrastructure is ready. The prize pool is live. See
                you at the kickoff.
              </p>
            </section>

            <p className="pt-2 text-slate-600 italic">
              Questions? Drop into our Discord or Telegram. We&apos;ll be active
              throughout the hackathon.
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
