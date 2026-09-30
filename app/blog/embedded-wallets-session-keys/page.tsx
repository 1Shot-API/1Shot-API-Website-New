import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { SessionKeyDelegationFlowDiagram } from "../../components/SessionKeyDelegationFlowDiagram";
import { SessionKeyRedelegationDiagram } from "../../components/SessionKeyRedelegationDiagram";
import { JsonLd } from "../../components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import {
  BLOG_FAQ,
  EMBEDDED_WALLETS_SESSION_KEYS_SLUG,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
} from "../../lib/blog/embedded-wallets-session-keys-markdown";
import { getPostBySlug } from "../../lib/blog";
import { pageMetaDescription } from "../../lib/meta-description";

const SLUG = EMBEDDED_WALLETS_SESSION_KEYS_SLUG;
const PATH = `/blog/${SLUG}`;
const HERO_IMAGE = "/images/blog/Session-Keys.png";
const WALLET_PAGE = "/solutions/1shot-wallet";
const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
const GAS_QUICKSTART = "/docs/quickstarts/gas-sponsorship-eip7710";
const WALLET_QUICKSTART = "/docs/quickstarts/1shot-wallet";
const PERMISSION_CONTEXT = "/docs/relayer/get-started/permission-context";
const EMBEDDED_WALLETS_POST = "/blog/what-are-embedded-wallets";
const WHO_CONTROLS_POST = "/blog/who-actually-controls-an-embedded-wallet";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const EIP_7702 = "https://eips.ethereum.org/EIPS/eip-7702";
const ERC_7710 = "https://eips.ethereum.org/EIPS/eip-7710";
const ERC_7715 = "https://eips.ethereum.org/EIPS/eip-7715";
const ERC4337_SESSION_KEYS =
  "https://docs.erc4337.io/smart-accounts/session-keys-and-delegation.html";
const METAMASK_ADVANCED_PERMISSIONS =
  "https://docs.metamask.io/smart-accounts-kit/guides/advanced-permissions/execute-on-metamask-users-behalf/";
const METAMASK_DELEGATION_OVERVIEW =
  "https://docs.metamask.io/smart-accounts-kit/concepts/delegation/overview/";
const METAMASK_CREATE_REDELEGATION =
  "https://docs.metamask.io/smart-accounts-kit/guides/advanced-permissions/create-redelegation/";
const PEGLER_PORTABLE_SESSIONS =
  "https://peglerweb.services/blog/eip-7702-dapp-interoperability/";

const linkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

const postMeta = getPostBySlug(SLUG);
const modifiedTime = postMeta?.modifiedDate ?? postMeta?.date;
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
        modifiedTime,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.seoCategory ?? SEO_CATEGORY,
        tags: [...SEO_KEYWORDS],
        images: [
          {
            url: absoluteUrl(OG_IMAGE),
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
        images: [{ url: absoluteUrl(OG_IMAGE), alt: OG_IMAGE_ALT }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

export default function EmbeddedWalletsSessionKeysBlogPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: SEO_HEADLINE,
    description: META_DESCRIPTION,
    url: absoluteUrl(PATH),
    datePublished: post.date,
    dateModified: post.modifiedDate ?? post.date,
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
    articleSection: post.seoCategory ?? SEO_CATEGORY,
    about: [
      { "@type": "Thing", name: "Session keys" },
      { "@type": "Thing", name: "Embedded wallets" },
      { "@type": "Thing", name: "ERC-7710" },
      { "@type": "Thing", name: "ERC-7715" },
      { "@type": "Thing", name: "EIP-7702" },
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
              alt={OG_IMAGE_ALT}
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Sessions remove approval fatigue
              </h2>
              <p>
                Session keys let embedded wallets act without asking the user to
                approve every transaction. Their value, however, is not merely
                fewer prompts.
              </p>
              <p>
                Our{" "}
                <Link href={EMBEDDED_WALLETS_POST} className={linkClass}>
                  embedded-wallet overview
                </Link>{" "}
                explains the category; this article focuses on how scoped
                automation works once a wallet is embedded.
              </p>
              <p>
                A well-designed session key gives an application less authority
                than the user&apos;s primary wallet and makes that boundary
                enforceable.
              </p>
              <p>
                Session keys and delegations are therefore not competing
                approaches. Session keys describe the broader pattern of
                temporary or scoped authority, while delegation frameworks are one
                way to request, grant, and redeem that authority.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What is a session key?
              </h2>
              <p>
                A session key is a temporary key or account that can act for a
                user&apos;s wallet within defined limits. It lets an application
                approve later transactions without exposing the wallet&apos;s
                primary key or interrupting the user for every action.
              </p>
              <p>
                Session keys are a design pattern rather than one settled
                Ethereum standard, so implementations vary. A useful session
                should define both how long the authority lasts and what the
                delegated key can do.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How delegations scope session-key authority
              </h2>
              <p>
                Delegation frameworks can express those limits as enforceable
                permissions. In MetaMask&apos;s Advanced Permissions model, for
                example, a user grants a session account authority that can be
                redeemed through a Delegation Manager. Useful boundaries include:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>approved assets;</li>
                <li>approved counterparties and contract targets;</li>
                <li>per-transaction and aggregate spending limits;</li>
                <li>permitted frequency;</li>
                <li>expiration and revocation;</li>
                <li>permitted calls, chains, or outcomes.</li>
              </ul>
              <p>
                These controls turn a session from a temporary credential into
                bounded authority. An application, service, or AI agent can act
                inside the policy without taking custody or receiving the
                user&apos;s root authority.
              </p>
              <p>
                ERC-7710 also supports{" "}
                <a
                  href={METAMASK_DELEGATION_OVERVIEW}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  redelegation
                </a>
                . A delegate that already received permission can create a child
                delegation for another account, forming delegation chains where
                each link may only maintain or reduce scope. Caveats stack: a
                child delegation inherits every restriction from its parent and
                may add tighter ones.
              </p>
              <SessionKeyRedelegationDiagram />
              <p>
                That pattern is especially useful for sub-agent architectures.
                A user might approve one orchestrator agent with a bounded
                monthly USDC budget, and the orchestrator{" "}
                <a
                  href={METAMASK_CREATE_REDELEGATION}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  redelegates
                </a>{" "}
                narrower slices to specialized sub-agents for research, vendor
                payments, or scheduling. The user signs once; each sub-agent
                operates within an attenuated budget without separate wallet
                prompts.
              </p>
              <p>
                Smart accounts under{" "}
                <a
                  href={ERC4337_SESSION_KEYS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  ERC-4337
                </a>{" "}
                have used session keys for years; delegation frameworks extend
                that idea to permission objects wallets and relayers can
                inspect, revoke, and enforce onchain, including for EOAs
                upgraded via EIP-7702.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How a session flows from approval to enforcement
              </h2>
              <SessionKeyDelegationFlowDiagram />
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why embedded wallets and AI agents need both permission and
                execution layers
              </h2>
              <p>
                Session keys address authorization, while gas abstraction
                addresses execution. Removing repeated approval prompts does not
                help if every automated action still depends on the user holding
                a native gas token or returning to the wallet.{" "}
                <Link href={GAS_QUICKSTART} className={linkClass}>
                  Relayers, paymasters, and similar infrastructure
                </Link>{" "}
                can handle that transaction path without expanding the
                session&apos;s authority.
              </p>
              <p>
                For agentic finance, the permission must also describe the
                intended result. An agent authorized to &ldquo;sign for the next
                hour&rdquo; has a clock, not a financial policy. An agent
                authorized to pay one vendor up to $500 per week in USDC for 30
                days has an instruction the user can understand, the
                infrastructure can enforce, and the enterprise can review.
              </p>
              <p>
                In short:{" "}
                <strong className="text-slate-900">
                  7715 is the ask, 7710 is the enforce, 7702 is the account
                  shape.
                </strong>{" "}
                Draft{" "}
                <a
                  href={ERC_7715}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  ERC-7715
                </a>{" "}
                defines wallet methods for requesting, inspecting, and revoking
                execution permissions. Draft{" "}
                <a
                  href={ERC_7710}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  ERC-7710
                </a>{" "}
                defines an onchain interface for redeeming them, and{" "}
                <a
                  href={EIP_7702}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  EIP-7702
                </a>{" "}
                can give an existing Externally Owned Account (EOA)
                smart-account capabilities without changing its address.
                EIP-7702 standardized account shape, but{" "}
                <a
                  href={PEGLER_PORTABLE_SESSIONS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  portable session permissions across apps remain fragmented
                </a>
                —teams should verify which wallet interfaces and redemption
                paths their stack actually supports.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What enterprises should evaluate
              </h2>
              <p>
                1Shot supports constrained account delegation using draft
                ERC-7710 and ERC-7715 with EIP-7702-compatible account
                capabilities. Before giving software recurring authority over an
                embedded wallet, enterprises should ask:
              </p>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 md:p-6">
                <p className="text-[10px] font-label font-bold uppercase tracking-[0.2em] text-[#239aaa] mb-3">
                  A failure mode teams miss
                </p>
                <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed">
                  An application requests a session authorized only by
                  time (&ldquo;sign for the next hour&rdquo;) with no limits on
                  assets, destinations, or spend. Until expiry, the agent can
                  send value anywhere. The permission records when authority
                  ends, but nothing about what the agent may do with it. That is
                  exactly the kind of over-broad grant enterprises should reject.
                </p>
              </div>
              <ol className="list-decimal pl-6 space-y-2 marker:text-[#239aaa] marker:font-semibold">
                <li>
                  Can authority be limited by asset, destination, amount,
                  frequency, chain, and time?
                </li>
                <li>
                  Can the user inspect, revoke, or allow the session to expire?
                </li>
                <li>
                  Does the user retain custody of the wallet and funds?
                </li>
                <li>
                  Can the application sponsor or abstract gas without
                  broadening the permission?
                </li>
                <li>
                  Can the application prove that each action stayed within
                  policy and recover cleanly when a permission becomes invalid?
                </li>
              </ol>
              <p>
                The best session-key architecture does more than hide wallet
                prompts. It turns one informed approval into limited,
                revocable, and verifiable authority that remains tied to the
                user&apos;s intended outcome.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What 1Shot does in practice
              </h2>
              <p>
                In 1Shot Wallet, a user can approve a{" "}
                <strong className="text-slate-900">
                  periodic transfer permission
                </strong>{" "}
                through EIP-7715-compatible wallet RPC methods. If the account
                is already upgraded to a smart account on that chain, the signed
                delegation is returned to the host application. If it is not,
                the wallet upgrades the user&apos;s Externally Owned Account
                (EOA) automatically by submitting an EIP-7702 authorization to
                the chain through the{" "}
                <Link href={GAS_QUICKSTART} className={linkClass}>
                  public relayer
                </Link>
                .
              </p>
              <p>
                When the application or agent later executes a transaction on the
                user&apos;s behalf, the host sends the ERC-7710 delegation
                payload to the public relayer. The relayer redeems the bundle
                onchain without asking the user for another approval. See the{" "}
                <Link href={WALLET_QUICKSTART} className={linkClass}>
                  1Shot Wallet quickstart
                </Link>{" "}
                to embed the wallet and the{" "}
                <Link href={PERMISSION_CONTEXT} className={linkClass}>
                  permission context guide
                </Link>{" "}
                for how signed delegations are formatted for redemption.
              </p>
              <p>
                Onchain contracts enforce the delegation signatures and caveats
                during redemption. Gas sponsorship covers submission, but the
                granted permission still defines what may be executed.
              </p>
            </section>

            <section className="rounded-2xl border border-[#239aaa]/20 bg-[#eef8f9]/60 p-6 md:p-8 space-y-4">
              <h2 className="font-headline text-lg font-semibold text-slate-900">
                Learn more about 1Shot Wallet
              </h2>
              <p className="text-slate-700">
                1Shot Wallet is a permissionless embedded wallet with
                programmable permissions for assets, counterparties, amounts,
                frequency, and duration.
              </p>
              <Link
                href={WALLET_PAGE}
                className="inline-flex items-center gap-1 rounded-xl bg-[#239aaa] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d7f8d]"
              >
                Explore the 1Shot Wallet
                <span aria-hidden> →</span>
              </Link>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Frequently asked questions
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

            <section className="space-y-3 pt-2 border-t border-slate-100">
              <h2 className="font-headline text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Sources
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={EIP_7702}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    EIP-7702
                  </a>
                </li>
                <li>
                  <a
                    href={ERC_7710}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    ERC-7710
                  </a>
                </li>
                <li>
                  <a
                    href={ERC_7715}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    ERC-7715
                  </a>
                </li>
                <li>
                  <a
                    href={ERC4337_SESSION_KEYS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    ERC-4337 Session Keys &amp; Delegation
                  </a>
                </li>
                <li>
                  <a
                    href={METAMASK_ADVANCED_PERMISSIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    MetaMask Advanced Permissions
                  </a>
                </li>
                <li>
                  <a
                    href={PEGLER_PORTABLE_SESSIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Joe Pegler, EIP-7702 Did Its Job. Portable Sessions Are Still
                    Waiting
                  </a>
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-headline text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Related reading
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href={EMBEDDED_WALLETS_POST} className={linkClass}>
                    What are embedded wallets?
                  </Link>
                </li>
                <li>
                  <Link href={WHO_CONTROLS_POST} className={linkClass}>
                    Who actually controls an embedded wallet?
                  </Link>
                </li>
                <li>
                  <Link href={GAS_QUICKSTART} className={linkClass}>
                    Gas abstraction quickstart (EIP-7710)
                  </Link>
                </li>
                <li>
                  <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                    Gas abstraction relayer solution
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
