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
import {
  AUTOMATED_CRYPTO_SAVINGS_SLUG,
  BLOG_FAQ,
  BLOG_FAQ_DELEGATION_QUESTION,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  POST_LEDE,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  YOUTUBE_ACH_RECURRING_SHORT_EMBED,
  YOUTUBE_ACH_RECURRING_SHORT_URL,
} from "../../lib/blog/automated-crypto-savings-markdown";
import { getPostBySlug } from "../../lib/blog";
import { pageMetaDescription } from "../../lib/meta-description";

const SLUG = AUTOMATED_CRYPTO_SAVINGS_SLUG;
const PATH = `/blog/${SLUG}`;
const HERO_VIDEO = "/images/blog/CoinOperated-Hero.mp4";
const PLAN_CREATION_IMAGE = "/images/blog/CoinOperated-plan-creation.png";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const COINOPERATED_URL = "https://coinoperated.finance";
const COINOPERATED_HOW_IT_WORKS = `${COINOPERATED_URL}/how-it-works`;
const COINOPERATED_FAQ = `${COINOPERATED_URL}/faq`;
const COINOPERATED_FAQ_RECURRING_ACH = `${COINOPERATED_FAQ}#recurring-ach-deposits`;

const WALLET_PAGE = "/solutions/1shot-wallet";
const WALLET_QUICKSTART = "/docs/quickstarts/1shot-wallet";
const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
const USDC_ONRAMP = "/docs/embedded-wallet/usdc-onramp";
const ARC_ONRAMP_POST = "/blog/1shot-wallet-arc-onramp-kit";
const SELF_CUSTODIAL_POST = "/blog/what-is-a-self-custodial-wallet";
const SESSION_KEYS_POST = "/blog/embedded-wallets-session-keys";

const METAMASK_DELEGATION_URL =
  "https://docs.metamask.io/smart-accounts-kit/concepts/delegation/overview/";
const LIFI_URL = "https://li.fi";
const PAXG_URL = "https://www.paxg.com/";

const linkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

function FaqAnswerBody({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  if (question === BLOG_FAQ_DELEGATION_QUESTION) {
    return (
      <>
        You sign onchain permissions once when you create a plan. CoinOperated
        can then relay purchases within those signed limits while you are
        offline. For a consumer walkthrough, see{" "}
        <a href={COINOPERATED_HOW_IT_WORKS} className={linkClass}>
          how recurring BTC and ETH buys work
        </a>{" "}
        on CoinOperated. For delegation and session-key patterns, read{" "}
        <Link href={SESSION_KEYS_POST} className={linkClass}>
          session keys and delegations for embedded wallets
        </Link>
        .
      </>
    );
  }
  return answer;
}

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

export default function AutomatedCryptoSavingsBlogPage() {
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
      ? { "@type": "Organization", name: post.author.name, url: post.author.url }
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
      { "@type": "Thing", name: "CoinOperated" },
      { "@type": "Thing", name: "1Shot Wallet" },
      { "@type": "Thing", name: "USDC" },
      { "@type": "Thing", name: "Arc network" },
      { "@type": "Thing", name: "Bitcoin" },
      { "@type": "Thing", name: "Ethereum" },
      { "@type": "Thing", name: "LI.FI" },
      { "@type": "Thing", name: "EIP-7710 delegations" },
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
              {POST_LEDE}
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

          <div className="mb-10 md:mb-12 w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <video
              src={HERO_VIDEO}
              poster={OG_IMAGE}
              className="w-full h-auto"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="CoinOperated automated recurring Bitcoin and Ethereum purchases powered by 1Shot Wallet"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                CoinOperated is live
              </h2>
              <p>
                <Link href={WALLET_PAGE} className={linkClass}>
                  1Shot Wallet
                </Link>{" "}
                now powers self-custody in{" "}
                <a href={COINOPERATED_URL} className={linkClass}>
                  CoinOperated
                </a>
                . CoinOperated is a fully self-custodial crypto savings platform
                that is <strong>live today</strong> — not a closed beta. Users
                can set up recurring automated buys of Bitcoin and Ethereum on
                schedules from hourly to monthly. Purchased assets are delivered
                to the user&apos;s own wallet addresses. Plans are funded with{" "}
                <strong>USDC on Arc Mainnet</strong>.
              </p>
              <p>
                If you want to build a long-term position without logging into
                an exchange for every trade,{" "}
                <a href={COINOPERATED_URL} className={linkClass}>
                  start a plan on CoinOperated
                </a>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What is CoinOperated?
              </h2>
              <p>
                CoinOperated is a <strong>crypto savings app</strong> for{" "}
                <strong>automated crypto investing</strong>. The core idea is
                simple, similar to an automated savings or investing plan:
                choose an amount, choose an asset, choose a schedule, and let the
                plan run. You can <strong>pause or resume</strong> anytime.
                CoinOperated can notify you by email or Telegram when purchases
                complete or need attention.
              </p>
              <p>
                This is <strong>recurring crypto purchases</strong> and{" "}
                <strong>crypto DCA</strong> (dollar-cost averaging) without
                keeping balances on a custodial exchange. With a traditional
                exchange workflow, you deposit, trade, and assets often stay on
                the platform until you withdraw. CoinOperated is built for{" "}
                <strong>accumulation</strong>: fund your wallet, set a{" "}
                <strong>Bitcoin savings plan</strong> or{" "}
                <strong>Ethereum savings plan</strong>, and receive{" "}
                <strong>native Bitcoin on the Bitcoin network</strong> and{" "}
                <strong>native ETH on the Ethereum network</strong> in wallets
                you control.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Fund your crypto savings plan with USDC
              </h2>
              <p>Users onboard funds in two main ways:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Debit or credit card</strong> and{" "}
                  <strong>ACH bank transfer</strong> through{" "}
                  <strong>Circle Onramp</strong>, built into the 1Shot Wallet
                  experience inside CoinOperated
                </li>
                <li>
                  <strong>Self-deposit</strong>: send USDC you already hold to
                  your CoinOperated address on Arc
                </li>
              </ul>
              <p>
                Fiat onramp deposits arrive{" "}
                <strong>1-to-1 as USDC on Arc Mainnet</strong>. There is no
                CoinOperated charge on top of the Circle onramp for USDC
                delivery to your wallet. Onramp availability is subject to
                Circle eligibility (region, product rules, and identity
                verification when you use fiat rails).
              </p>
              <p>
                Using <strong>USDC as the funding currency</strong> keeps the
                plan simple: one stable balance on Arc powers scheduled swaps.
                You do not need to hold separate gas tokens for every network —
                execution fees for automated purchases are paid from your USDC
                budget via the 1Shot relayer (see below). If you already have
                USDC, you can fund a plan{" "}
                <strong>without going through fiat onramp KYC</strong>.
              </p>

              <h3 className="font-headline text-lg font-semibold text-slate-900 pt-2">
                Video: recurring 0-fee bank deposits
              </h3>
              <div className="my-6 mx-auto w-full max-w-[280px] min-w-0">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900/5 shadow-sm">
                  <iframe
                    title="CoinOperated recurring ACH deposits into USDC on Arc (YouTube Short)"
                    className="absolute inset-0 h-full w-full"
                    src={YOUTUBE_ACH_RECURRING_SHORT_EMBED}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <p className="mt-3 text-center text-sm text-slate-500">
                  <a
                    href={YOUTUBE_ACH_RECURRING_SHORT_URL}
                    className={linkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open on YouTube
                  </a>
                </p>
              </div>
              <p>
                You can automate USD bank transfers into USDC over time. Circle
                Onramp supports free ACH deposits: when you choose bank
                transfer in Circle Onramp, you receive a virtual bank account.
                After microdeposit verification, you can set up recurring
                payments from your personal bank; funds arrive in your wallet as
                USDC on Arc. Step-by-step instructions are in the{" "}
                <a href={COINOPERATED_FAQ_RECURRING_ACH} className={linkClass}>
                  CoinOperated FAQ on recurring ACH deposits
                </a>
                . For a visual walkthrough, see the{" "}
                <a
                  href={YOUTUBE_ACH_RECURRING_SHORT_URL}
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube Short
                </a>{" "}
                above.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Automatically buy Bitcoin and Ethereum
              </h2>
              <div className="my-6 w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <img
                  src={PLAN_CREATION_IMAGE}
                  alt="CoinOperated recurring buy plan setup: amount, Bitcoin or Ethereum, and schedule"
                  className="w-full h-auto"
                />
              </div>
              <p>When you create a purchase plan, you define:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Asset</strong> — Bitcoin, Ethereum, or both (see
                  below)
                </li>
                <li>
                  <strong>Amount</strong> — USDC per period (your period budget
                  includes relayer and routing fees taken from that amount)
                </li>
                <li>
                  <strong>Frequency</strong> — hourly, twice daily, daily,
                  weekly, every two weeks, or monthly
                </li>
                <li>
                  <strong>Receiver</strong> — CoinOperated wallet addresses by
                  default, or an external address you control (cold storage,
                  multisig, etc.)
                </li>
              </ul>
              <p>
                If you choose <strong>both</strong> Bitcoin and Ethereum,
                CoinOperated sets up <strong>two separate plans</strong>, each
                with half of your selected USDC amount per period — not a single
                combined on-chain basket.
              </p>
              <p>
                When a purchase runs, CoinOperated uses your signed onchain
                permissions to swap <strong>USDC → destination asset</strong>{" "}
                through{" "}
                <a
                  href={LIFI_URL}
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LI.FI
                </a>
                . <strong>Ethereum</strong> purchases route to{" "}
                <strong>ETH on Ethereum</strong>. <strong>Bitcoin</strong>{" "}
                purchases route to <strong>BTC on Bitcoin</strong> — actual
                destination-network assets, not an exchange IOU. That means{" "}
                <strong>Bitcoin goes to Bitcoin</strong>; you are not
                accumulating a wrapped token on a single L2 while calling it a
                BTC position.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Self-custody: your crypto, your wallet
              </h2>
              <p>
                <strong>Self-custody</strong> here means practical control:
                CoinOperated gives you a{" "}
                <strong>non-custodial crypto wallet</strong> via{" "}
                <strong>1Shot Wallet</strong>. You unlock with a{" "}
                <strong>passkey</strong> (Face ID, Touch ID, Windows Hello, or
                device PIN) — <strong>no seed phrase</strong> to write down for
                the primary CoinOperated experience. Purchased{" "}
                <strong>self-custodial Bitcoin</strong> and{" "}
                <strong>self-custodial Ethereum</strong> land at addresses in
                that wallet (or at a receiver you specify).
              </p>
              <p>
                CoinOperated <strong>does not hold your BTC or ETH</strong> in a
                company omnibus account. You are not dependent on an exchange to
                let you withdraw when you want to move assets. Only you approve
                transfers out of your wallet.
              </p>
              <p>
                For background on custody models, see{" "}
                <Link href={SELF_CUSTODIAL_POST} className={linkClass}>
                  What is a self-custodial wallet?
                </Link>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How automated crypto purchases work
              </h2>
              <p>
                <strong>Consumer experience first:</strong> you authorize a
                savings plan once by signing cryptographic permissions in your
                wallet. After that, purchases can execute on your schedule{" "}
                <strong>while you are offline</strong>. You do not approve every
                swap manually.
              </p>
              <p>
                <strong>Under the hood:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <a href={METAMASK_DELEGATION_URL} className={linkClass}>
                    MetaMask Delegation Framework
                  </a>{" "}
                  smart contracts verify scoped permissions (amount, frequency,
                  routing, and destination constraints enforced by caveat
                  enforcers, including LI.FI swap rules)
                </li>
                <li>
                  <strong>LI.FI</strong> quotes and routes cross-chain
                  acquisition from USDC on Arc to ETH on Ethereum and BTC on
                  Bitcoin (Bitcoin uses a two-hop path documented on{" "}
                  <a href={COINOPERATED_HOW_IT_WORKS} className={linkClass}>
                    How it works
                  </a>
                  )
                </li>
                <li>
                  <strong>1Shot public relayer</strong> submits gas-abstracted
                  transactions; fees are paid in USDC from your plan budget
                </li>
              </ul>
              <p>
                That architecture keeps <strong>user-defined permissions</strong>
                , <strong>automated execution</strong>,{" "}
                <strong>cross-chain delivery</strong>, and{" "}
                <strong>self-custody</strong> aligned: CoinOperated can relay
                your plan, but only within the bounds you signed.
              </p>
              <p>
                For a deeper technical walkthrough, read{" "}
                <Link href={SESSION_KEYS_POST} className={linkClass}>
                  session keys and delegations for embedded wallets
                </Link>{" "}
                and the{" "}
                <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                  1Shot gas relayer overview
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why CoinOperated is not an exchange
              </h2>
              <p>
                CoinOperated is a <strong>crypto savings platform</strong>, not
                a traditional exchange.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Traditional exchange:</strong> deposit → trade →
                  assets stay on exchange → withdraw later — built for active
                  trading
                </li>
                <li>
                  <strong>CoinOperated:</strong> fund USDC → set plan → purchase
                  executes → assets arrive in your wallet — built for long-term
                  accumulation
                </li>
              </ul>
              <p>
                The goal is to make saving into crypto as routine as saving
                dollars — without giving up custody.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Powered by 1Shot Wallet
              </h2>
              <p>
                1Shot Wallet provides the{" "}
                <strong>embedded, passkey-backed wallet</strong> inside
                CoinOperated: account creation, signing, Circle Onramp, and the
                permission flows that enable{" "}
                <strong>delegated crypto transactions</strong> within strict
                limits.
              </p>
              <p>CoinOperated chose 1Shot Wallet for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Self-custody</strong> without asking consumers to
                  manage seed phrases
                </li>
                <li>
                  <strong>Programmable onchain permissions</strong>{" "}
                  (ERC-7710-style delegations)
                </li>
                <li>
                  <strong>Embedded consumer UX</strong> that stays inside the
                  product
                </li>
                <li>
                  <strong>Cross-chain execution</strong> and USDC-denominated
                  fees via the relayer
                </li>
              </ul>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <Link href={WALLET_PAGE} className={linkClass}>
                    1Shot Wallet overview
                  </Link>
                </li>
                <li>
                  <Link href={WALLET_QUICKSTART} className={linkClass}>
                    1Shot Wallet quickstart
                  </Link>
                </li>
                <li>
                  <Link href={USDC_ONRAMP} className={linkClass}>
                    Built-in USDC onramp
                  </Link>
                </li>
                <li>
                  <Link href={ARC_ONRAMP_POST} className={linkClass}>
                    Arc Onramp Kit + 1Shot Wallet announcement
                  </Link>
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Supported assets and networks
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>USDC</strong> — Arc Mainnet (plan funding)
                </li>
                <li>
                  <strong>ETH</strong> — Ethereum Mainnet (purchase destination)
                </li>
                <li>
                  <strong>BTC</strong> — Bitcoin network (purchase destination)
                </li>
                <li>
                  <strong>PAXG</strong> — Ethereum — <strong>coming soon</strong>
                </li>
              </ul>
              <p>
                Additional assets and networks can be added over time as routing
                and permissions support them.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Coming soon: PAXG
              </h2>
              <p>
                <a
                  href={PAXG_URL}
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>PAXG</strong>
                </a>{" "}
                is tokenized gold — a digital representation of gold allocated
                in vaults, traded as an ERC-20 on Ethereum. CoinOperated will
                add PAXG as another asset users
                can accumulate alongside BTC and ETH, for investors who want{" "}
                <strong>tokenized gold</strong> exposure in the same
                self-custodial, automated savings model. PAXG is not available
                for new plans yet.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why we built CoinOperated
              </h2>
              <p>
                Buying crypto is still unnecessarily manual. Users should not
                have to log into an exchange on a calendar reminder, place the
                same trade repeatedly, or leave long-term holdings inside
                custodial accounts just to execute a simple habit.
              </p>
              <p>
                The goal: make accumulating crypto as easy and automatic as
                saving money — while combining{" "}
                <strong>automated investing</strong> with{" "}
                <strong>real self-custody</strong>. Programmable wallets make
                that combination possible; CoinOperated is one consumer
                experience built on that stack.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Get started
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <a href={COINOPERATED_URL} className={linkClass}>
                    CoinOperated
                  </a>{" "}
                  — create a wallet and start a recurring plan
                </li>
                <li>
                  <a href={COINOPERATED_HOW_IT_WORKS} className={linkClass}>
                    How recurring BTC and ETH buys work
                  </a>
                </li>
                <li>
                  <a href={COINOPERATED_FAQ} className={linkClass}>
                    CoinOperated FAQ
                  </a>{" "}
                  — including{" "}
                  <a href={COINOPERATED_FAQ_RECURRING_ACH} className={linkClass}>
                    recurring ACH deposits
                  </a>
                </li>
                <li>
                  <Link href={WALLET_PAGE} className={linkClass}>
                    1Shot Wallet
                  </Link>{" "}
                  — infrastructure behind the embedded wallet
                </li>
              </ul>
              <p className="font-medium text-slate-900">
                Automatically save. Own the assets yourself. Let the software
                handle execution.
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
                      <FaqAnswerBody
                        question={item.question}
                        answer={item.answer}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="space-y-4 border-t border-slate-200 pt-8 text-sm text-slate-600">
              <p>
                <strong>Disclosures:</strong> Cryptocurrency can lose value.
                Recurring buys do not guarantee a profit. This post is not
                investment advice. Fiat onramp and bank transfer features are
                powered by Circle and are{" "}
                <strong>subject to Circle eligibility</strong> and applicable
                verification requirements.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
