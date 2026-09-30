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
  WHAT_IS_A_SELF_CUSTODIAL_WALLET_SLUG,
} from "../../lib/blog/what-is-a-self-custodial-wallet-markdown";
import { getPostBySlug } from "../../lib/blog";
import { pageMetaDescription } from "../../lib/meta-description";

const SLUG = WHAT_IS_A_SELF_CUSTODIAL_WALLET_SLUG;
const PATH = `/blog/${SLUG}`;
const WALLET_PAGE = "/solutions/1shot-wallet";
const EMBEDDED_WALLETS_POST = "/blog/what-are-embedded-wallets";
const WHO_CONTROLS_POST = "/blog/who-actually-controls-an-embedded-wallet";
const SEO_TITLE = `${SEO_TITLE_TAG} | 1Shot`;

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

export default function WhatIsASelfCustodialWalletBlogPage() {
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
      { "@type": "Thing", name: "Self-custody" },
      { "@type": "Thing", name: "Self-custodial wallet" },
      { "@type": "Thing", name: "Private key" },
      { "@type": "Thing", name: "Seed phrase" },
      { "@type": "Thing", name: "Hardware wallet" },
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
              src={OG_IMAGE}
              alt={OG_IMAGE_ALT}
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              fetchPriority="high"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What self-custody means
              </h2>
              <p>
                Self-custody has been a core cultural value of public blockchains
                since Bitcoin. The idea is simple:{" "}
                <strong>if you hold the keys, you control the assets</strong>.
                No bank, exchange, or wallet company should be able to freeze,
                seize, or move them without your approval.
              </p>
              <p>
                That idea is easy to state and historically hard to use. For more
                than a decade, self-custody meant generating a secret, storing it
                yourself, and never making a mistake. Hardware wallets raised the
                security bar. Browser extensions made everyday use possible. Both
                still asked ordinary people to become their own bank.
              </p>
              <p>
                This article explains what the term actually means, how a wallet
                differs from a key, and how the industry is trying to keep the
                property without the ritual.
              </p>
              <p>
                In wallet marketing, <em>self-custodial</em> and{" "}
                <em>non-custodial</em> usually describe the same thing: you hold
                the keys that authorize transactions. Neither label is proof on
                its own. What matters is who can produce a signature.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Assets live at addresses. Ownership is a signature.
              </h2>
              <p>
                On a public blockchain, assets do not sit in an account at a
                company. They sit at an <strong>address</strong> (sometimes called
                an <strong>account</strong>): a long public identifier derived
                from cryptography.
              </p>
              <p>
                Anyone can see the balance at that address. Anyone can send
                assets <em>to</em> it. Nobody can move assets <em>from</em> it
                unless they produce a valid <strong>digital signature</strong>.
              </p>
              <p>
                Concretely: anyone can send USDC to an address like{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.9em]">
                  0x7a3f...9c21
                </code>
                , and anyone can look up what it holds. Only whoever controls the
                matching private key can send those tokens back out.
              </p>
              <p>
                That signature is created with a <strong>private key</strong>: a
                secret number. The matching <strong>public key</strong> (and
                from it, the address) can be shared freely. The private key
                cannot.
              </p>
              <p>
                This is the whole model in one sentence:{" "}
                <strong>
                  the blockchain does not know who you are. It knows whether a
                  request was signed by the key that owns the address.
                </strong>
              </p>
              <p>A few implications follow:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  If you control the private key, you can authorize transfers,
                  contract calls, and other onchain actions.
                </li>
                <li>
                  If someone else obtains that key, they can do the same. The
                  chain cannot tell you apart.
                </li>
                <li>
                  If the key is lost and there is no backup or recovery path,
                  the assets are still onchain — and permanently unreachable.
                </li>
              </ul>
              <p>
                Self-custody is therefore a cryptographic fact about{" "}
                <strong>who can produce a signature</strong> rather than a legal
                concept.
              </p>
              <p>
                The alternative is custody. When you hold assets on an exchange
                or a custodial app, the company holds the keys and your balance
                is an entry in its ledger. It can freeze the account, block a
                withdrawal, or lose the assets in a bankruptcy. It can also reset
                your password when you forget it. Self-custody removes that
                intermediary, and with it the safety net.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                A wallet is not your keys
              </h2>
              <p>
                People say &ldquo;my wallet&rdquo; the way they say &ldquo;my
                bank account.&rdquo; That hides an important distinction.
              </p>
              <p>
                <strong>Your keys are the secret.</strong> They can be written
                as a raw private key, a seed phrase (usually 12 or 24 words that
                encode the randomness needed to regenerate many keys), or
                material sealed inside a device or passkey.
              </p>
              <p>
                <strong>
                  A wallet is the software or hardware that holds or uses that
                  secret
                </strong>{" "}
                and produces signatures when an application asks for them.
                MetaMask, Rabby, Trust Wallet, Ledger, Trezor, and an{" "}
                <Link href={WALLET_PAGE} className={linkClass}>
                  in-app embedded wallet
                </Link>{" "}
                are all wallets. None of them <em>is</em> the
                key.
              </p>
              <p>
                That distinction is why self-custody has a second meaning besides
                &ldquo;nobody else can move my funds&rdquo;:
              </p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  <strong>Control.</strong> Only the person who can produce
                  signatures can move the assets.
                </li>
                <li>
                  <strong>Portability.</strong> You are not locked into one
                  vendor&apos;s app. You should be able to take the same key
                  material into other wallet software and keep the same address.
                </li>
              </ol>
              <p>
                If you can export a seed phrase or private key and import it
                elsewhere, the wallet was a <em>container</em>. If leaving the
                app means losing the account, you had a product login, not
                self-custody.
              </p>
              <p>
                Most self-custodial wallets let you{" "}
                <strong>bring your own account</strong> by entering a private key
                or seed phrase, and they will <strong>generate a fresh key</strong>{" "}
                if you do not have one yet. Generation is convenience. Import and
                export are what make the account yours.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How a transaction actually happens
              </h2>
              <p>
                Self-custody is implemented with public-key cryptography.
              </p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  You decide to take an action: send tokens, approve a contract,
                  sign a message.
                </li>
                <li>
                  Wallet software on a phone, browser extension, hardware
                  device, or embedded web wallet uses your private key to{" "}
                  <strong>sign</strong> that request.
                </li>
                <li>The signed payload is broadcast to the network.</li>
                <li>
                  Nodes check the signature against the address. If it verifies,
                  consensus includes the transaction. If it does not, the network
                  rejects it.
                </li>
              </ol>
              <p>
                No intermediary needs to &ldquo;approve&rdquo; the transfer in the
                banking sense. The signature <em>is</em> the approval. That is
                why a compromised website, a malicious approval, or a leaked seed
                phrase is so dangerous: the chain will faithfully execute a valid
                signature even when the human was tricked.
              </p>
              <p>
                One category deserves special attention:{" "}
                <strong>token approvals</strong>. A signature is not always a
                one-time transfer. Many signatures grant a smart contract
                standing permission to spend a token on your behalf, sometimes
                with no cap and no expiry. A single careless approval can let a
                contract drain a balance weeks later, long after the user forgot
                about the transaction. Self-custody means those permissions are
                yours to grant and yours to revoke. It does not mean the wallet
                will stop you from granting a bad one.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Self-custody used to mean doing it yourself
              </h2>
              <p>
                For roughly the first decade of Bitcoin and the early years of
                Ethereum, self-custody meant the user generated a key and kept
                it safe with whatever software they could find or build. There
                was no consumer recovery flow, no familiar &ldquo;forgot
                password,&rdquo; and little room for error.
              </p>
              <p>Two jobs fell on the same person:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Do not lose the key.</strong> A forgotten password can
                  be reset. A forgotten seed phrase cannot.
                </li>
                <li>
                  <strong>Do not leak the key.</strong> Phishing sites, malware,
                  screenshots, cloud backups of seed phrases, and
                  &ldquo;support&rdquo; chats that ask you to &ldquo;verify&rdquo;
                  a phrase are all ways of handing someone else the ability to
                  sign.
                </li>
              </ul>
              <p>
                That combination selected for technically confident users. It
                also created a market for tools that moved the hard parts into
                specialized devices or friendlier apps — without (in the best
                case) taking the keys.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Hardware wallets vs software wallets
              </h2>
              <p>
                <strong>Hardware wallets</strong> (Ledger, Trezor, and similar
                devices) keep key material on a purpose-built device. Signing
                happens on the device; the computer or smartphone typically never
                sees the raw private key. That is a high-security design. The costs are
                real: you must buy and keep the device, understand its UX, and
                protect it physically. A stolen, unlocked, or PIN-compromised
                device is still a problem. A destroyed device without a backup
                seed is a lost account.
              </p>
              <p>
                <strong>Software wallets</strong> (MetaMask, Rabby, Trust Wallet,
                and many others) run either as an app on a smartphone or as an
                extension in a desktop browser. Both are easier to obtain and use
                day to day than a hardware device. Either way the user still has
                to install something before the first transaction, and the wallet
                inherits the security of the machine it runs on along with the
                habits of the person using it.
              </p>
              <p>
                Two recurring software-wallet problems are worth naming because
                they are not theoretical:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Cross-device friction.</strong> Mobile and desktop
                  often need a bridge, QR link, or WalletConnect session. That is
                  extra surface area and extra confusion.
                </li>
                <li>
                  <strong>Phishing.</strong> A site that looks like Uniswap,
                  OpenSea, or &ldquo;MetaMask support&rdquo; can ask the wallet
                  to sign a transaction or reveal a seed. The wallet will sign
                  what the user confirms. Self-custody does not protect you from
                  approving the wrong thing.
                </li>
              </ul>
              <p>
                Hardware wallets reduce some of those risks (especially seed
                extraction from a laptop). They do not remove the need to read
                what you are signing.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The new demand: self-custody that ordinary people can use
              </h2>
              <p>
                There is now both <strong>product demand</strong> and{" "}
                <strong>regulatory interest</strong> in making self-custody
                usable for people who will never memorize or bother to write down
                a 12-word phrase. Rules in several jurisdictions treat
                user-controlled wallets differently from custodial platforms, so
                whether a product actually holds user keys has become a
                compliance question and not only a design one.
              </p>
              <p>The pull is not &ldquo;make wallets slightly prettier.&rdquo; It is:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Onboard without a separate install and a lecture on backup
                  words.
                </li>
                <li>
                  Recover an account after a lost phone without calling a
                  custodian who can also freeze the account.
                </li>
                <li>
                  Stay hardened against phishing and malware as the user base
                  grows past crypto-native early adopters.
                </li>
              </ul>
              <p>
                Those goals conflict if you solve them the naive way: store the
                key on a company server and email a reset link. That is custody
                with extra steps. The industry&apos;s interesting work is trying
                to <strong>keep exclusive user control</strong> while changing{" "}
                <em>how</em> the user stores, uses, and recovers the secret.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How the industry is responding
              </h2>

              <h3 className="font-headline text-lg font-semibold text-slate-900 pt-2">
                Put the wallet where the user already is
              </h3>
              <p>
                <strong>Embedded wallets</strong> live inside the application that
                needs them: a checkout, a game, a neobank, a dapp. The user does
                not install MetaMask to finish a flow. From their point of view,
                they created an account. From the chain&apos;s point of view,
                there is still an address and a signature.
              </p>
              <p>
                Embedding solves distribution. It does not automatically solve
                self-custody. An in-app wallet can still be custodial, or
                &ldquo;non-custodial&rdquo; in name while signing only works
                through the vendor&apos;s cloud. The educational test stays the
                same: <strong>who can sign, and can the user leave with the same account?</strong>
              </p>
              <p>
                For the product category and those tradeoffs, see{" "}
                <Link href={EMBEDDED_WALLETS_POST} className={linkClass}>
                  Embedded wallets explained
                </Link>
                . For the operational test (does access survive the provider?),
                see{" "}
                <Link href={WHO_CONTROLS_POST} className={linkClass}>
                  Who actually controls an embedded wallet?
                </Link>
                .
              </p>

              <h3 className="font-headline text-lg font-semibold text-slate-900 pt-2">
                Recover without handing the whole key to a company
              </h3>
              <p>
                Classic self-custody failed many users at the backup step.{" "}
                <strong>Secret sharing</strong> (often associated with
                Shamir&apos;s Secret Sharing, and related designs used in MPC
                wallets) splits a secret into pieces. Any one piece is useless. A
                threshold of pieces can reconstruct the key.
              </p>
              <p>
                Typical consumer designs store shares in different places: the
                user&apos;s device, an encrypted cloud backup the user authorizes,
                a recovery contact, or a vendor who holds a share but not the
                whole key. Reconstruction should require{" "}
                <strong>the user&apos;s intent</strong> — not a support ticket
                that reconstitutes the key for a stranger who passed KYC on the
                user&apos;s email.
              </p>
              <p>
                This can be genuine self-custody: no single party can move funds.
                It can also slide into joint custody if the vendor&apos;s share
                plus the vendor&apos;s identity system is enough to sign.
                &ldquo;We split the key&rdquo; is not the test.{" "}
                <strong>Who can reassemble it, and when?</strong> is the test.
              </p>

              <h3 className="font-headline text-lg font-semibold text-slate-900 pt-2">
                Use platform credentials the user already understands
              </h3>
              <p>
                A parallel path uses <strong>passkeys</strong> and WebAuthn
                (including the{" "}
                <a
                  href="https://github.com/w3c/webauthn/blob/main/explainers/prf-extension.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  PRF extension
                </a>
                ) so the device&apos;s secure hardware participates in key
                derivation or unlocking. The user gets Face ID / fingerprint UX
                instead of a seed-phrase ceremony. Done well, the signing secret
                never sits in a vendor database. Done poorly, &ldquo;passkey
                login&rdquo; is only a front door to a hosted key.
              </p>
              <p>
                Passkeys also complicate the portability half of the definition.
                A passkey-derived wallet may never expose a seed phrase to write
                down, so portability has to come from somewhere else: the same
                passkey working across compatible applications, a documented
                derivation scheme, or an explicit export path. A wallet that
                removes the seed phrase should still be able to explain how a
                user leaves.
              </p>
              <p>
                This path is why embedded wallets and self-custody are no longer
                opposites. The remaining work is keeping{" "}
                <strong>portability and recovery</strong> as strong as the login
                UX.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                A short definition you can keep
              </h2>
              <p>
                <strong>
                  A self-custodial wallet is software or hardware that lets you
                  authorize blockchain transactions with keys you control — such
                  that nobody else can move the assets without your signature,
                  and you can take that control to other compatible wallet
                  software.
                </strong>
              </p>
              <p>
                Everything else is implementation: hardware vs software vs
                embedded, seed phrases vs secret shares vs passkeys. The label is
                earned by <strong>exclusive signing control plus the ability to leave</strong>.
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
                Learn more
              </h2>
              <p className="text-slate-700">
                For a deeper look at in-app wallets and how they can preserve
                self-custody, see our embedded wallet guides and product overview.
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
                  <Link href={WALLET_PAGE} className={linkClass}>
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
