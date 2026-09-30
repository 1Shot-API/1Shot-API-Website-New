import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { EmbeddedWalletControlComparisonDiagram } from "../../components/EmbeddedWalletControlComparisonDiagram";
import { JsonLd } from "../../components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import {
  BLOG_FAQ,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  WHO_CONTROLS_EMBEDDED_WALLET_SLUG,
} from "../../lib/blog/who-actually-controls-an-embedded-wallet-markdown";
import { getPostBySlug } from "../../lib/blog";
import { pageMetaDescription } from "../../lib/meta-description";

const SLUG = WHO_CONTROLS_EMBEDDED_WALLET_SLUG;
const PATH = `/blog/${SLUG}`;
const PREVIEW_IMAGE = "/images/blog/Who-Controls-The-Wallet.jpg";
const WALLET_PAGE = "/solutions/1shot-wallet";
const EMBEDDED_WALLETS_POST = "/blog/what-are-embedded-wallets";
const SELF_CUSTODIAL_WALLET_POST = "/blog/what-is-a-self-custodial-wallet";
const RIP_EMBEDDED_WALLETS_POST = "/blog/rip-embedded-wallets-stop-paying-privy";
const STABLECOIN_ONBOARDING_POST = "/blog/stablecoin-onboarding-conversion";
const WALLET_QUICKSTART = "/docs/quickstarts/1shot-wallet";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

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

export default function WhoControlsEmbeddedWalletBlogPage() {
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
      { "@type": "Thing", name: "Embedded wallets" },
      { "@type": "Thing", name: "Self-custody" },
      { "@type": "Thing", name: "WebAuthn PRF" },
      { "@type": "Thing", name: "Wallet provider dependency" },
      { "@type": "Thing", name: "Enterprise wallet evaluation" },
      { "@type": "Thing", name: "Wallet economics" },
      { "@type": "Thing", name: "Vendor lock-in" },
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
              src={PREVIEW_IMAGE}
              alt="Who controls the wallet? Provider-dependent access versus user-controlled access."
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Convenience is not the same as control
              </h2>
              <p>
                If an embedded wallet disappears with its provider, it was
                never truly the user&apos;s wallet. Before choosing a provider,
                enterprises should ask whether the wallet is genuinely
                non-custodial, whether users will retain access if the provider
                becomes unavailable, and whether the service&apos;s economics
                align with the business.
              </p>
              <p>
                Embedded wallets have made blockchain applications substantially
                easier to use. A user can create an account inside an
                application without installing a separate wallet, recording a
                seed phrase, or learning how public and private keys work.
              </p>
              <p>
                Our{" "}
                <Link
                  href={EMBEDDED_WALLETS_POST}
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  embedded-wallet overview
                </Link>{" "}
                explains the category and its high-level tradeoffs; this article
                goes deeper on operational continuity—what must remain available
                for users to keep signing and accessing assets if the original
                provider is no longer in the loop.
              </p>
              <p>
                But a simple interface does not necessarily mean the underlying
                wallet is independent of the provider that created it.
              </p>
              <p>
                Some provider-managed embedded wallets rely on proprietary,{" "}
                <a
                  href="https://docs.privy.io/security/wallet-infrastructure/architecture"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  cloud-hosted cryptographic infrastructure
                </a>{" "}
                to authorize transactions. The user may be described as
                controlling the account, but continued access still depends on
                the provider&apos;s servers, policies, pricing, and continued
                operation.
              </p>
              <p>
                That distinction matters because nominal ownership means little
                without continued access.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Is the wallet genuinely non-custodial?
              </h2>
              <p>
                A wallet is genuinely non-custodial only when the user controls
                transaction approval and the provider cannot move assets
                independently. Enterprises should begin by asking who holds the
                key, who can move assets, and who approves transactions.
              </p>
              <p>
                These are necessary questions, but they do not fully address
                operational control.
              </p>
              <p>
                A wallet can be described as self-custodial while still
                requiring a particular provider to reconstruct credentials,
                coordinate signatures, or approve access. If that service
                becomes unavailable, the user may still own the assets onchain
                while losing the practical ability to access or recover them.
              </p>
              <p>
                MPC is not itself the source of lock-in. The mechanical question
                is where the signing participants live and whether the user can
                satisfy the quorum independently. Web3Auth, for example,
                describes a{" "}
                <a
                  href="https://web3auth.io/mpc.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  self-custodial MPC model
                </a>{" "}
                in which users can sign without the server, while its own
                comparison explains that{" "}
                <a
                  href="https://blog.web3auth.io/mpc-embedded-wallet-comparison/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  server-only MPC
                </a>{" "}
                executes signing across provider-hosted nodes. Privy documents a
                separate{" "}
                <a
                  href="https://docs.privy.io/security/wallet-infrastructure/architecture"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  2-of-2 key-share architecture
                </a>{" "}
                in which its API and TEE participate in each signature; Turnkey
                uses a{" "}
                <a
                  href="https://docs.turnkey.com/security/non-custodial-key-mgmt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  secure-enclave model
                </a>{" "}
                in which encrypted private keys are decrypted and used only
                inside the enclave under policy. The label matters less than
                the actual signing path.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Will users retain access if the provider disappears?
              </h2>
              <EmbeddedWalletControlComparisonDiagram />
              <p>
                Durability is the practical test of user control. Users should
                retain the same address, assets, and usable signing path if the
                provider suffers an outage, changes ownership, or shuts down.
              </p>
              <p>
                Some architectures provide meaningful escape hatches.{" "}
                <a
                  href="https://docs.privy.io/wallets/wallets/export"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  Privy documents private-key export
                </a>
                , as{" "}
                <a
                  href="https://docs.turnkey.com/api-reference/activities/export-private-key"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  does Turnkey
                </a>
                , while Privy also offers{" "}
                <a
                  href="https://docs.privy.io/wallets/advanced-topics/new-devices/cloud-recovery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  cloud recovery
                </a>{" "}
                for some on-device configurations. Those features can improve
                recovery and cross-application portability, but they reduce
                dependency only if users can exercise them without provider
                cooperation, preserve the same address, and restore a usable
                signing path before an outage or termination.
              </p>
              <p>
                Because a wallet can outlast the application that created it,
                choosing wallet infrastructure is not a one-time integration
                decision. A wallet may hold funds, credentials, permissions, and
                transaction history long after the user leaves the product. This
                persistence turns provider dependency into an ongoing
                operational risk.
              </p>
              <p>
                Replacing an analytics tool may disrupt reporting, but replacing
                a wallet provider can affect access to assets users already own.
                When account access, user growth, and transaction volume all
                depend on a third party, the enterprise gives up both margin and
                part of the customer relationship.
              </p>
              <p>
                Ownership changes are not hypothetical. Web3Auth&apos;s 2025{" "}
                <a
                  href="https://web3auth.io/docs/change-of-ownership"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  change-of-ownership notice
                </a>{" "}
                moved the service under Consensys, and Stripe now identifies{" "}
                <a
                  href="https://stripe.com/en-br/newsroom/news/aws-stripe-agentcore-privy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  Privy as a Stripe company
                </a>
                . An acquisition may strengthen a provider, but enterprises still
                need to know whether contracts, data handling, export rights,
                and the signing path survive a change in control.
              </p>
              <p>
                For enterprises, provider dependence creates two immediate
                operational risks: service continuity and switching costs.
              </p>
              <p>
                <strong className="text-slate-900">First</strong>, the provider
                becomes part of the application&apos;s critical path. A provider
                outage can prevent users from transacting even when the
                blockchain remains operational.
              </p>
              <p>
                <strong className="text-slate-900">Second</strong>, switching
                costs increase over time. The more users and assets tied to a
                proprietary signing system, the harder it becomes to change
                providers.
              </p>
              <p>
                Beyond continuity and portability, enterprises need to ask a
                third question: whether the provider&apos;s economics support
                growth or quietly tax it.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Are the provider&apos;s economics aligned with the business?
              </h2>
              <p>
                Economic alignment means the provider gets paid for the value it
                adds without turning wallet creation, user growth, or routine
                signing into recurring tolls. Fees tied to wallet creation,
                active-user tiers, or signatures can make adoption more expensive
                without creating corresponding value.
              </p>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 md:p-6">
                <p className="text-[10px] font-label font-bold uppercase tracking-[0.2em] text-[#239aaa] mb-3">
                  A failure mode teams miss
                </p>
                <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed">
                  Consider a hypothetical DeFi strategy curator platform called
                  Hypothiq. After receiving widespread earned media coverage,
                  Hypothiq experiences a sudden surge of new signups. However,
                  the team forgot to upgrade its embedded wallet provider account
                  to the next usage tier. New users now hit the provider&apos;s
                  account limit and cannot create wallets, preventing them from
                  using the product. Existing users are unaffected, so the team
                  may not realize for days or weeks that its fastest period of
                  growth is being constrained by a commercial limit imposed by a
                  third-party dependency.
                </p>
              </div>
              <p>
                Users may reasonably question whether &ldquo;self-custody&rdquo;
                means anything if access still depends on a single company&apos;s
                infrastructure.
              </p>
              <p>Convenience should not require that tradeoff.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What enterprises should require
              </h2>
              <p>
                Enterprises should convert these three principles into concrete,
                testable requirements before selecting a provider:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  Can users access the same address and assets without the
                  original application?
                </li>
                <li>
                  Does every signature depend on the provider&apos;s
                  infrastructure?
                </li>
                <li>
                  What happens during an outage or service termination?
                </li>
                <li>
                  Do changes in provider pricing affect users who already hold
                  assets or the business&apos;s ability to allow new signups?
                </li>
                <li>
                  Is the wallet compatible with other applications and
                  interfaces?
                </li>
                <li>
                  What SLA and remedy apply if the signing path fails?
                </li>
                <li>
                  Who controls recovery data, logs, subprocessors, incident
                  notice, and retention?
                </li>
                <li>
                  Can the provider demonstrate export, recovery, and migration in
                  a test environment rather than only through a support process?
                </li>
              </ul>
              <p>
                The answers determine whether the wallet is truly part of the
                user&apos;s digital identity or simply an account inside one
                company&apos;s system.
              </p>
              <p>
                Together, these requirements preserve user control without
                forcing the enterprise to rent access to its own users through
                account, user, or signing fees.
              </p>
              <p>
                Keys should remain under the user&apos;s control if a wallet is
                to be truly non-custodial. Authentication should rely on
                established web standards and device security rather than a
                proprietary signing environment. The wallet should be portable
                and retain the same address and assets across compatible
                applications. The service provider should help users interact
                with the wallet without becoming a permanent condition of
                access.
              </p>
              <p>
                This architecture preserves the UX benefits of an embedded wallet
                without sacrificing self-custody or durability. Users remain in
                control after the vendor relationship ends, and enterprises keep
                a direct relationship with them.
              </p>
              <p>
                Providers can still add value through onboarding, payments,
                automation, and other financial infrastructure without becoming
                permanent intermediaries between enterprises and their users.
                Enterprises should pay for the value a provider creates, not for
                control over the wallet or continued access to the customer.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How 1Shot answers the three tests
              </h2>
              <p>
                Who owns and controls the wallet after it is created? A durable
                wallet architecture separates a seamless product experience from
                permanent provider dependence.
              </p>
              <p>
                <Link
                  href={WALLET_PAGE}
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  1Shot separates the end-user wallet
                </Link>{" "}
                from the service provider. Users retain control of their keys,
                addresses, and assets through infrastructure based on existing
                web standards and device security. The wallet is not inherently
                tied to a proprietary, cloud-hosted signing platform.
              </p>
              <p>
                This architecture is built around the{" "}
                <a
                  href="https://github.com/w3c/webauthn/blob/main/explainers/prf-extension.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  WebAuthn PRF extension
                </a>
                , which allows a compatible authenticator to produce
                deterministic cryptographic output used to derive a blockchain
                signing key inside the user&apos;s browser. When passkey
                synchronization and PRF support are available, users can access
                the same account across compatible devices without relying on a
                centralized signing provider.
              </p>
              <p>
                Developers can integrate that browser-native capability through
                a customizable embedded-wallet interface without a business
                account, API key, MAU fee, signing fee, or user limit. See the{" "}
                <Link
                  href={WALLET_QUICKSTART}
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  1Shot Wallet quickstart
                </Link>{" "}
                to get started.
              </p>
              <p>
                Applications get a native embedded-wallet experience while users
                keep an account that remains theirs. The best embedded wallet
                should disappear into the product during normal use, but it
                should never disappear with the provider.
              </p>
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

            <section className="rounded-2xl border border-[#239aaa]/20 bg-[#eef8f9]/60 p-6 md:p-8 space-y-4">
              <h2 className="font-headline text-lg font-semibold text-slate-900">
                Build with durable user control
              </h2>
              <p className="text-slate-700">
                1Shot Wallet separates the user&apos;s keys from the service
                provider so embedded UX does not require provider-dependent
                access.
              </p>
              <Link
                href={WALLET_PAGE}
                className="inline-flex items-center gap-1 rounded-xl bg-[#239aaa] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d7f8d]"
              >
                Learn more about 1Shot Wallet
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
                    href={SELF_CUSTODIAL_WALLET_POST}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    What is a self-custodial wallet?
                  </Link>
                </li>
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
                    href={RIP_EMBEDDED_WALLETS_POST}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    RIP Embedded Wallets: Stop Paying Privy
                  </Link>
                </li>
                <li>
                  <Link
                    href={STABLECOIN_ONBOARDING_POST}
                    className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                  >
                    Why stablecoin onboarding loses most users before the first
                    transaction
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
