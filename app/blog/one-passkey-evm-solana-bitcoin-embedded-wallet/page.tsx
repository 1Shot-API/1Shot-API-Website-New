import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BlogByline } from "../../components/BlogByline";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { PasskeyThreeChainsDiagram } from "../../components/PasskeyThreeChainsDiagram";
import { getPostBySlug } from "../../lib/blog";
import {
  BLOG_FAQ,
  BITCOIN_SNIPPET,
  BRIDGE_SNIPPET,
  CONFIGURE_SNIPPET,
  EVM_SNIPPET,
  FEATURE_ROWS,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  ONE_PASSKEY_EVM_SOLANA_BITCOIN_SLUG,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  SOLANA_CONNECT_SNIPPET,
  SOLANA_SIGN_MESSAGE_SNIPPET,
} from "../../lib/blog/one-passkey-evm-solana-bitcoin-embedded-wallet-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ONE_PASSKEY_EVM_SOLANA_BITCOIN_SLUG;
const PATH = `/blog/${SLUG}`;
const HERO_VIDEO = "/images/blog/3Wallets.mp4";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const WHO_CONTROLS_POST = "/blog/who-actually-controls-an-embedded-wallet";
const WALLET_QUICKSTART = "/docs/quickstarts/1shot-wallet";
const USDC_BRIDGING = "/docs/embedded-wallet/usdc-bridging";
const PRICING = "/pricing";
const PLAYGROUND = "/playground";
const STABLECOIN_ONBOARDING_POST = "/blog/stablecoin-onboarding-conversion";
const COINOPERATED_ANNOUNCEMENT_POST = "/blog/automated-crypto-savings";
const COINOPERATED_URL = "https://coinoperated.finance";
const CCTP_URL = "https://www.circle.com/cross-chain-transfer-protocol";
const LIFI_URL = "https://li.fi/";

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
        section: postMeta.seoCategory ?? postMeta.category,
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

function CodeBlock({ children }: { children: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
      <pre className="p-4 text-sm font-mono text-slate-800 whitespace-pre">
        {children}
      </pre>
    </div>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={linkClass}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export default function OnePasskeyEvmSolanaBitcoinBlogPage() {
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
      ? {
          "@type": "Person",
          name: post.author.name,
          url: post.author.url,
          jobTitle: post.author.title,
        }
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
      { "@type": "Thing", name: "Embedded wallet" },
      { "@type": "Thing", name: "Passkey" },
      { "@type": "Thing", name: "Solana" },
      { "@type": "Thing", name: "Bitcoin" },
      { "@type": "Thing", name: "EVM" },
      { "@type": "Thing", name: "Circle CCTP" },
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
              aria-label="One passkey opening EVM, Solana, and Bitcoin wallets in the 1Shot embedded wallet"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <p>
                Every user who creates a 1Shot Wallet now gets three wallets
                from a single passkey: an EVM address, a Solana address, and a
                Bitcoin address. There are no seed phrases, no extra SDKs, and
                no per-user fees on any chain.
              </p>
              <p>
                Bitcoin and Solana support is live today. You can create a
                wallet and see all three addresses in the{" "}
                <Link href="/" className={linkClass}>
                  wallet on our homepage
                </Link>{" "}
                or in the{" "}
                <Link href={PLAYGROUND} className={linkClass}>
                  playground
                </Link>
                .
              </p>
              <p>
                This post covers how it works, how to add it to your app, and
                what each chain supports today.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The problem: one app, three wallets
              </h2>
              <p>
                Apps that want to touch more than one chain usually end up
                asking users for more than one wallet. A user might need
                MetaMask for Base, Phantom for Solana, and a separate app for
                Bitcoin. Each is another download, another seed phrase, and
                another chance to give up. We&apos;ve written before about{" "}
                <Link href={STABLECOIN_ONBOARDING_POST} className={linkClass}>
                  how much onboarding friction costs stablecoin products
                </Link>
                .
              </p>
              <p>
                The alternative has been to stitch together embedded wallet
                SDKs per chain, with most of them billing per monthly active
                user. Costs then grow with every user you onboard, on every
                chain you add.
              </p>
              <p>
                1Shot Wallet takes a different approach: one passkey, one
                embedded wallet, three chain families, and no per-user fees.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How one passkey becomes three wallets
              </h2>
              <p>
                All three addresses are created the moment the user creates
                their passkey. Nothing extra to set up, and no seed phrase to
                write down.
              </p>
              <PasskeyThreeChainsDiagram />
              <p>
                It works through the WebAuthn PRF extension, a feature of
                passkeys that lets a passkey produce a secret only it can
                reproduce. The wallet expands that secret into one secp256k1
                key:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>EVM</strong> (Ethereum, Base, Arbitrum, and other EVM
                  networks) uses that secp256k1 key.
                </li>
                <li>
                  <strong>Bitcoin</strong> uses the same secp256k1 key, encoded
                  as a Native SegWit (<code className="font-mono text-[0.92em]">bc1q…</code>)
                  address.
                </li>
                <li>
                  <strong>Solana</strong> uses an ed25519 key derived from that
                  secp256k1 key.
                </li>
              </ul>
              <p>
                Signing runs in the wallet&apos;s isolated signing layer. Your
                app receives addresses and signatures, and the private keys stay
                in that layer. 1Shot can&apos;t access them either.{" "}
                <Link href={WHO_CONTROLS_POST} className={linkClass}>
                  How the custody model works
                </Link>
                .
              </p>
              <p>
                <strong>Recovery.</strong> When passkeys sync through a service
                like iCloud Keychain or Google Password Manager, all three
                wallets come back on the user&apos;s new device.
              </p>
              <p>
                <strong>Leaving the wallet.</strong> Export reveals the
                secp256k1 private key. Importing that key back into 1Shot Wallet
                restores all three addresses, because the Solana key is derived
                from it. The export screen shows that secp256k1 key. A Solana
                wallet that expects an ed25519 secret needs the derived seed.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Add it to your app
              </h2>
              <p>
                There&apos;s no developer account and no API key. Install the
                provider and mount the wallet:
              </p>
              <CodeBlock>npm install @1shotapi/ows-provider</CodeBlock>
              <CodeBlock>{CONFIGURE_SNIPPET}</CodeBlock>
              <p>
                <strong>Choose your chains.</strong>{" "}
                <code className="font-mono text-[0.92em]">
                  features.allowedChains
                </code>{" "}
                filters the network list. A Bitcoin-only savings app can pass{" "}
                <code className="font-mono text-[0.92em]">[&quot;Bitcoin&quot;]</code>.
                A payments app can pass{" "}
                <code className="font-mono text-[0.92em]">
                  [&quot;0x2105&quot;, &quot;solana:mainnet&quot;]
                </code>{" "}
                for Base and Solana. Omit the field, or pass{" "}
                <code className="font-mono text-[0.92em]">[]</code>, and every
                enabled network stays available. Ids are EVM hex (
                <code className="font-mono text-[0.92em]">0x…</code>),{" "}
                <code className="font-mono text-[0.92em]">Bitcoin</code> /{" "}
                <code className="font-mono text-[0.92em]">BitcoinTestnet</code>,
                and{" "}
                <code className="font-mono text-[0.92em]">solana:mainnet</code> /{" "}
                <code className="font-mono text-[0.92em]">solana:devnet</code>.
              </p>
              <p>
                <strong>EVM</strong> works through the standard EIP-1193
                provider, so viem and ethers work as usual:
              </p>
              <CodeBlock>{EVM_SNIPPET}</CodeBlock>
              <p>
                <strong>Solana</strong> uses Wallet Standard on your page.
                Register the wallet, then connect to read the address:
              </p>
              <CodeBlock>{SOLANA_CONNECT_SNIPPET}</CodeBlock>
              <p>
                Apps sign and send with{" "}
                <code className="font-mono text-[0.92em]">
                  solana:signAndSendTransaction
                </code>
                . The wallet submits the transaction. The user needs a small
                amount of SOL for fees until Solana gas abstraction ships.
                Messages can be signed directly:
              </p>
              <CodeBlock>{SOLANA_SIGN_MESSAGE_SNIPPET}</CodeBlock>
              <p>
                <strong>Bitcoin.</strong> Hosts read the Native SegWit address
                and the balance. Sends happen in the wallet UI, and the user
                pays the BTC network fee. Use{" "}
                <code className="font-mono text-[0.92em]">
                  &quot;BitcoinTestnet&quot;
                </code>{" "}
                while you build.
              </p>
              <CodeBlock>{BITCOIN_SNIPPET}</CodeBlock>
              <p>Coding agents can do the integration for you:</p>
              <CodeBlock>
                npx skills add 1Shot-API/skills/1shot-wallet
              </CodeBlock>
              <p>
                Full guide:{" "}
                <Link href={WALLET_QUICKSTART} className={linkClass}>
                  the 1Shot Wallet quickstart
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What works on each chain today
              </h2>
              <p>
                EVM has the deepest feature set. Solana and Bitcoin cover
                holding, sending, and signing. Solana gas abstraction is coming
                next.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900">
                    <tr>
                      <th className="px-4 py-3 font-semibold"> </th>
                      <th className="px-4 py-3 font-semibold">EVM</th>
                      <th className="px-4 py-3 font-semibold">Solana</th>
                      <th className="px-4 py-3 font-semibold">Bitcoin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {FEATURE_ROWS.map((row) => (
                      <tr key={row.label}>
                        <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                          {row.label}
                        </th>
                        <td className="px-4 py-3 align-top">{row.evm}</td>
                        <td className="px-4 py-3 align-top">{row.solana}</td>
                        <td className="px-4 py-3 align-top">{row.bitcoin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Until Solana gas abstraction ships, users need a small amount of
                SOL to send transfers. Bitcoin support is on-chain only (no
                Lightning), and developers can build against Bitcoin testnet.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Moving USDC onto and off Solana
              </h2>
              <p>
                Users can move USDC between Solana and 10 EVM networks, using
                native USDC through{" "}
                <ExternalLink href={CCTP_URL}>Circle&apos;s CCTP</ExternalLink>.
                No wrapped tokens and no third-party bridge.
              </p>
              <p>
                Supported networks: Arc, Ethereum, Optimism, Arbitrum, Base,
                Polygon, Linea, Monad, Sonic, Unichain, and Solana.
              </p>
              <p>
                On an EVM source, the burn is gasless: the user pays the CCTP
                protocol fee, Circle&apos;s forwarding fee, and the relayer USDC
                fee, all from their source USDC. On a Solana source, the user
                pays SOL for the burn, and there is no relayer fee. Either way,
                Circle&apos;s Forwarding Service mints on the destination, so
                the user signs only on the source chain.
              </p>
              <p>
                <strong>New Solana wallets set themselves up.</strong> On
                Solana, a wallet has to pay a small rent deposit before it can
                hold a token like USDC. The first time a user bridges USDC into
                a Solana wallet that has no USDC token account, that deposit is
                paid from the USDC transfer. Those first dollars arrive without
                a SOL balance.
              </p>
              <p>
                Your app can open the bridge from code.{" "}
                <code className="font-mono text-[0.92em]">amount</code> is a
                human USDC string such as{" "}
                <code className="font-mono text-[0.92em]">&quot;25&quot;</code>.
                Pass <code className="font-mono text-[0.92em]">speed</code>{" "}
                together with the amount and destination to skip the setup
                screen. The recipient defaults to the session address.
              </p>
              <CodeBlock>{BRIDGE_SNIPPET}</CodeBlock>
              <p>
                The reverse direction uses{" "}
                <code className="font-mono text-[0.92em]">
                  sourceChainId: &quot;solana:mainnet&quot;
                </code>{" "}
                and{" "}
                <code className="font-mono text-[0.92em]">
                  destinationChainId: 8453
                </code>
                .
              </p>
              <p>
                More in the{" "}
                <Link href={USDC_BRIDGING} className={linkClass}>
                  USDC bridging docs
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Getting users into Bitcoin
              </h2>
              <p>
                The Bitcoin wallet holds and sends BTC on the Bitcoin network,
                fully self-custodial, under your brand.
              </p>
              <p>
                How BTC gets into the wallet is up to your app. One path needs
                no exchange account:
              </p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  The user buys USDC with a card or bank transfer through the
                  built-in, zero-fee onramp (powered by Circle).
                </li>
                <li>
                  Your app converts that USDC to native BTC through a cross-chain
                  service such as <ExternalLink href={LIFI_URL}>LI.FI</ExternalLink>.
                </li>
                <li>
                  The BTC lands in the user&apos;s Bitcoin address inside your
                  app.
                </li>
              </ol>
              <p>
                The onramp step is free. The conversion service charges its own
                fees.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Already live
              </h2>
              <p>
                <ExternalLink href={COINOPERATED_URL}>CoinOperated</ExternalLink>
                , the automated crypto savings app built on 1Shot Wallet, already
                offers Bitcoin to its users and is adding Solana soon. Read the{" "}
                <Link
                  href={COINOPERATED_ANNOUNCEMENT_POST}
                  className={linkClass}
                >
                  CoinOperated announcement
                </Link>
                .
              </p>
              <p>
                You can try all three chains yourself right now: create a wallet
                in the{" "}
                <Link href="/" className={linkClass}>
                  wallet on our homepage
                </Link>{" "}
                or open the{" "}
                <Link href={PLAYGROUND} className={linkClass}>
                  playground
                </Link>{" "}
                to test signing, branding, and more.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What&apos;s next
              </h2>
              <p>
                Gas abstraction is coming to Solana, so users won&apos;t need
                SOL to send transfers, just as EVM users don&apos;t need ETH
                today.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What it costs: $0 on every chain
              </h2>
              <p>
                The wallet is free on EVM, Solana, and Bitcoin: no subscription,
                no monthly-active-user fees, no per-signature fees, and no API
                key. Adding a chain doesn&apos;t add a bill.
              </p>
              <p>
                The only usage-based charge is the optional gas relayer on EVM,
                billed only when a transaction confirms. See{" "}
                <Link href={PRICING} className={linkClass}>
                  pricing
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                FAQ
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
