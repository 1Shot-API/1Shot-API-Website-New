import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArcOnrampFundingFlowDiagram } from "../../components/ArcOnrampFundingFlowDiagram";
import { BlogByline } from "../../components/BlogByline";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { PermissionlessWalletDiagram } from "../../components/PermissionlessWalletDiagram";
import { getPostBySlug } from "../../lib/blog";
import {
  ONE_SHOT_WALLET_ARC_ONRAMP_KIT_SLUG,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
} from "../../lib/blog/1shot-wallet-arc-onramp-kit-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ONE_SHOT_WALLET_ARC_ONRAMP_KIT_SLUG;
const PATH = `/blog/${SLUG}`;
const HERO_VIDEO = "/images/blog/onramp-short.mp4";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const WALLET_PAGE = "/solutions/1shot-wallet";
const WALLET_QUICKSTART = "/docs/quickstarts/1shot-wallet";
const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
const GAS_QUICKSTART = "/docs/quickstarts/gas-sponsorship-eip7710";
const USDC_BRIDGING = "/docs/embedded-wallet/usdc-bridging";
const USDC_ONRAMP = "/docs/embedded-wallet/usdc-onramp";
const WALLET_ARCHITECTURE_DOC = "/docs/embedded-wallet/architecture";
const STABLECOIN_ONBOARDING_POST = "/blog/stablecoin-onboarding-conversion";
const WHO_CONTROLS_POST = "/blog/who-actually-controls-an-embedded-wallet";
const EMBEDDED_WALLETS_POST = "/blog/what-are-embedded-wallets";
const SESSION_KEYS_POST = "/blog/embedded-wallets-session-keys";

const ONRAMPER_FAILURE_URL =
  "https://onramper.com/blog/sushi-and-onramper-empower-millions-to-buy-crypto-via-cards-bank-accounts-and-more";
const ARC_APP_KIT_URL = "https://docs.arc.io/app-kit/onramp";
const ARC_RAMP_URL = "https://docs.arc.io/integrate/on-off-ramps";
const CCTP_URL = "https://www.circle.com/cross-chain-transfer-protocol";
const COINOPERATED_URL = "https://coinoperated.finance";
const COINOPERATED_ANNOUNCEMENT_POST = "/blog/automated-crypto-savings";
const VS_COINBASE = "/blog/1shot-vs-coinbase-cdp";

const linkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: { absolute: SEO_TITLE },
      description: META_DESCRIPTION,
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
        title: SEO_HEADLINE,
        description: META_DESCRIPTION,
        url: absoluteUrl(PATH),
        type: "article",
        publishedTime: postMeta.date,
        modifiedTime: postMeta.modifiedDate ?? postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.category,
        tags: [...SEO_KEYWORDS],
        images: [
          {
            url: OG_IMAGE,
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
        images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

export default function OneShotWalletArcOnrampKitBlogPage() {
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
    articleSection: post.category,
    about: [
      { "@type": "Thing", name: "Arc Onramp Kit" },
      { "@type": "Thing", name: "Arc network" },
      { "@type": "Thing", name: "Embedded wallet" },
      { "@type": "Thing", name: "USDC" },
      { "@type": "Thing", name: "Circle CCTP" },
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

          <div className="mb-10 md:mb-12 w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <video
              src={HERO_VIDEO}
              className="w-full h-auto"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Demo of fiat-to-USDC onramp in the embedded 1Shot Wallet via Arc Onramp Kit"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The onramping endgame
              </h2>
              <p>
                Creating a wallet is not the finish line. A wallet only becomes
                useful when it&apos;s funded and a user can complete a
                transaction.
              </p>
              <p>
                <a
                  href={ONRAMPER_FAILURE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Onramper
                </a>{" "}
                reported that up to 50% of fiat-to-crypto sessions fail even
                after identity verification. Each additional technical
                integration that requires a user decision creates friction that
                may cause the user to abandon the flow. For a broader view of
                where onboarding breaks, see{" "}
                <Link href={STABLECOIN_ONBOARDING_POST} className={linkClass}>
                  stablecoin onboarding conversion
                </Link>
                .
              </p>
              <p>
                <Link href={WALLET_PAGE} className={linkClass}>
                  1Shot Wallet
                </Link>{" "}
                integrates{" "}
                <a
                  href={ARC_APP_KIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Arc Onramp Kit
                </a>{" "}
                with a Circle-powered fiat-to-USDC on-ramp and{" "}
                <a
                  href={CCTP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  CCTP
                </a>{" "}
                to combine self-custody, funded USDC, and gas-abstracted
                execution in a single package.
                Enterprise teams can move users from signup to a useful onchain
                transaction without managing another API key or business
                subscription.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Enterprise wallets require coordinated infrastructure
              </h2>
              <p>
                A production wallet journey spans several systems that are often
                purchased and operated separately:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>Fiat-to-USDC funding</li>
                <li>Wallet creation and signing</li>
                <li>Gas estimation and transaction execution</li>
                <li>
                  Identity verification required by the payment processor or
                  regulated product
                </li>
                <li>
                  Permissions for applications, services, and AI agents
                </li>
              </ul>
              <p>
                Every additional provider creates another integration to
                maintain, another commercial dependency to manage, and another
                handoff. The result may be a technically complete stack that
                still feels fragmented to the customer and is expensive to
                operate.
              </p>
              <p>
                1Shot brings these components into one embedded experience so
                product teams can focus on the customer journey instead of
                stitching together wallet infrastructure.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                User control without a closed-wallet dependency
              </h2>
              <p>
                1Shot Wallet is{" "}
                <Link href={WALLET_QUICKSTART} className={linkClass}>
                  passkey-backed
                </Link>
                , and signing happens client-side inside an isolated signing
                layer. The host application receives
                standard wallet interfaces rather than the user&apos;s key
                material, so enterprises can embed the experience without
                turning a wallet vendor into the permanent gatekeeper for user
                access.
              </p>
              <p>
                This non-custodial approach delivers an embedded, branded
                experience while users retain control of their accounts and
                onchain identity. For evaluation criteria, see{" "}
                <Link href={WHO_CONTROLS_POST} className={linkClass}>
                  who actually controls an embedded wallet
                </Link>{" "}
                and{" "}
                <Link href={EMBEDDED_WALLETS_POST} className={linkClass}>
                  what are embedded wallets
                </Link>
                .
              </p>
              <PermissionlessWalletDiagram />
              <p>
                1Shot&apos;s architecture gives enterprises the convenience of
                an{" "}
                <Link href={EMBEDDED_WALLETS_POST} className={linkClass}>
                  embedded wallet
                </Link>{" "}
                without making continued access to user assets dependent on a
                single infrastructure vendor.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Fiat-to-USDC funding stays inside the product
              </h2>
              <ArcOnrampFundingFlowDiagram />
              <p>
                Funding a wallet is the first (and arguably most difficult) step
                in successful user onboarding. Arc Onramp Kit gives 1Shot Wallet
                users a direct path from fiat into USDC without sending them to
                an exchange or asking them to manage a manual transfer. The
                funding flow stays inside the embedding application, where the
                user already understands the product and the reason for adding
                funds.
              </p>
              <p>
                Onramp Kit handles the fiat purchase and required identity
                verification. 1Shot connects the resulting USDC to the wallet
                experience. Existing 1Shot Wallet users can use the same
                account across supported applications instead of repeating
                identity verification for each one.
              </p>
              <p>
                See the{" "}
                <Link href={USDC_ONRAMP} className={linkClass}>
                  1Shot docs
                </Link>{" "}
                for integration details and supported networks.
              </p>
              <div className="rounded-xl border border-[#239aaa]/30 bg-[#eef8f9]/50 px-4 py-3 sm:px-5">
                <p className="font-headline text-sm font-semibold text-slate-900">
                  Integration at a glance
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  <li>
                    <span className="font-semibold text-slate-800">
                      Arc Onramp Kit / Circle AppKit:
                    </span>{" "}
                    fiat purchase UI, payment processor, and required identity
                    verification.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-800">
                      1Shot Wallet:
                    </span>{" "}
                    passkey-backed wallet, on-ramp session and destination
                    address, Host{" "}
                    <code className="rounded bg-white/80 px-1 py-0.5 text-[12px]">
                      onramp
                    </code>{" "}
                    RPC, USDC delivery to the user&apos;s wallet; optional{" "}
                    <Link href={USDC_BRIDGING} className={linkClass}>
                      CCTP bridging
                    </Link>{" "}
                    when cross-chain USDC is needed.
                  </li>
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Gas and chain complexity stay behind the interface
              </h2>
              <p>
                Funding a wallet is only useful if the customer can easily use
                it for its intended purpose. 1Shot&apos;s built-in{" "}
                <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                  gas-abstraction layer
                </Link>{" "}
                lets users pay transaction fees in supported stablecoins
                without having to acquire a native gas token. The application
                can present the transaction and its cost in terms the user
                already understands.
              </p>
              <p>
                When a crosschain transfer is required, the infrastructure can
                manage that complexity behind the interface rather than turning
                it into a separate customer workflow. 1Shot lets products prompt
                the user to bridge funds when necessary via the CCTP bridge
                without the user having to understand confusing
                details about source and destination networks or speed settings.{" "}
                <Link href={USDC_BRIDGING} className={linkClass}>
                  USDC bridging in the embedded wallet
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Built for applications and AI agents
              </h2>
              <p>
                1Shot also supports session keys through permission delegations.
                A user can authorize an application, service, or AI agent to act
                within defined boundaries. These boundaries can cover approved
                assets, counterparties, transaction amounts, frequency, and
                duration. This non-custodial approach allows the user to retain
                custody of the account.
              </p>
              <p>
                For enterprises, these delegations enable automated payments and
                onchain operations within explicit limits. See{" "}
                <Link href={SESSION_KEYS_POST} className={linkClass}>
                  session keys for embedded wallets
                </Link>{" "}
                and the{" "}
                <Link href={GAS_QUICKSTART} className={linkClass}>
                  gas sponsorship quickstart
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Economics that do not tax adoption
              </h2>
              <p>
                1Shot does not charge monthly active user or per-signature fees
                at the wallet layer. Teams can create and serve wallets without
                paying simply because more customers sign up or hold funds.
                Fees are tied to successful transaction execution rather than
                wallet creation.
              </p>
              <p>
                This pricing model is especially important for enterprise
                products, where user growth may precede transaction volume. With
                1Shot, teams can expand their user base without adding a new
                wallet-platform fee for every account.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What enterprise teams can ship
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>
                  A branded, embedded wallet that remains under the
                  user&apos;s control
                </li>
                <li>Fiat-to-USDC funding inside the product journey</li>
                <li>
                  Transactions without a separate native-gas-token experience
                </li>
                <li>
                  Scoped permissions for recurring workflows, applications, and
                  AI agents
                </li>
                <li>
                  A wallet architecture without per-user or per-signature
                  pricing at the wallet layer
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Coin Operated shows the stack in action
              </h2>
              <p>
                <a
                  href={COINOPERATED_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  CoinOperated
                </a>{" "}
                is a consumer app that automates recurring Bitcoin and Ethereum
                purchases. A user chooses how much to buy, selects Bitcoin,
                Ethereum, or both, and sets a schedule. The plan is funded with
                USDC, purchases are delivered to the user&apos;s personal
                wallet, and the user can change or pause the schedule at any
                time.
              </p>
              <p>
                That simple experience depends on several pieces working
                together. Arc Onramp Kit gives the user a path from fiat to
                USDC on Arc. 1Shot provides the passkey-backed wallet,
                programmable permissions, gas abstraction, and execution that
                carry out the plan behind the interface.
              </p>
              <p>
                CoinOperated shows what the 1Shot stack is designed to enable.
                Product teams can build around the financial action their
                customers want to complete, while the wallet, funding,
                permissions, and transaction mechanics stay out of the way. Read
                the{" "}
                <Link href={COINOPERATED_ANNOUNCEMENT_POST} className={linkClass}>
                  CoinOperated launch announcement
                </Link>{" "}
                or explore the app at{" "}
                <a
                  href={COINOPERATED_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  coinoperated.finance
                </a>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Start with the first successful transaction
              </h2>
              <p>
                The best wallet experience makes the underlying infrastructure
                disappear. Customers sign up, add funds, and complete an action
                without needing to understand the systems underneath.
              </p>
              <p>
                Together,{" "}
                <Link href={WALLET_PAGE} className={linkClass}>
                  1Shot Wallet
                </Link>
                , Arc Onramp Kit, and Circle&apos;s USDC infrastructure support
                a more complete embedded-wallet experience. 1Shot connects
                funding, permissions, and execution around the action the
                customer wants to complete.
              </p>
              <p>
                Explore{" "}
                <Link href={WALLET_PAGE} className={linkClass}>
                  1Shot Wallet
                </Link>{" "}
                and its{" "}
                <Link href={WALLET_QUICKSTART} className={linkClass}>
                  implementation quickstart
                </Link>
                , or{" "}
                <a href="mailto:info@1shotapi.com" className={linkClass}>
                  talk to the 1Shot team
                </a>{" "}
                about an enterprise integration.
              </p>
            </section>

            <section className="space-y-3 pt-2 border-t border-slate-100">
              <h2 className="font-headline text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Sources and further reading
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a
                    href={ONRAMPER_FAILURE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Onramper report on fiat-to-crypto swap failures
                  </a>
                </li>
                <li>
                  <a
                    href={ARC_APP_KIT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Arc App Kits documentation
                  </a>
                </li>
                <li>
                  <a
                    href={ARC_RAMP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Arc ramp integration guide
                  </a>
                </li>
                <li>
                  <Link href={WALLET_PAGE} className={linkClass}>
                    1Shot Wallet product overview
                  </Link>
                </li>
                <li>
                  <Link href={WALLET_QUICKSTART} className={linkClass}>
                    1Shot Wallet implementation quickstart
                  </Link>
                </li>
                <li>
                  <Link href={USDC_ONRAMP} className={linkClass}>
                    Embedded Wallet: Built-in USDC Onramp
                  </Link>
                </li>
                <li>
                  <Link href={WALLET_ARCHITECTURE_DOC} className={linkClass}>
                    Embedded Wallet: Architecture
                  </Link>
                </li>
                <li>
                  <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                    1Shot gas abstraction and delegated execution
                  </Link>
                </li>
                <li>
                  <Link href={VS_COINBASE} className={linkClass}>
                    1Shot vs Coinbase CDP Embedded Wallets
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
