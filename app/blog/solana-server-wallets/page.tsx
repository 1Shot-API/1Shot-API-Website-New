import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BlogByline } from "../../components/BlogByline";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { getPostBySlug } from "../../lib/blog";
import {
  BLOG_FAQ,
  COMPARISON_ROWS,
  CREATE_MINT_SNIPPET,
  EXECUTE_INSTRUCTION_SNIPPET,
  IDL_IMPORT_SNIPPET,
  MINT_OPERATIONS_SNIPPET,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  PROVISION_SNIPPET,
  READ_ACCOUNT_SNIPPET,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  SOLANA_SERVER_WALLETS_SLUG,
  SOURCES,
} from "../../lib/blog/solana-server-wallets-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = SOLANA_SERVER_WALLETS_SLUG;
const PATH = `/blog/${SLUG}`;
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const SERVER_WALLETS_DOCS = "/docs/dev-platform/get-started/server-wallets";
const AUTH_DOCS = "/docs/dev-platform/get-started/authentication";
const WEBHOOK_DOCS = "/docs/dev-platform/get-started/error-handling";
const API_REFERENCE = "/docs/api-reference/dev-platform";
const PRICING = "/pricing";
const ONE_PASSKEY_POST = "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet";
const USDC_BRIDGING = "/docs/embedded-wallet/usdc-bridging";
const SOLANA_FEE_SPONSORSHIP_POST = "/blog/solana-fee-sponsorship";
const WALLET_DEMO_VIDEO = "/images/blog/Solana-wallet-demo.mp4";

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

function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-[0.92em]">{children}</code>;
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

export default function SolanaServerWalletsBlogPage() {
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
      { "@type": "Thing", name: "Server wallet" },
      { "@type": "Thing", name: "Solana" },
      { "@type": "Thing", name: "SPL Token" },
      { "@type": "Thing", name: "Anchor IDL" },
      { "@type": "Thing", name: "Webhooks" },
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

          <div className="mb-10 md:mb-12 w-full min-w-0 max-w-full">
            <img
              src={OG_IMAGE}
              alt={OG_IMAGE_ALT}
              width={OG_IMAGE_WIDTH}
              height={OG_IMAGE_HEIGHT}
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <p>
                You can now provision Solana server wallets on the 1Shot API
                Developer Platform, on Solana mainnet and devnet, the same way
                you create EVM wallets.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Create a Solana wallet with the same wallets endpoint you use
                  for EVM.
                </li>
                <li>
                  Register SPL Token and Token-2022 mints, or create new ones,
                  and mint, transfer, burn, freeze and thaw with one REST call
                  each.
                </li>
                <li>
                  Import any Anchor program from its IDL and call its
                  instructions by name with JSON arguments.
                </li>
                <li>
                  Simulate, estimate or encode before you send, and get the same
                  signed webhooks you already use for EVM.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why server wallets on Solana
              </h2>
              <p>
                A server wallet is a wallet your backend controls through an
                API, without your code ever holding the private key. Teams use
                them for payouts, treasury automation, loyalty and reward
                tokens, in-game economies, and AI agents that need to act on
                chain.
              </p>
              <p>
                Several platforms offer Solana server wallets today, including
                Coinbase CDP, Circle, thirdweb, Turnkey and Privy. Most of them
                give you a signer and a token transfer endpoint. To do anything
                else, you build and encode Solana transactions yourself. 1Shot
                API registers your mints and programs once, then gives you a
                REST endpoint for each operation and instruction, as it already
                does for EVM contract methods.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Provision a Solana wallet
              </h2>
              <div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <video
                  src={WALLET_DEMO_VIDEO}
                  className="w-full h-auto"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Demo: creating and funding a Solana server wallet in the 1Shot API dashboard"
                />
              </div>
              <p>
                Create the wallet with <Code>chainId: -1</Code> for Solana
                mainnet or <Code>-2</Code> for Solana devnet. Solana has no EVM
                chain id, so 1Shot uses negative ids. The response has the
                wallet&apos;s base58 address.
              </p>
              <p>
                We support Solana <strong>devnet</strong>, not Solana testnet.
                Devnet is the network Solana developers build and test apps on,
                with free SOL from the faucet. Testnet is mainly used by
                validators to test new Solana releases.
              </p>
              <CodeBlock>{PROVISION_SNIPPET}</CodeBlock>
              <p>
                Each wallet&apos;s Ed25519 key is encrypted with its own Google
                Cloud KMS key and is decrypted only inside 1Shot&apos;s signing
                service. The wallet pays its own fees in SOL, so fund it before
                sending. On devnet, use the Solana faucet. You can also create
                wallets from the dashboard. See{" "}
                <Link href={AUTH_DOCS} className={linkClass}>
                  authentication
                </Link>{" "}
                for API keys and{" "}
                <Link href={SERVER_WALLETS_DOCS} className={linkClass}>
                  server wallets
                </Link>{" "}
                for funding and low-balance alerts.
              </p>
              <p>
                To send SOL, call <Code>POST /wallets/{"{walletId}"}/transfer</Code>{" "}
                with a base58 <Code>destinationAccountAddress</Code> and{" "}
                <Code>transferAmount</Code> in lamports.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Mints: register or create, then operate
              </h2>
              <p>
                Register any existing SPL Token or Token-2022 mint by address,
                and 1Shot reads its decimals and token program from the chain.
                Or create a new mint with your server wallet as the mint
                authority. The mint address fills in once the creation
                transaction confirms.
              </p>
              <CodeBlock>{CREATE_MINT_SNIPPET}</CodeBlock>
              <p>
                Every registered mint gets the same endpoints:{" "}
                <Code>transfer</Code>, <Code>mintTo</Code>, <Code>burn</Code>,{" "}
                <Code>createAta</Code>, <Code>freeze</Code> and{" "}
                <Code>thaw</Code>, plus <Code>info</Code> and{" "}
                <Code>balance/{"{owner}"}</Code> reads.
              </p>
              <CodeBlock>{MINT_OPERATIONS_SNIPPET}</CodeBlock>
              <p>
                Transfers create the recipient&apos;s associated token account
                when it doesn&apos;t exist yet, so you don&apos;t need a
                separate setup call.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Programs and instructions: call any program by name
              </h2>
              <p>
                Instructions are the Solana equivalent of EVM contract methods.
                Import an Anchor program (version 0.30 or later) from its IDL,
                either uploaded as JSON or fetched from the IDL the program
                published on chain. 1Shot creates one instruction per IDL
                instruction and works out where each account comes from: PDAs,
                associated token accounts, fixed addresses and the fee payer.
                Anything the importer had to guess comes back in{" "}
                <Code>warnings</Code>, so review those instructions before
                sending.
              </p>
              <CodeBlock>{IDL_IMPORT_SNIPPET}</CodeBlock>
              <p>
                Call an instruction with its arguments and account parameters by
                name. Large integers are decimal strings and public keys are
                base58 strings.
              </p>
              <CodeBlock>{EXECUTE_INSTRUCTION_SNIPPET}</CodeBlock>
              <p>
                Before you send, <Code>/simulate</Code> runs the transaction
                against the chain and returns its logs, <Code>/estimate</Code>{" "}
                returns the cost in lamports (signature fee, priority fee and
                rent for any accounts it creates), and <Code>/encode</Code> shows
                how your <Code>params</Code> resolve into accounts and
                instruction data without signing anything. 1Shot sets the compute
                unit limit from a simulation and the priority fee from recent
                fees, unless you pass <Code>computeBudget</Code>.
              </p>
              <p>You can also read program accounts decoded with the IDL:</p>
              <CodeBlock>{READ_ACCOUNT_SNIPPET}</CodeBlock>
              <p>
                Programs without an Anchor IDL work too: register the program and
                define each instruction&apos;s accounts and arguments yourself.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Status tracking and webhooks
              </h2>
              <p>
                Every call returns a Transaction that starts as{" "}
                <Code>Pending</Code>, moves to <Code>Submitted</Code> with its
                signature, then ends as <Code>Completed</Code> or{" "}
                <Code>Failed</Code>. If a transaction&apos;s blockhash expires
                before it lands, 1Shot resubmits it and records the new
                signature.
              </p>
              <p>
                Poll <Code>GET /transactions/{"{transactionId}"}</Code>, or set a{" "}
                <Code>callbackUrl</Code> on the mint or instruction to receive
                the same signed <Code>TransactionExecutionSuccess</Code> and{" "}
                <Code>TransactionExecutionFailure</Code> webhooks you get on
                EVM. Native SOL transfers don&apos;t send webhooks, so poll for
                those. See{" "}
                <Link href={WEBHOOK_DOCS} className={linkClass}>
                  webhooks
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How this compares
              </h2>
              <p>
                Based on each provider&apos;s public documentation as of
                November 2026:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900">
                    <tr>
                      <th className="px-4 py-3 font-semibold"> </th>
                      <th className="px-4 py-3 font-semibold">1Shot API</th>
                      <th className="px-4 py-3 font-semibold">Coinbase CDP</th>
                      <th className="px-4 py-3 font-semibold">Circle</th>
                      <th className="px-4 py-3 font-semibold">thirdweb</th>
                      <th className="px-4 py-3 font-semibold">
                        Turnkey / Privy
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.label}>
                        <th className="px-4 py-3 font-semibold text-slate-900 align-top">
                          {row.label}
                        </th>
                        <td className="px-4 py-3 align-top">{row.oneshot}</td>
                        <td className="px-4 py-3 align-top">{row.cdp}</td>
                        <td className="px-4 py-3 align-top">{row.circle}</td>
                        <td className="px-4 py-3 align-top">{row.thirdweb}</td>
                        <td className="px-4 py-3 align-top">{row.signers}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-500">
                Sources:{" "}
                <ExternalLink href={SOURCES.cdp}>
                  Coinbase CDP Server Wallets
                </ExternalLink>
                ,{" "}
                <ExternalLink href={SOURCES.circle}>
                  Circle supported blockchains
                </ExternalLink>
                ,{" "}
                <ExternalLink href={SOURCES.thirdweb}>
                  thirdweb Solana API
                </ExternalLink>
                ,{" "}
                <ExternalLink href={SOURCES.keychain}>
                  Solana Keychain backends
                </ExternalLink>
                .
              </p>
              <p>
                If you only need a signer and already build Solana transactions
                yourself, any of these works. If you want to register a mint or
                program once and then call it over REST, that&apos;s the part
                1Shot handles for you.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                EVM and Solana on one platform
              </h2>
              <p>
                The same account, API keys, dashboard, transaction history and
                webhooks now cover EVM networks and Solana. For user-facing
                wallets, the 1Shot embedded wallet gives every user{" "}
                <Link href={ONE_PASSKEY_POST} className={linkClass}>
                  EVM, Solana and Bitcoin addresses from one passkey
                </Link>
                , and{" "}
                <Link href={USDC_BRIDGING} className={linkClass}>
                  moves USDC between Solana and EVM networks
                </Link>{" "}
                with Circle&apos;s CCTP. When users sign their own transactions,
                the public relayer can{" "}
                <Link href={SOLANA_FEE_SPONSORSHIP_POST} className={linkClass}>
                  pay their Solana fees in USDC
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Get started
              </h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Create a free account and an API key.</li>
                <li>
                  Create a devnet wallet with <Code>chainId: -2</Code> and fund
                  it from the Solana faucet.
                </li>
                <li>Register a mint or import a program, then call it.</li>
              </ol>
              <p>
                Docs:{" "}
                <Link href={SERVER_WALLETS_DOCS} className={linkClass}>
                  server wallets
                </Link>
                ,{" "}
                <Link href={API_REFERENCE} className={linkClass}>
                  Dev Platform API reference
                </Link>
                ,{" "}
                <Link href={PRICING} className={linkClass}>
                  pricing
                </Link>
                .
              </p>
              <p>Coding agents can do the integration for you:</p>
              <CodeBlock>npx skills add 1Shot-API/skills/1shot-api</CodeBlock>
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
