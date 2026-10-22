import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import { UnsignedEstimateFlowDiagram } from "../../components/UnsignedEstimateFlowDiagram";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import {
  BLOG_FAQ,
  ETH_ESTIMATE_GAS_REQUEST,
  ETH_ESTIMATE_GAS_STATE_OVERRIDES_SLUG,
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  RELAYER_ESTIMATE_REQUEST,
  RELAYER_ESTIMATE_RESULT,
  SEO_CATEGORY,
  SEO_DESCRIPTION,
  SEO_HEADLINE,
  SEO_KEYWORDS,
  SEO_TITLE_TAG,
  VIEM_ESTIMATE_GAS,
  ZERO_SIGNATURE_65,
} from "../../lib/blog/eth-estimategas-state-overrides-markdown";
import { getPostBySlug } from "../../lib/blog";
import { pageMetaDescription } from "../../lib/meta-description";

const SLUG = ETH_ESTIMATE_GAS_STATE_OVERRIDES_SLUG;
const PATH = `/blog/${SLUG}`;
const WALLET_PAGE = "/solutions/1shot-wallet";
const GAS_RELAYER_PAGE = "/solutions/gas-relayer";
const GAS_QUICKSTART = "/docs/quickstarts/gas-sponsorship-eip7710";
const GAS_ABSTRACTION_POST = "/blog/gas-abstraction-stablecoin-products";
const RELAYER_SKILL = "/.well-known/agent-skills/public-relayer/SKILL.md";
const GETH_ESTIMATE_GAS =
  "https://geth.ethereum.org/docs/interacting-with-geth/rpc/ns-eth#eth_estimategas";
const GETH_STATE_OVERRIDE =
  "https://geth.ethereum.org/docs/interacting-with-geth/rpc/objects#state-override-set";
const EIP_4337 = "https://eips.ethereum.org/EIPS/eip-4337";
const EIP_7702 = "https://eips.ethereum.org/EIPS/eip-7702";
const ERC_7710 = "https://eips.ethereum.org/EIPS/eip-7710";
const ERC_1271 = "https://eips.ethereum.org/EIPS/eip-1271";
const VIEM_ESTIMATE_DOCS = "https://viem.sh/docs/actions/public/estimateGas";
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
        modifiedTime: postMeta.date,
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

export default function EthEstimateGasStateOverridesBlogPage() {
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
      ? { "@type": "Organization", name: post.author.name, url: post.author.url }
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
      { "@type": "Thing", name: "eth_estimateGas" },
      { "@type": "Thing", name: "EVM state overrides" },
      { "@type": "Thing", name: "EIP-7702" },
      { "@type": "Thing", name: "ERC-7710" },
      { "@type": "Thing", name: "Gas estimation" },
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
              src={encodeURI(OG_IMAGE)}
              alt={OG_IMAGE_ALT}
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <p>
                A fee quote has to run the real transaction before the user is
                willing to sign it. On an EVM node,{" "}
                <ExternalLink href={GETH_ESTIMATE_GAS}>
                  <code className="font-mono text-[0.92em]">eth_estimateGas</code>
                </ExternalLink>{" "}
                can do that with a state override: a temporary change to an
                account that exists only for the call. The{" "}
                <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                  1Shot relayer
                </Link>{" "}
                uses that to quote an{" "}
                <ExternalLink href={ERC_7710}>ERC-7710</ExternalLink> delegation
                before the passkey prompt, so the user signs once.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                In short
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  A state override lets a node temporarily change an
                  account&apos;s code, balance, nonce, or storage for one{" "}
                  <code className="font-mono text-[0.92em]">eth_call</code> or{" "}
                  <code className="font-mono text-[0.92em]">eth_estimateGas</code>.
                </li>
                <li>
                  A signature check that reverts hides the gas of the transfer
                  or swap underneath it. Overriding the delegator&apos;s code
                  lets the simulation get past that check.
                </li>
                <li>
                  On{" "}
                  <code className="font-mono text-[0.92em]">
                    relayer_estimate7710Transaction
                  </code>
                  , set the delegation signature to 65 zero bytes. The response
                  is the fee to show. Put that fee in the delegation, have the
                  user sign it once, and send.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What does eth_estimateGas actually measure?
              </h2>
              <p>
                <code className="font-mono text-[0.92em]">eth_estimateGas</code>{" "}
                runs the call against a block and searches for the smallest gas
                limit that lets it succeed. The result is a gas number.
              </p>
              <p>
                A revert is an error, not a number. This is the familiar{" "}
                <code className="font-mono text-[0.92em]">execution reverted</code>{" "}
                response, sometimes with revert data you can decode into the
                failing check. The node stops at the first failure. If that
                failure is a signature check, the estimate never reaches the
                token transfer, the swap, or whatever else the user meant to do.
                You learn that the signature was missing. You do not learn what
                the transaction would have cost.
              </p>
              <p>
                The same thing happens when the sender cannot cover the{" "}
                <code className="font-mono text-[0.92em]">value</code> it is
                sending, and the node reports insufficient funds instead of a
                gas figure.
              </p>
              <p>
                That is why &ldquo;estimate it after the user signs&rdquo; became
                the default. The signature is what makes the call succeed, and
                without a successful call there is nothing to measure.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What are EVM state overrides?
              </h2>
              <p>
                Geth, and clients that follow it, accept a third parameter on{" "}
                <code className="font-mono text-[0.92em]">eth_call</code> and{" "}
                <code className="font-mono text-[0.92em]">eth_estimateGas</code>:
                a{" "}
                <ExternalLink href={GETH_STATE_OVERRIDE}>
                  state override set
                </ExternalLink>
                . It is a map from address to the fields you want changed for
                that call.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Field</th>
                      <th className="px-4 py-3 font-semibold">
                        What it changes for this call
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">balance</td>
                      <td className="px-4 py-3">The account&apos;s native balance</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">nonce</td>
                      <td className="px-4 py-3">The account&apos;s nonce</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">code</td>
                      <td className="px-4 py-3">
                        The account&apos;s bytecode, including an account that
                        has no code on chain
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">state</td>
                      <td className="px-4 py-3">
                        Replaces the account&apos;s storage. Slots you leave out
                        read as zero
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">stateDiff</td>
                      <td className="px-4 py-3">
                        Overlays specific storage slots and leaves the rest
                        untouched
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Some clients also accept{" "}
                <code className="font-mono text-[0.92em]">
                  movePrecompileToAddress
                </code>
                , which relocates a precompile for the call. You rarely need it
                for fee quotes.
              </p>
              <p>
                The override is applied on top of the block you asked for, then
                thrown away. It is not a transaction field. A builder never sees
                it, and it cannot be mined.
              </p>
              <p>
                This JSON-RPC request estimates sending 1 ETH to a contract. Two
                overrides make it work: the sender gets a 100 ETH balance it
                does not have on chain, and the target gets a one-byte contract
                (<code className="font-mono text-[0.92em]">0x00</code>, the{" "}
                <code className="font-mono text-[0.92em]">STOP</code> opcode)
                even if nothing is deployed there:
              </p>
              <CodeBlock>{ETH_ESTIMATE_GAS_REQUEST}</CodeBlock>
              <p>
                Against Base&apos;s public RPC this returns{" "}
                <code className="font-mono text-[0.92em]">0x5208</code>, which
                is 21,000 gas. Drop the balance override and the same request
                fails with an out-of-funds error, because the sender cannot
                cover the 1 ETH{" "}
                <code className="font-mono text-[0.92em]">value</code>.
              </p>
              <p>
                <ExternalLink href={VIEM_ESTIMATE_DOCS}>viem</ExternalLink> takes
                the same data as a{" "}
                <code className="font-mono text-[0.92em]">stateOverride</code>{" "}
                array and converts it to the address map the node expects:
              </p>
              <CodeBlock>{VIEM_ESTIMATE_GAS}</CodeBlock>
              <p>
                Foundry&apos;s{" "}
                <code className="font-mono text-[0.92em]">vm.etch</code> and{" "}
                <code className="font-mono text-[0.92em]">vm.store</code> are the
                same idea inside a test.{" "}
                <code className="font-mono text-[0.92em]">etch</code> is a{" "}
                <code className="font-mono text-[0.92em]">code</code> override.{" "}
                <code className="font-mono text-[0.92em]">store</code> is a{" "}
                <code className="font-mono text-[0.92em]">stateDiff</code>.
              </p>
              <p>Two fields cover almost every quote:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <code className="font-mono text-[0.92em]">code</code> makes{" "}
                  <code className="font-mono text-[0.92em]">EXTCODESIZE</code>{" "}
                  non-zero for the call, so contracts that branch on
                  &ldquo;does this account have code?&rdquo; take the contract
                  path. That is the field this article uses.
                </li>
                <li>
                  <code className="font-mono text-[0.92em]">stateDiff</code> is
                  how people fake a token balance or allowance in a what-if
                  simulation. 1Shot fee quotes leave balances alone, so an
                  account that cannot pay still fails the quote.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Which RPC providers support state overrides?
              </h2>
              <p>
                Support is common on{" "}
                <code className="font-mono text-[0.92em]">eth_call</code>. On{" "}
                <code className="font-mono text-[0.92em]">eth_estimateGas</code>{" "}
                it depends on the client version and on how the hosted provider
                exposes it. A node can implement the call override and still
                reject a third argument on the estimate method.
              </p>
              <p>
                Check yours before you build on it. Send the request above, or
                any{" "}
                <code className="font-mono text-[0.92em]">eth_estimateGas</code>{" "}
                with a small{" "}
                <code className="font-mono text-[0.92em]">code</code> override on
                an address you control. A numeric gas result means the override
                was applied. An error about an unexpected parameter or too many
                arguments means this provider will not run the technique. Fall
                back to a signed estimate, or to a different endpoint, when that
                happens.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How do you estimate gas before a user signs?
              </h2>
              <p>
                <ExternalLink href={EIP_4337}>ERC-4337</ExternalLink> bundlers
                already do this.{" "}
                <code className="font-mono text-[0.92em]">
                  eth_estimateUserOperationGas
                </code>{" "}
                cannot run account validation if the signature field is empty,
                because validation reverts. The usual request is a dummy
                signature, which SDKs often call a stub signature: the right
                length, meaningless contents, enough for the simulation to get
                past the check and measure the real call.
              </p>
              <p>
                A delegated execution has the same shape one layer down.{" "}
                <ExternalLink href={ERC_7710}>
                  <code className="font-mono text-[0.92em]">
                    DelegationManager.redeemDelegations
                  </code>
                </ExternalLink>{" "}
                validates the delegation before it runs any of the calls inside
                it. The check depends on the delegator&apos;s code:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  No code: the manager recovers an EOA signature over the
                  delegation hash. A missing or zero signature reverts here.
                </li>
                <li>
                  Any code: the manager calls{" "}
                  <ExternalLink href={ERC_1271}>
                    <code className="font-mono text-[0.92em]">
                      isValidSignature
                    </code>
                  </ExternalLink>{" "}
                  on the account (ERC-1271) and expects the magic value{" "}
                  <code className="font-mono text-[0.92em]">0x1626ba7e</code>.
                </li>
              </ul>
              <p>
                The opening is the{" "}
                <code className="font-mono text-[0.92em]">code</code> field. For
                the length of one estimate, tell the node the delegator is a
                contract. Point that code at a stand-in which accepts the
                placeholder the way a real account accepts a valid ERC-1271
                signature, then performs the same single call the manager would
                have performed. The signature check passes. The gas you get back
                is the gas of the redemption, the enforcers, and the user&apos;s
                calldata.
              </p>
              <p>
                The stand-in exists only inside that RPC call. It is not the
                account&apos;s on-chain code, and it is not an{" "}
                <ExternalLink href={EIP_7702}>EIP-7702</ExternalLink> delegation.
                A real 7702 account stores a short designator that points at an
                implementation. The override plants bytecode directly at the
                address, which is enough, because the manager only asks whether
                code length is zero.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Why did 1Shot need this?
              </h2>
              <p>
                A 1Shot transaction pays the relayer with a stablecoin transfer
                inside the same delegated call as the user&apos;s work. The
                amount is part of the calldata the user signs. The delegation is
                scoped to that exact call, so a later change to the fee means a
                later signature.
              </p>
              <UnsignedEstimateFlowDiagram />
              <p>Two signatures:</p>
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  Read a fee from the fee table, before any simulation of this
                  call.
                </li>
                <li>Ask the user to sign a delegation for that guess.</li>
                <li>
                  Simulate the signed bundle. The measured fee is different, so
                  the signed calldata no longer matches.
                </li>
                <li>Ask the user to sign again.</li>
              </ol>
              <p>One signature:</p>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Estimate with a zero signature.</li>
                <li>
                  Show{" "}
                  <code className="font-mono text-[0.92em]">
                    requiredPaymentAmount
                  </code>
                  .
                </li>
                <li>The user signs once, for that amount.</li>
                <li>
                  Send with the real signature and{" "}
                  <code className="font-mono text-[0.92em]">context</code>.
                </li>
              </ol>
              <p>
                On a passkey wallet that second prompt is expensive. It looks
                like the product changed its mind. Quoting the real gas first,
                then asking for one signature, is the flow the{" "}
                <Link href={WALLET_PAGE} className={linkClass}>
                  1Shot Wallet
                </Link>{" "}
                uses for sends, bridges, and account activation.
              </p>
              <p>
                For the wider product frame (who pays, and how a stablecoin fee
                replaces a native gas token), see{" "}
                <Link href={GAS_ABSTRACTION_POST} className={linkClass}>
                  gas abstraction for stablecoin products
                </Link>
                .
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How does the 1Shot relayer quote an unsigned delegation?
              </h2>
              <p>
                Use the same method as a signed quote,{" "}
                <Link href={GAS_QUICKSTART} className={linkClass}>
                  <code className="font-mono text-[0.92em]">
                    relayer_estimate7710Transaction
                  </code>
                </Link>{" "}
                (or{" "}
                <code className="font-mono text-[0.92em]">
                  relayer_estimate7710TransactionMultichain
                </code>
                ). Build the bundle you are about to ask the user to sign: the
                caveats, the salt, the delegate, the user&apos;s call, and a fee
                transfer to the relayer&apos;s fee collector. You do not know the
                fee yet, so put a seed amount in that transfer, at least the
                relayer&apos;s minimum fee. Replace{" "}
                <code className="font-mono text-[0.92em]">signature</code> with
                65 zero bytes:
              </p>
              <CodeBlock>{ZERO_SIGNATURE_65}</CodeBlock>
              <p>
                That length is a valid ECDSA signature, so the simulated check
                still runs{" "}
                <code className="font-mono text-[0.92em]">ecrecover</code> and
                the quote includes that gas. The relayer also accepts an empty
                signature and a 32-byte zero. Both skip the precompile, and both
                come in low. Use the 65-byte value.
              </p>
              <CodeBlock>{RELAYER_ESTIMATE_REQUEST}</CodeBlock>
              <p>
                For that estimate only, the relayer asks the node to place
                stand-in code at each delegator whose signature is the
                placeholder. The stand-in accepts it, then runs the single call.
                Caveat enforcers run. The fee transfer runs. The user&apos;s
                calldata runs. Token balances are the balances on chain. If the
                account cannot fund the call, the estimate fails, which is what
                you want on screen.
              </p>
              <p>
                Every delegation in the request has to use the same mode. A chain
                that mixes a zero signature with a real one is rejected, and so
                is a batch that mixes the two.
              </p>
              <p>
                A successful result has the fields you need to show a fee and
                later lock it:
              </p>
              <CodeBlock>{RELAYER_ESTIMATE_RESULT}</CodeBlock>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <code className="font-mono text-[0.92em]">gasUsed</code> is gas
                  units per chain id.
                </li>
                <li>
                  <code className="font-mono text-[0.92em]">
                    requiredPaymentAmount
                  </code>{" "}
                  is the fee in the payment token&apos;s smallest units. This is
                  the number to show.
                </li>
                <li>
                  <code className="font-mono text-[0.92em]">context</code> is a
                  signed price quote. Pass it back as{" "}
                  <code className="font-mono text-[0.92em]">params.context</code>{" "}
                  on{" "}
                  <code className="font-mono text-[0.92em]">
                    relayer_send7710Transaction
                  </code>{" "}
                  to lock the quote.
                </li>
              </ul>
              <p>
                Before the prompt, set the fee transfer to{" "}
                <code className="font-mono text-[0.92em]">
                  requiredPaymentAmount
                </code>
                . Changing one amount inside ERC-20{" "}
                <code className="font-mono text-[0.92em]">transfer</code>{" "}
                calldata moves gas by a handful of units, not enough to change
                the fee. Then the user signs that delegation once.
              </p>
              <p>
                Send uses that payload with two changes from the estimate: the
                real delegation signature, and that{" "}
                <code className="font-mono text-[0.92em]">context</code>.{" "}
                <code className="font-mono text-[0.92em]">
                  relayer_send7710Transaction
                </code>{" "}
                rejects a zero signature. Omit{" "}
                <code className="font-mono text-[0.92em]">delegationSecret</code>{" "}
                on the estimate. The{" "}
                <Link href={RELAYER_SKILL} className={linkClass}>
                  public relayer skill
                </Link>{" "}
                has the full request and webhook notes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Does this work before the account is upgraded to EIP-7702?
              </h2>
              <p>
                Yes. The code override applies to an account that has no code on
                chain, so the quote does not wait for the upgrade transaction.
              </p>
              <p>
                A first upgrade still has a cost the simulation will not see,
                because an authorization with a placeholder signature cannot be
                executed. On the estimate, send{" "}
                <code className="font-mono text-[0.92em]">authorizationList</code>{" "}
                with the real{" "}
                <code className="font-mono text-[0.92em]">address</code>,{" "}
                <code className="font-mono text-[0.92em]">chainId</code>, and{" "}
                <code className="font-mono text-[0.92em]">nonce</code>, and set{" "}
                <code className="font-mono text-[0.92em]">r</code> and{" "}
                <code className="font-mono text-[0.92em]">s</code> to 32 zero
                bytes and{" "}
                <code className="font-mono text-[0.92em]">yParity</code> to{" "}
                <code className="font-mono text-[0.92em]">0</code>. The relayer
                leaves that tuple out of the simulation and, when the account
                has no delegation code yet, adds a fixed 40,100 gas. That is a
                deliberately conservative allowance:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  EIP-7702 charges 25,000 gas per authorization up front, and
                  refunds 12,500 of it when the account already exists.
                </li>
                <li>
                  Running code through a fresh delegation adds a cold account
                  access to load the implementation, 2,600 gas.
                </li>
                <li>
                  The remainder is headroom, so the first-time quote errs high
                  rather than low.
                </li>
              </ul>
              <p>
                If the account already has delegation code, that add-on is zero.
                Send still requires a real authorization signature. A placeholder
                authorization is only accepted on an estimate, and only when the
                delegations are placeholders too.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How accurate is an unsigned estimate?
              </h2>
              <p>
                On one measured bundle, a fee transfer plus two token transfers
                on Base Sepolia, the 65-byte placeholder quote landed about 1.8%
                under the same bundle with a real signature. A 32-byte zero on
                an earlier stand-in was about 5% low, because it skipped{" "}
                <code className="font-mono text-[0.92em]">ecrecover</code>.
              </p>
              <p>
                The gap is the stand-in versus the real account code, and an
                invalid recovery versus a valid one. It is not a skipped
                transfer. Treat the unsigned figure as the number to show before
                the prompt. When you need the value you will lock, estimate
                again with the real signature and send that{" "}
                <code className="font-mono text-[0.92em]">context</code>. Quote
                lifetime is short (on the order of 30 seconds), so a stale{" "}
                <code className="font-mono text-[0.92em]">context</code> is
                rejected at send.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Is it safe to accept a zero signature?
              </h2>
              <p>
                The override lives inside the estimate call. Nothing about it is
                broadcast.
              </p>
              <p>
                <code className="font-mono text-[0.92em]">
                  relayer_send7710Transaction
                </code>{" "}
                rejects zero delegation signatures and zero authorization
                signatures. A request that mixes zero and real signatures is
                rejected on the estimate as well. Enforcers still run during the
                quote, so the simulated call can only do what the delegation you
                are about to sign would allow. Faking a token balance would make
                the quote lie about whether the user can pay. These quotes use
                live balances.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                When will this technique not work?
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  The RPC provider does not accept a state override on{" "}
                  <code className="font-mono text-[0.92em]">eth_estimateGas</code>
                  . The probe in the provider section tells you that before you
                  ship the flow.
                </li>
                <li>
                  The account cannot fund the executions. The estimate reverts.
                  Show that as &ldquo;cannot quote this transfer,&rdquo; and do
                  not fall back to a guessed fee that will demand a second
                  signature.
                </li>
                <li>
                  The account implementation&apos;s gas profile is far from the
                  stand-in. The Base Sepolia measurement above is one bundle. If
                  your accounts differ, compare a signed estimate to an unsigned
                  one on your own calldata and decide whether the display quote
                  needs padding.
                </li>
              </ul>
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
                Quote the fee before the prompt
              </h2>
              <p className="text-slate-700">
                The public relayer accepts a 65-byte zero signature on{" "}
                <code className="font-mono text-[0.92em]">
                  relayer_estimate7710Transaction
                </code>
                . 1Shot Wallet uses that quote so a send, bridge, or account
                activation asks for one signature.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={GAS_QUICKSTART}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#239aaa] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d7f8d]"
                >
                  EIP-7710 quickstart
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
                  <ExternalLink href={GETH_STATE_OVERRIDE}>
                    Geth state override set
                  </ExternalLink>
                  {" and "}
                  <ExternalLink href={GETH_ESTIMATE_GAS}>
                    Geth eth_estimateGas
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={EIP_7702}>EIP-7702</ExternalLink>
                  {", "}
                  <ExternalLink href={ERC_7710}>ERC-7710</ExternalLink>
                  {", "}
                  <ExternalLink href={ERC_1271}>ERC-1271</ExternalLink>
                  {", "}
                  <ExternalLink href={EIP_4337}>ERC-4337</ExternalLink>
                </li>
                <li>
                  <Link href={GAS_QUICKSTART} className={linkClass}>
                    Gas abstraction quickstart (EIP-7710)
                  </Link>
                </li>
                <li>
                  <Link href={RELAYER_SKILL} className={linkClass}>
                    Public relayer skill
                  </Link>
                </li>
                <li>
                  <Link href={GAS_ABSTRACTION_POST} className={linkClass}>
                    Gas abstraction for stablecoin products
                  </Link>
                </li>
                <li>
                  <Link href={WALLET_PAGE} className={linkClass}>
                    1Shot Wallet
                  </Link>
                  {" and the "}
                  <Link href={GAS_RELAYER_PAGE} className={linkClass}>
                    1Shot Gas Relayer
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
