import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BlogByline } from "../../components/BlogByline";
import { ClearSigningLookupDiagram } from "../../components/ClearSigningLookupDiagram";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { getPostBySlug } from "../../lib/blog";
import {
  BLOG_FAQ,
  CALLDATA_CURL,
  ERC_7730_CLEAR_SIGNING_SLUG,
  LOOKUP_RESULT,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  TRANSFER_DESCRIPTOR,
} from "../../lib/blog/erc-7730-clear-signing-markdown";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = ERC_7730_CLEAR_SIGNING_SLUG;
const PATH = `/blog/${SLUG}`;
const WALLET_PAGE = "/solutions/1shot-wallet";
const WALLET_QUICKSTART = "/docs/quickstarts/1shot-wallet";
const CLEAR_SIGNING_DOCS = "/docs/relayer/get-started/clear-signing";
const WHO_CONTROLS = "/blog/who-actually-controls-an-embedded-wallet";
const EIP_7730_URL = "https://eips.ethereum.org/EIPS/eip-7730";
const REGISTRY_URL =
  "https://github.com/ethereum/clear-signing-erc7730-registry";
const BYBIT_URL =
  "https://www.theblock.co/post/343530/lazarus-appears-to-compromise-safe-developer-machine-in-lead-up-to-1-5-billion-bybit-hack-report";
const CLEAR_SIGNING_ORG = "https://clearsigning.org";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

const linkClass =
  "text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]";

const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);
const OG_IMAGE_URL = absoluteUrl(encodeURI(OG_IMAGE));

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
        modifiedTime: postMeta.modifiedDate ?? postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.seoCategory ?? SEO_CATEGORY,
        tags: [...SEO_KEYWORDS],
        images: [
          {
            url: OG_IMAGE_URL,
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
        images: [{ url: OG_IMAGE_URL, alt: OG_IMAGE_ALT }],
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

const cell = "px-4 py-3 align-top text-slate-700";
const head = "px-4 py-3 font-headline font-semibold text-slate-900";

export default function Erc7730ClearSigningBlogPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const dateModified = post.modifiedDate ?? post.date;

  const articleJsonLd = {
    "@type": ["BlogPosting", "TechArticle"],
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
    image: [OG_IMAGE_URL],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post.seoCategory ?? SEO_CATEGORY,
    about: [
      { "@type": "Thing", name: "ERC-7730" },
      { "@type": "Thing", name: "Clear signing" },
      { "@type": "Thing", name: "Blind signing" },
      { "@type": "Thing", name: "Embedded wallet" },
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

          <div className="mb-10 md:mb-12 w-full min-w-0 max-w-full overflow-hidden">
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
                1Shot Wallet now supports ERC-7730 clear signing. When a user
                is asked to approve a contract call or a typed message, the
                wallet shows what it actually does (&quot;Swap 1,500.25 USDC
                for 0.42 ETH&quot;) instead of raw hex, whenever the Ethereum
                clear-signing registry describes that contract.
              </p>
              <p>
                We&apos;ve also opened the registry lookups on our
                permissionless relayer to every wallet. Instead of bundling and
                updating the full ERC-7730 registry, any wallet can ask{" "}
                <code className="font-mono text-[0.92em]">relayer.1shotapi.com</code>{" "}
                how to display a request, with no API key.
              </p>
              <p>
                This post explains blind signing, how ERC-7730 fixes it, what
                changes in 1Shot Wallet, and how other wallets and protocol
                teams can use it.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What is blind signing?
              </h2>
              <p>
                Blind signing is approving a transaction or message without
                being able to read what it does. When a wallet doesn&apos;t
                understand a contract call, it shows the raw data: a function
                selector and a long hex string. An EIP-712 message shows up as
                a tree of field names, numbers and hashes. The user taps
                &quot;Confirm&quot; on trust.
              </p>
              <p>
                That trust gets exploited. In February 2025, attackers stole
                about $1.5 billion from Bybit after a compromised interface
                showed signers a routine-looking transfer, while the transaction
                they actually signed handed control of the wallet to the
                attackers. The signers couldn&apos;t see the difference.{" "}
                <ExternalLink href={BYBIT_URL}>The Block</ExternalLink>
              </p>
              <p>
                For embedded wallets, there&apos;s another twist: the app that
                requests a signature doesn&apos;t draw the approval screen. The
                wallet does. So the wallet is the last place a user can see
                what they&apos;re agreeing to.{" "}
                <Link href={WHO_CONTROLS} className={linkClass}>
                  Who actually controls an embedded wallet?
                </Link>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What is ERC-7730 clear signing?
              </h2>
              <p>
                <ExternalLink href={EIP_7730_URL}>ERC-7730</ExternalLink>,
                &quot;Structured Data Clear Signing Format,&quot; (sometimes
                searched as EIP-7730) is an Ethereum standard for describing
                how a contract call or EIP-712 message should be displayed to
                the person signing it. It was proposed in February 2024 by a
                group of authors that includes engineers from Ledger, and
                it&apos;s still a draft standard.
              </p>
              <p>
                The idea is simple: the team behind a contract publishes a JSON
                file, called a descriptor, that tells any wallet how to present
                each function. A descriptor says:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-slate-900">
                    Which contract it applies to:
                  </strong>{" "}
                  chain IDs and addresses, or an EIP-712 domain, so it
                  can&apos;t be applied to an unrelated contract.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">
                    What the action is:
                  </strong>{" "}
                  a plain intent like &quot;Send&quot; or &quot;Swap,&quot; or a
                  full sentence such as &quot;Send {"{value}"} to {"{to}"}.&quot;
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">
                    How to format each field:
                  </strong>{" "}
                  token amounts scaled by decimals with a ticker, addresses
                  shown by name, timestamps as dates.
                </li>
              </ul>
              <p>Here&apos;s a minimal descriptor for an ERC-20 transfer:</p>
              <CodeBlock>{TRANSFER_DESCRIPTOR}</CodeBlock>
              <p>
                Descriptors are collected in the public{" "}
                <ExternalLink href={REGISTRY_URL}>
                  Ethereum clear-signing registry
                </ExternalLink>{" "}
                on GitHub, where protocol teams submit them by pull request.
                Learn more at{" "}
                <ExternalLink href={CLEAR_SIGNING_ORG}>
                  clearsigning.org
                </ExternalLink>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Before and after: what the user sees
              </h2>
              <p>
                Here&apos;s the same 1inch{" "}
                <code className="font-mono text-[0.92em]">clipperSwap</code> call
                on Base, shown two ways. The amounts come from a sample call
                rendered with the registry&apos;s descriptor, not a live price.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th scope="col" className={head}>
                        &nbsp;
                      </th>
                      <th scope="col" className={head}>
                        Without clear signing
                      </th>
                      <th scope="col" className={head}>
                        With clear signing in 1Shot Wallet
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <th scope="row" className={`${cell} font-semibold text-slate-900`}>
                        What the user reads
                      </th>
                      <td className={cell}>
                        <code className="font-mono text-[0.92em]">0xd2d374e5…</code>{" "}
                        sent to{" "}
                        <code className="font-mono text-[0.92em]">
                          0x111111125421cA6dc452d289314280a0f8842A65
                        </code>
                      </td>
                      <td className={cell}>
                        <strong className="font-semibold text-slate-900">
                          Swap 1,500.25 USDC for 0.42 ETH
                        </strong>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <th scope="row" className={`${cell} font-semibold text-slate-900`}>
                        Where it comes from
                      </th>
                      <td className={cell}>Raw calldata</td>
                      <td className={cell}>
                        The 1inch descriptor in the ERC-7730 registry
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className={`${cell} font-semibold text-slate-900`}>
                        What the user knows
                      </th>
                      <td className={cell}>That some contract will run</td>
                      <td className={cell}>
                        Which tokens, how much, and what they get back
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The consent screen also notes that the display comes from the
                Ethereum clear-signing registry, so users can tell a described
                action from an undescribed one.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How it works in 1Shot Wallet
              </h2>
              <p>
                Your app doesn&apos;t change anything. When it asks for a
                signature, the embedded wallet looks up a descriptor on the
                1Shot Public Relayer and renders the intent on the consent
                screen.
              </p>
              <ClearSigningLookupDiagram />
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-slate-900">Your app</strong>{" "}
                  sends the request as usual. It doesn&apos;t call the registry,
                  run one or supply an API key. If you&apos;ve followed the{" "}
                  <Link href={WALLET_QUICKSTART} className={linkClass}>
                    1Shot Wallet quickstart
                  </Link>
                  , clear signing is already on.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">The relayer</strong>{" "}
                  keeps a mirror of the{" "}
                  <ExternalLink href={REGISTRY_URL}>
                    Ethereum clear-signing registry
                  </ExternalLink>
                  . It tracks the latest commit on the registry&apos;s{" "}
                  <code className="font-mono text-[0.92em]">master</code> branch
                  and refreshes that mirror every hour.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">
                    No wallet release needed.
                  </strong>{" "}
                  A descriptor merged into the registry is live on the next
                  mirror, in every app that already embeds{" "}
                  <Link href={WALLET_PAGE} className={linkClass}>
                    1Shot Wallet
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Which prompts change
              </h2>
              <p>
                Clear signing applies when the registry has a descriptor for
                the request:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-slate-900">
                    Contract calls
                  </strong>{" "}
                  sent with{" "}
                  <code className="font-mono text-[0.92em]">eth_sendTransaction</code>
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">
                    EIP-712 typed messages
                  </strong>
                  , except Sign-In with Ethereum
                </li>
              </ul>
              <p>These keep the screens they already had:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>A decoded ERC-20 transfer</li>
                <li>Sign-In with Ethereum</li>
                <li>
                  A{" "}
                  <code className="font-mono text-[0.92em]">wallet_sendCalls</code>{" "}
                  batch
                </li>
              </ul>
              <p>
                When the registry has no descriptor, nothing breaks: the wallet
                shows its generic transaction or message view, and the user can
                still sign.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                For wallet developers: a public registry API
              </h2>
              <p>
                Supporting ERC-7730 usually means bundling the registry into
                your wallet and shipping a release every time it changes. The
                1Shot Public Relayer gives you an alternative: two read-only
                lookups, open to any wallet, with no API key or account.
              </p>
              <p>
                Registry files reference other files and shared field
                definitions. The lookup merges those in and returns one
                descriptor for the method you asked about, so you do not walk
                that tree yourself.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th scope="col" className={head}>
                        Route
                      </th>
                      <th scope="col" className={head}>
                        Use it for
                      </th>
                      <th scope="col" className={head}>
                        Query parameters
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className={cell}>
                        <code className="font-mono text-[0.92em]">
                          GET /clear-signing/calldata
                        </code>
                      </td>
                      <td className={cell}>A contract call</td>
                      <td className={cell}>
                        <code className="font-mono text-[0.92em]">chainId</code>,{" "}
                        <code className="font-mono text-[0.92em]">address</code>,{" "}
                        <code className="font-mono text-[0.92em]">selector</code>
                      </td>
                    </tr>
                    <tr>
                      <td className={cell}>
                        <code className="font-mono text-[0.92em]">
                          GET /clear-signing/eip712
                        </code>
                      </td>
                      <td className={cell}>A typed message</td>
                      <td className={cell}>
                        <code className="font-mono text-[0.92em]">chainId</code>,{" "}
                        <code className="font-mono text-[0.92em]">verifyingContract</code>,{" "}
                        <code className="font-mono text-[0.92em]">primaryType</code>,{" "}
                        <code className="font-mono text-[0.92em]">encodeTypeHash</code>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Both routes are served on{" "}
                <code className="font-mono text-[0.92em]">https://relayer.1shotapi.com</code>{" "}
                (mainnet) and{" "}
                <code className="font-mono text-[0.92em]">https://relayer.1shotapi.dev</code>{" "}
                (testnet). For example:
              </p>
              <CodeBlock>{CALLDATA_CURL}</CodeBlock>
              <p>
                A hit for that 1inch{" "}
                <code className="font-mono text-[0.92em]">clipperSwap</code> lookup
                looks like this. Shared field references are already filled in
                on the real response.{" "}
                <code className="font-mono text-[0.92em]">context</code>,{" "}
                <code className="font-mono text-[0.92em]">metadata</code>, and
                most fields are omitted from this example:
              </p>
              <CodeBlock>{LOOKUP_RESULT}</CodeBlock>
              <p>
                When there&apos;s no match, the route returns HTTP 200 with{" "}
                <code className="font-mono text-[0.92em]">{`{ "found": false }`}</code>
                , so a miss is never an error your wallet has to handle
                specially.
              </p>
              <p>
                A lookup tells you how a request should be described; your
                wallet still decides whether to trust and show it. The ERC-7730
                spec requires wallets to check that a descriptor&apos;s context
                (chain, address or EIP-712 domain) matches the request before
                applying it. Parameters, caching and the checks a caller should
                make before display are in the{" "}
                <Link href={CLEAR_SIGNING_DOCS} className={linkClass}>
                  clear signing docs
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                For protocol teams: get your contract clear-signed
              </h2>
              <p>
                If users interact with your contracts through any wallet, a
                descriptor in the registry is the most direct way to make your
                transactions readable everywhere that supports ERC-7730,
                including 1Shot Wallet.
              </p>
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-slate-900">
                    Write a descriptor
                  </strong>{" "}
                  for each contract or EIP-712 message, following the{" "}
                  <ExternalLink href={EIP_7730_URL}>ERC-7730 spec</ExternalLink>
                  . Name files with a{" "}
                  <code className="font-mono text-[0.92em]">calldata-</code> or{" "}
                  <code className="font-mono text-[0.92em]">eip712-</code> prefix.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">Validate it</strong>{" "}
                  with the registry&apos;s{" "}
                  <code className="font-mono text-[0.92em]">erc7730</code> Python
                  tooling and add test cases; calldata descriptors need a test
                  for every function they describe.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">
                    Open a pull request
                  </strong>{" "}
                  to the{" "}
                  <ExternalLink href={REGISTRY_URL}>
                    Ethereum clear-signing registry
                  </ExternalLink>
                  , changing only your own project&apos;s folder. CI runs
                  automated checks and maintainers review it.
                </li>
              </ol>
              <p>
                Once it&apos;s merged, 1Shot&apos;s relayer picks it up within
                the hour, and every app embedding 1Shot Wallet starts showing
                it without a release.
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
        </article>
      </main>
      <Footer />
    </>
  );
}
