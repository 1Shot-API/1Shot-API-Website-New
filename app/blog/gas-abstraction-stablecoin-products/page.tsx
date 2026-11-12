import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BlogByline } from "../../components/BlogByline";
import { Footer } from "../../components/Footer";
import { GasAbstractionLifecycleDiagram } from "../../components/GasAbstractionLifecycleDiagram";
import { GasAbstractionUserFlowDiagram } from "../../components/GasAbstractionUserFlowDiagram";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { getPostBySlug } from "../../lib/blog";
import {
  BLOG_FAQ,
  GAS_ABSTRACTION_STABLECOIN_PRODUCTS_SLUG,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
} from "../../lib/blog/gas-abstraction-stablecoin-products-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = GAS_ABSTRACTION_STABLECOIN_PRODUCTS_SLUG;
const PATH = `/blog/${SLUG}`;
const WALLET_PAGE = "/solutions/1shot-wallet";
const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
const GAS_QUICKSTART = "/docs/quickstarts/gas-sponsorship-eip7710";
const STABLECOIN_ONBOARDING_POST = "/blog/stablecoin-onboarding-conversion";
const OKX_CASE_STUDY = "/blog/okx-wallet-gas-station";
const SESSION_KEYS_POST = "/blog/embedded-wallets-session-keys";
const VS_COINBASE = "/blog/1shot-vs-coinbase-cdp";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const EIP_4337 = "https://eips.ethereum.org/EIPS/eip-4337";
const EIP_7702 = "https://eips.ethereum.org/EIPS/eip-7702";
const ERC_7710 = "https://eips.ethereum.org/EIPS/eip-7710";
const ERC_7715 = "https://eips.ethereum.org/EIPS/eip-7715";

const linkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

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
        modifiedTime: postMeta.date,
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

export default function GasAbstractionStablecoinProductsBlogPage() {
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
    articleSection: post.seoCategory ?? SEO_CATEGORY,
    about: [
      { "@type": "Thing", name: "Gas abstraction" },
      { "@type": "Thing", name: "Stablecoin payments" },
      { "@type": "Thing", name: "EIP-7702" },
      { "@type": "Thing", name: "EIP-4337" },
      { "@type": "Thing", name: "Account abstraction" },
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

          <div className="mb-10 md:mb-12 w-full min-w-0 max-w-full">
            <img
              src={OG_IMAGE}
              alt={OG_IMAGE_ALT}
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The onboarding showstopper
              </h2>
              <p>
                A user can hold the exact asset your product needs and still be
                unable to use it.
              </p>
              <p>
                A customer might have $100 USDC in their wallet but no ETH. They
                want to send $20 USDC, make a payment, or deposit funds into an
                application. Yet the transaction can fail because they don&apos;t
                have the network&apos;s native token to pay for gas.
              </p>
              <p>
                For a mainstream financial product, that requirement creates a
                broken workflow, not a minor inconvenience.
              </p>
              <p>
                Gas abstraction solves this problem by separating the asset a
                user wants to transact with from the asset used to pay for
                blockchain execution.
              </p>
              <p>
                Before looking at how it works, it helps to understand what gas
                actually is.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What is gas?
              </h2>
              <p>
                Blockchains charge for the computational work required to process
                transactions. On Ethereum and other EVM-compatible networks, this
                computational work is measured in units called gas.
              </p>
              <p>
                A transaction consumes a certain amount of gas depending on the
                operations it performs. The user then pays a fee based on the
                amount of gas consumed and the network&apos;s current gas price.
              </p>
              <p>
                On Ethereum, that fee is paid in ETH. Other networks use their
                own native tokens.
              </p>
              <p>
                This creates an awkward separation between the asset a user wants
                to transact with and the asset required to execute the
                transaction.
              </p>
              <p>
                A user might think: &ldquo;I have $100 USDC. Why can&apos;t I
                send $20?&rdquo;
              </p>
              <p>
                The blockchain effectively answers: &ldquo;You don&apos;t have
                any ETH to pay for the transaction.&rdquo;
              </p>
              <p>
                For a crypto-native user, this is an expected part of using a
                blockchain. For someone using a wallet, exchange, or fintech
                application, it can feel like a product failure.
              </p>
              <p>
                The user doesn&apos;t care which token the blockchain uses to pay
                for computation. They care about completing the action they
                initiated.
              </p>
              <p>That&apos;s where gas abstraction comes in.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What is gas abstraction?
              </h2>
              <GasAbstractionLifecycleDiagram />
              <p>
                From the user&apos;s perspective, those four stages often
                collapse into three taps — send, confirm, done.
              </p>
              <p>
                Gas abstraction allows an application to hide or change the
                traditional gas-payment requirement from the user.
              </p>
              <p>
                Instead of requiring a user to hold the network&apos;s native
                token, an application can:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>sponsor the transaction and pay the gas itself;</li>
                <li>
                  recover the gas cost from the user in a stablecoin such as
                  USDC;
                </li>
                <li>
                  allow the user to pay an execution fee in the asset they are
                  already using; or
                </li>
                <li>
                  incorporate the cost of blockchain execution into the
                  application&apos;s existing pricing.
                </li>
              </ul>
              <p>
                The blockchain still consumes gas. Someone still has to pay for
                that computation.
              </p>
              <p>
                In a stablecoin fee flow, a relayer infrastructure provider
                fronts the native gas, relays the transaction to the blockchain,
                and recovers the cost from the user in USDC or another agreed
                token.
              </p>
              <p>
                &ldquo;Gasless&rdquo; therefore doesn&apos;t mean that gas
                doesn&apos;t exist. It means the user doesn&apos;t have to manage
                the native gas token directly.
              </p>
              <p>
                For stablecoin products, this distinction is particularly
                important. If USDC is the primary asset in your application,
                requiring users to acquire ETH, MATIC, BNB, or another native
                token just to move USDC introduces unnecessary friction.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Gas abstraction is part of account abstraction
              </h2>
              <p>
                Gas abstraction is not an isolated blockchain feature. It is one
                of the capabilities enabled by the broader concept of account
                abstraction.
              </p>
              <p>
                Traditional Ethereum accounts, known as externally owned
                accounts (EOAs), have a relatively rigid transaction model. The
                account signs a transaction, the transaction specifies a gas
                payment, and the network processes it.
              </p>
              <p>Account abstraction makes accounts more programmable.</p>
              <p>
                Depending on the implementation, account abstraction can enable:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>
                  <strong>Gas abstraction:</strong> users don&apos;t need to hold
                  the native gas token.
                </li>
                <li>
                  <strong>Gas sponsorship:</strong> an application or third party
                  pays transaction costs.
                </li>
                <li>
                  <strong>Token-based gas payments:</strong> users pay execution
                  costs in assets such as USDC.
                </li>
                <li>
                  <strong>Transaction batching:</strong> multiple operations can
                  be combined into a single user interaction.
                </li>
                <li>
                  <strong>Programmable permissions:</strong> applications can be
                  granted limited authority to act on behalf of an account.
                </li>
                <li>
                  <strong>Custom authentication:</strong> applications can use
                  authentication mechanisms beyond traditional private-key
                  signatures.
                </li>
              </ul>
              <p>
                For a product team, the important point is that gas abstraction
                is a user-facing capability made possible by changes to the
                underlying account and transaction architecture.
              </p>
              <p>
                That architectural distinction matters when evaluating vendors.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                EIP-4337 vs. EIP-7702
              </h2>
              <p>
                The Ethereum ecosystem has taken several approaches to account
                abstraction. Two of the most important are{" "}
                <a
                  href={EIP_4337}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  EIP-4337
                </a>{" "}
                and{" "}
                <a
                  href={EIP_7702}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  EIP-7702
                </a>
                .
              </p>
              <p>
                EIP-4337 introduced a new transaction flow built around concepts
                such as UserOperations, bundlers, an EntryPoint contract, and
                paymasters. It enabled sophisticated account abstraction without
                requiring a change to Ethereum&apos;s core transaction protocol.
              </p>
              <p>
                EIP-4337 has seen significant adoption and remains an important
                account-abstraction standard.
              </p>
              <p>
                EIP-7702 takes a different approach. It allows an existing EOA
                to authorize code to operate on its behalf, giving the account
                smart-account capabilities while retaining its existing address and
                assets.
              </p>
              <p>
                For product teams, the question isn&apos;t which standard
                &ldquo;won.&rdquo; The more useful question is: which
                account-abstraction architecture gives our product the
                capabilities we need with an acceptable level of complexity, cost,
                and infrastructure dependency?
              </p>
              <p>
                For applications that primarily need capabilities such as gas
                sponsorship or stablecoin-denominated transaction fees,{" "}
                <strong>
                  an EIP-7702-based architecture can work with EIP-4337 or it can
                  provide an alternative to building around the full EIP-4337
                  paymaster and bundler stack.
                </strong>
              </p>
              <p>
                Coupling EIP-7702 with newer standards like{" "}
                <a
                  href={ERC_7710}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  ERC-7710
                </a>{" "}
                also makes more sophisticated delegation and permissioning models
                possible. This can be particularly useful for wallets, automated
                applications, and agentic products that need to authorize
                transactions without giving an application unrestricted control of
                an account. See{" "}
                <Link href={SESSION_KEYS_POST} className={linkClass}>
                  session keys for embedded wallets
                </Link>{" "}
                for how ERC-7710 and{" "}
                <a
                  href={ERC_7715}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  ERC-7715
                </a>{" "}
                fit into that picture.
              </p>
              <p>
                The implementation details matter because they affect what your
                engineering and operations teams ultimately have to maintain.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The hidden complexity behind gas abstraction
              </h2>
              <GasAbstractionUserFlowDiagram />
              <p>
                That surface flow hides a much heavier backend. Behind those
                three taps, the application may need to deal with:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>native-token balances;</li>
                <li>gas-price volatility;</li>
                <li>RPC infrastructure;</li>
                <li>transaction submission;</li>
                <li>nonce management;</li>
                <li>failed transactions;</li>
                <li>chain-specific behavior;</li>
                <li>paymaster deposits;</li>
                <li>relayer balances;</li>
                <li>API credentials;</li>
                <li>provider account limits; and</li>
                <li>transaction monitoring and reconciliation.</li>
              </ul>
              <p>
                This leads to an important question when evaluating a gas
                abstraction provider:
              </p>
              <p className="text-slate-800 font-medium">
                Does the provider eliminate complexity, or merely move it from
                the user to your engineering and operations teams?
              </p>
              <p>
                A solution that makes the user&apos;s experience easier but
                requires your company to maintain native-token balances across
                ten chains may not actually simplify your product.
              </p>
              <p>
                Likewise, a provider that requires a prefunded paymaster, API
                account, or proprietary wallet architecture may introduce
                operational dependencies that aren&apos;t obvious from the user
                interface.
              </p>
            </section>

            <section className="space-y-6">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What to look for in a gas abstraction provider
              </h2>
              <p>
                The right gas abstraction infrastructure depends on your product,
                but there are several questions every team should ask before
                selecting a vendor.
              </p>

              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    1. Which account standards does it support?
                  </h3>
                  <p>
                    Ask whether the provider supports the account architecture
                    you already use, rather than assuming you will be able to
                    adopt it later.
                  </p>
                  <p>
                    Important standards to consider include EIP-4337, EIP-7702,
                    ERC-7710, ERC-7715, traditional EOAs, and smart contract
                    accounts.
                  </p>
                  <p>
                    More importantly, ask whether adopting the provider requires
                    you to change your wallet architecture.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    2. Who actually pays the gas?
                  </h3>
                  <p>&ldquo;Gasless&rdquo; is not an economic model.</p>
                  <p>
                    Determine whether your application sponsors the gas; the user
                    pays in USDC or another token; the provider advances the gas
                    and charges a fee; the gas cost is incorporated into your
                    existing transaction fee; or some combination of these
                    models is used.
                  </p>
                  <p>
                    This has a direct impact on your unit economics.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    3. Does the infrastructure require prefunding?
                  </h3>
                  <p>
                    Some architectures require an application to maintain a
                    balance of native tokens or stablecoins before transactions
                    can be processed.
                  </p>
                  <p>
                    That creates an operational requirement: you need to make
                    sure the gas infrastructure itself never runs out of gas.
                  </p>
                  <p>
                    For products operating across multiple chains, this can
                    become a treasury and operations problem.
                  </p>
                  <p>
                    Ask: do we need to pre-fund a paymaster or relayer? And: who
                    is responsible for keeping that balance funded?
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    4. Does the provider require an account or API key?
                  </h3>
                  <p>
                    Managed infrastructure often requires an application account
                    and API credentials.
                  </p>
                  <p>
                    That&apos;s not necessarily a problem, but it creates another
                    dependency to evaluate.
                  </p>
                  <p>
                    Consider what happens if the account is suspended, whether
                    there are transaction limits or rate limits, whether approval
                    is required before going into production, what happens if the
                    provider&apos;s API is unavailable, and whether the
                    infrastructure can be accessed without a proprietary SDK.
                  </p>
                  <p>
                    A permissionless architecture can eliminate some of these
                    operational dependencies.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    5. Can users pay fees in stablecoins?
                  </h3>
                  <p>
                    If your application is stablecoin-first, this should be an
                    explicit requirement rather than an afterthought.
                  </p>
                  <p>
                    A user who holds USDC should ideally be able to use USDC
                    without first acquiring a separate native gas token.
                  </p>
                  <p>
                    Ask which tokens can be used for gas payments and whether
                    the provider supports the specific assets and networks your
                    product needs.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    6. What does the provider charge?
                  </h3>
                  <p>Don&apos;t only compare the headline gas fee.</p>
                  <p>
                    Look for per-transaction fees, gas premiums, per-user fees,
                    per-signature fees, API fees, minimum monthly commitments,
                    paymaster fees, infrastructure fees, and required account or
                    platform tiers.
                  </p>
                  <p>
                    A provider that appears inexpensive at low volume can have a
                    very different cost profile at millions of transactions.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    7. What happens when the provider is unavailable?
                  </h3>
                  <p>
                    Gas abstraction infrastructure sits directly in the transaction
                    path.
                  </p>
                  <p>
                    That makes availability an architectural consideration, not
                    simply a vendor-management issue.
                  </p>
                  <p>
                    Ask whether your application can fall back to another
                    relayer, submit transactions directly, detect provider
                    failures, independently monitor transactions, and recover from
                    partially completed operations.
                  </p>
                  <p>
                    The more critical the transaction is to your product, the
                    more important this becomes.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline text-lg font-semibold text-slate-900">
                    8. Does it work with self-custodial accounts?
                  </h3>
                  <p>
                    For wallets and fintech applications, custody architecture
                    matters.
                  </p>
                  <p>
                    A gas abstraction solution should not require you to give a
                    third party control over user assets simply to abstract gas
                    payments.
                  </p>
                  <p>
                    If your product is self-custodial, confirm that the gas
                    infrastructure preserves that property.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What good gas abstraction looks like
              </h2>
              <p>
                From the user&apos;s perspective, a good implementation should be
                almost invisible.
              </p>
              <p>The user should be able to:</p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>hold the asset they want to use;</li>
                <li>initiate the desired action;</li>
                <li>see the cost clearly;</li>
                <li>approve the transaction; and</li>
                <li>
                  have the transaction execute without separately acquiring a
                  native gas token.
                </li>
              </ul>
              <p>
                The underlying infrastructure can be sophisticated. The user
                experience shouldn&apos;t be.
              </p>
              <p>
                For product teams, the bar is the eight questions above: support
                the assets users already hold, disclose execution costs, preserve
                self-custody, and avoid shifting blockchain complexity into your
                treasury and operations stack.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Gas abstraction should be infrastructure, not a user feature
              </h2>
              <p>
                The goal of gas abstraction isn&apos;t to make users understand
                account abstraction, relayers, paymasters, bundlers, or
                transaction fee markets. In fact, ideally you wouldn&apos;t want
                your customers to even know these things exist.
              </p>
              <p>
                Users don&apos;t need to know which RPC endpoint submitted their
                transaction or which token the blockchain used to compensate
                validators. They need to know what they&apos;re doing, what it
                costs, and that it worked.
              </p>
              <p>
                For product teams, the challenge is choosing infrastructure that
                delivers that experience without simply transferring blockchain
                complexity into their own engineering and operations teams.
              </p>
              <p>
                For stablecoin products in particular, this matters because a
                wallet containing USDC isn&apos;t necessarily a usable wallet if
                the user can&apos;t pay the gas required to move it. See{" "}
                <Link href={STABLECOIN_ONBOARDING_POST} className={linkClass}>
                  stablecoin onboarding conversion
                </Link>{" "}
                for how gas fits into the broader funding-to-transaction funnel.
              </p>
              <p>Gas abstraction closes that gap.</p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The 1Shot approach
              </h2>
              <p>
                Evaluating providers against the checklist above, teams typically
                choose between embedding gas abstraction in the wallet layer or
                adding relay infrastructure to an existing stack.
              </p>
              <p>
                1Shot provides two approaches for teams that want to remove
                native-token gas requirements from their products.
              </p>
              <p>
                <Link href={WALLET_PAGE} className={linkClass}>
                  1Shot Wallet
                </Link>{" "}
                is an embedded, non-custodial wallet with gas abstraction built
                into the wallet experience.
              </p>
              <p>
                <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                  1Shot Gas Relayer
                </Link>{" "}
                is standalone relaying infrastructure designed around EIP-7702 and
                ERC-7710, allowing teams to add gas abstraction without adopting
                a full EIP-4337 paymaster infrastructure.
              </p>
              <p>
                The relayer is permissionless and supports sponsored transactions
                and stablecoin-denominated fees without requiring an API key,
                business account, or prefunded relayer balance. See the{" "}
                <Link href={GAS_QUICKSTART} className={linkClass}>
                  gas abstraction quickstart (EIP-7710)
                </Link>{" "}
                to integrate it directly.
              </p>
              <p>
                For supported flows, 1Shot reports gas savings of up to 50%
                compared with EIP-4337-based implementations. Actual costs depend
                on the transaction, account architecture, and network conditions,
                so teams should benchmark their own workloads before making an
                architectural decision.
              </p>
              <p>
                Production-scale gas abstraction in the wild:{" "}
                <Link href={OKX_CASE_STUDY} className={linkClass}>
                  OKX Wallet Gas Station case study
                </Link>
                .
              </p>
              <p className="text-slate-800 font-medium">
                The best gas abstraction solution is ultimately the one that
                makes blockchain infrastructure disappear for the user without
                making it more complicated for the product team.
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
                Add gas abstraction to your product
              </h2>
              <p className="text-slate-700">
                1Shot Wallet embeds self-custodial accounts with gas abstraction
                built in. The Gas Relayer adds permissionless EIP-7702 / ERC-7710
                relay infrastructure to your existing wallet stack.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={WALLET_PAGE}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#239aaa] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d7f8d]"
                >
                  Explore 1Shot Wallet
                  <span aria-hidden> →</span>
                </Link>
                <Link
                  href={GAS_RELAYER_PAGE}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#239aaa]/30 bg-white px-5 py-3 text-sm font-semibold text-[#239aaa] shadow-sm transition-colors hover:bg-[#eef8f9]"
                >
                  Explore Gas Relayer
                  <span aria-hidden> →</span>
                </Link>
              </div>
            </section>

            <section className="space-y-3 pt-2 border-t border-slate-100">
              <h2 className="font-headline text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Related reading
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href={STABLECOIN_ONBOARDING_POST} className={linkClass}>
                    Why stablecoin onboarding loses most users before the first
                    transaction
                  </Link>
                </li>
                <li>
                  <Link href={OKX_CASE_STUDY} className={linkClass}>
                    OKX Wallet Gas Station case study
                  </Link>
                </li>
                <li>
                  <Link href={SESSION_KEYS_POST} className={linkClass}>
                    Session keys for embedded wallets
                  </Link>
                </li>
                <li>
                  <Link href={VS_COINBASE} className={linkClass}>
                    1Shot vs Coinbase CDP Embedded Wallets
                  </Link>
                </li>
                <li>
                  <Link href={GAS_QUICKSTART} className={linkClass}>
                    Gas abstraction quickstart (EIP-7710)
                  </Link>
                </li>
                <li>
                  <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                    Gas abstraction relayer
                  </Link>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
