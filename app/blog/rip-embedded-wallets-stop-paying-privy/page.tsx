import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BlogByline } from "../../components/BlogByline";
import { Footer } from "../../components/Footer";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import { getPostBySlug } from "../../lib/blog";
import { pageMetaDescription } from "../../lib/meta-description";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";

const SLUG = "rip-embedded-wallets-stop-paying-privy";
const PATH = `/blog/${SLUG}`;
const PREVIEW_IMAGE = "/images/blog/RIP-Embedded-Wallets.jpg";
const SEO_DESCRIPTION =
  "Embedded wallets are obsolete in 2026. Learn how to replace Privy, Thirdweb, Turnkey, and Web3Auth with a non-custodial WebAuthn PRF wallet built directly in the browser, with zero per-signature fees.";
const SEO_KEYWORDS = [
  "embedded wallets",
  "embedded wallet alternatives",
  "Privy alternative",
  "Thirdweb embedded wallet alternative",
  "Turnkey wallet pricing",
  "Web3Auth pricing",
  "WebAuthn PRF wallet",
  "passkey wallet",
  "non-custodial embedded wallet",
  "browser wallet infrastructure",
  "EIP-7702 wallet",
  "EIP-4337 gas overhead",
];
const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: { absolute: `${postMeta.title} | 1Shot API Blog` },
      description: META_DESCRIPTION,
      keywords: SEO_KEYWORDS,
      category: "Embedded wallets",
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
        title: postMeta.title,
        description: META_DESCRIPTION,
        url: absoluteUrl(PATH),
        type: "article",
        publishedTime: postMeta.date,
        modifiedTime: postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.category,
        tags: SEO_KEYWORDS,
        images: [
          { url: PREVIEW_IMAGE, width: 1200, height: 630, alt: postMeta.title },
        ],
      },
      twitter: {
        ...TWITTER_CARD_BASE,
        title: postMeta.title,
        description: META_DESCRIPTION,
        images: [{ url: PREVIEW_IMAGE, alt: postMeta.title }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

export default function RipEmbeddedWalletsBlogPage() {
  const post = getPostBySlug(SLUG);
  if (!post) notFound();

  const articleJsonLd = {
    "@type": "BlogPosting",
    headline: post.title,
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
    image: [absoluteUrl(PREVIEW_IMAGE)],
    mainEntityOfPage: absoluteUrl(PATH),
    articleSection: post.category,
    about: [
      { "@type": "Thing", name: "Embedded wallets" },
      { "@type": "Thing", name: "WebAuthn PRF" },
      { "@type": "Thing", name: "Passkey wallets" },
      { "@type": "Thing", name: "Non-custodial wallet architecture" },
      { "@type": "Thing", name: "EIP-7702" },
      { "@type": "Thing", name: "EIP-4337" },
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
        name: post.title,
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
              src={PREVIEW_IMAGE}
              alt="Road toll booth with a sign that reads $0.10 per signature."
              className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
              loading="lazy"
            />
          </div>

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <p>
                There&apos;s a category of developer tooling that exists not
                because the underlying problem is hard, but because it was hard
                at a specific moment in time. The companies that sprung up to
                solve it never gave you a reason to notice when that moment
                passed.
              </p>
              <p>
                <Link
                  href="/blog/what-are-embedded-wallets"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  Embedded wallets
                </Link>{" "}
                are that category, and the moment passed in the summer of 2025.
              </p>
              <p>
                For sourced 2026 prices, see{" "}
                <Link
                  href="/blog/1shot-vs-privy"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  1Shot vs Privy
                </Link>{" "}
                and{" "}
                <Link
                  href="/blog/1shot-vs-turnkey"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  1Shot vs Turnkey
                </Link>
                . This piece is the argument; those are the comparisons.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The Pitch vs. The Reality
              </h2>
              <p>
                The pitch from Privy, Thirdweb, Turnkey, Web3Auth, and friends
                goes something like this: generating and securing a blockchain
                private key on behalf of your users without seed phrases or
                browser extensions is genuinely complex infrastructure. Trust us
                to handle it, and we&apos;ll charge you accordingly.
              </p>
              <p>That framing was reasonable in 2022. It&apos;s not anymore.</p>
              <p>
                What these products are fundamentally doing is generating a
                private key and storing it somewhere the user can access it
                after authenticating. The hard part was always the
                authentication, secure storage, onchain smart wallet deployment
                and P256 signature verifications. As of the summer of 2025,
                every major browser and mobile operating system handles that
                natively, for free, using a W3C standard called{" "}
                <a
                  href="https://github.com/w3c/webauthn/blob/main/explainers/prf-extension.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  WebAuthn PRF
                </a>
                .
              </p>
              <p>
                You are paying Privy $500 a month for a wrapper around something
                your users&apos; devices already do well.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What You&apos;re Actually Paying
              </h2>
              <p>
                Let&apos;s be specific, because the pricing deserves scrutiny:
              </p>
              <ul className="list-disc pl-6 space-y-3 marker:text-[#239aaa]">
                <li>
                  <strong className="text-slate-900">
                    <a
                      href="https://www.privy.io/pricing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                    >
                      Privy
                    </a>
                  </strong>{" "}
                  — free for 500 users, $300/month for up to 2,499, $500/month
                  for up to 10,000. Enterprise accounts pay $0.001 per wallet
                  signature on top of that.
                </li>
                <li>
                  <strong className="text-slate-900">
                    <a
                      href="https://thirdweb.com/pricing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                    >
                      Thirdweb
                    </a>
                  </strong>{" "}
                  — $100–$1,500/month for the server wallet platform, then
                  $0.0015–$0.01 per user wallet depending on volume.
                </li>
                <li>
                  <strong className="text-slate-900">
                    <a
                      href="https://www.turnkey.com/pricing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                    >
                      Turnkey
                    </a>
                  </strong>{" "}
                  — $0.10 per signature on the variable plan; $0.05 per
                  signature on the $99/month plan.
                </li>
                <li>
                  <strong className="text-slate-900">
                    <a
                      href="https://www.coinbase.com/developer-platform/pricing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                    >
                      Coinbase Developer Platform
                    </a>
                  </strong>{" "}
                  — $0.005 per wallet operation.
                </li>
                <li>
                  <strong className="text-slate-900">
                    <a
                      href="https://web3auth.io/pricing.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                    >
                      Web3Auth
                    </a>
                  </strong>{" "}
                  — $69/month for 3,000 MAUs, $0.045 per MAU over that;
                  $399/month for 10,000 MAUs.
                </li>
              </ul>
              <p>
                1Shot prices are on the{" "}
                <Link
                  href="/pricing"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  pricing page
                </Link>
                .
              </p>
              <p>
                The fees add up fast. But the money isn&apos;t even the most
                insidious part. Every one of these vendors requires a business
                account which means another vendor relationship, another set of
                team permissions, another API key to rotate and secure before
                you can let Cursor or Claude Code build your onchain feature.
                For smaller teams, that&apos;s real overhead at exactly the
                stage when resources are tightest.
              </p>
              <p>
                And then there&apos;s the technical debt baked into the
                architecture. Many of these products are built on EIP-4337, a
                smart wallet standard that carries at least 2x the gas overhead
                per transaction compared to the newer EIP-7702 smart account
                approach. You'll need to pre-fund a 4337 paymaster before a
                single user can transact. So in addition to paying the embedded
                wallet vendor you are also paying extra on every transaction,
                forever, and your users are locked into their specific smart
                wallet implementation. Not very web3 for products that claim to
                be.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What Changed: WebAuthn PRF
              </h2>
              <div className="flex justify-center">
                <div className="origin-top scale-[0.67] -mb-[174px]">
                  <div className="w-[704px] rounded-[28px] border border-slate-700 bg-[#191b1f] text-slate-100 shadow-[0_20px_50px_rgba(2,6,23,0.45)] p-5 sm:p-7">
                    <div className="flex items-center gap-2.5 text-slate-200 mb-5">
                      <span className="relative inline-flex h-7 w-7 items-center justify-center">
                        <span
                          aria-hidden
                          className="absolute inset-0 rounded-full"
                          style={{
                            background:
                              "conic-gradient(#4285F4 0deg 92deg, #34A853 92deg 182deg, #FBBC05 182deg 260deg, #EA4335 260deg 360deg)",
                          }}
                        />
                        <span
                          aria-hidden
                          className="absolute inset-[4px] rounded-full bg-[#191b1f]"
                        />
                        <span
                          aria-hidden
                          className="absolute right-[2px] h-[4px] w-[9px] rounded-sm bg-[#4285F4]"
                        />
                      </span>
                      <span className="text-sm sm:text-base font-semibold">
                        Google Password Manager
                      </span>
                    </div>

                    <p className="font-headline text-2xl sm:text-3xl font-semibold leading-tight text-white">
                      Use a saved passkey for 1shotapi.com
                    </p>
                    <p className="mt-2 text-base sm:text-lg text-slate-200">
                      1shotapi.com wants to verify it&apos;s you
                    </p>

                    <div className="mt-7 flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-200">
                        <Icon name="person" className="text-[18px]" />
                      </span>
                      <div>
                        <p className="text-lg sm:text-xl font-semibold text-white leading-tight">
                          Alice
                        </p>
                        <p className="text-lg sm:text-xl text-slate-200 leading-tight mt-1">
                          Passkey
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col items-center">
                      <span className="inline-flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#9b1f44] bg-[#2b1520] text-[#d8446e]">
                        <Icon
                          name="fingerprint"
                          className="block leading-none"
                          style={{ fontSize: 88, lineHeight: 1 }}
                        />
                      </span>
                      <p className="mt-4 text-2xl font-semibold text-slate-100">
                        Touch ID to continue
                      </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
                      <button
                        type="button"
                        className="rounded-full border-2 border-[#0c6bb8] bg-transparent px-6 py-3 text-xl font-semibold text-[#89c2ff]"
                      >
                        Use a different passkey
                      </button>
                      <button
                        type="button"
                        className="rounded-full border border-[#0a4f86] bg-[#0a5e9f] px-8 py-3 text-xl font-semibold text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <p>
                The W3C proposed the PRF extension to the WebAuthn specification
                in{" "}
                <a
                  href="https://github.com/w3c/webauthn/wiki/Explainer:-PRF-extension/_history"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  January 2023
                </a>
                . By summer 2025, Chrome, Safari, Firefox, and Edge all{" "}
                <a
                  href="https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API/WebAuthn_extensions#browser_compatibility"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  shipped support
                </a>
                . iOS and Android followed.
              </p>
              <p>
                Note the timing: nearly every embedded wallet product on the
                market was designed before this proposal existed.
              </p>
              <p>
                The PRF extension lets a website ask a WebAuthn authenticator (a
                passkey, Face ID, Touch ID, or a hardware security key) to
                produce a deterministic cryptographic output tied to a specific
                credential. That output is suitable for use as a private key
                seed. Specifically, it can generate secp256k1 keys for EVM and
                Bitcoin networks, or Ed25519 keys for Solana.
              </p>
              <p>
                What that means in plain terms: your user&apos;s browser can now
                deterministically derive a real blockchain private key, secured
                by the same biometric or passkey they use to log into everything
                else. The key never leaves the browser. There&apos;s no
                third-party infrastructure involved. No one is charging you
                $0.10 every time your user signs a transaction or SIWE message.
              </p>
              <p>
                The PRF extension also doesn&apos;t change WebAuthn&apos;s
                privacy properties, and it cannot be phished or triggered
                silently as it requires the same user gesture as any other
                WebAuthn ceremony. There is no workaround or a hack as it uses a
                first-class W3C standard for its intended purpose.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How to Actually Build It
              </h2>
              <div className="overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <div className="min-w-[720px] bg-slate-50/60 rounded-3xl border border-slate-100 p-6 md:p-8">
                  <div className="grid grid-cols-4 gap-3 mb-5">
                    {["User", "Parent App", "Wallet Iframe", "Server"].map(
                      (lane, i) => (
                        <div
                          key={lane}
                          className={`rounded-xl px-3 py-2.5 text-center text-xs md:text-sm font-headline font-semibold ${
                            i === 2
                              ? "bg-[#239aaa] text-white"
                              : "bg-white border border-slate-200 text-slate-800"
                          }`}
                        >
                          {lane}
                        </div>
                      ),
                    )}
                  </div>

                  <ol className="relative grid grid-cols-4 gap-x-3 gap-y-2">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        aria-hidden
                        className="absolute top-0 bottom-0"
                        style={{
                          left: `calc(${(i + 0.5) * 25}% - 1px)`,
                          width: 2,
                          background:
                            "repeating-linear-gradient(to bottom, #e2e8f0 0 6px, transparent 6px 12px)",
                        }}
                      />
                    ))}

                    {[
                      { from: 0, to: 1, label: "Click sign-in" },
                      { from: 1, to: 3, label: "Request options" },
                      {
                        from: 3,
                        to: 1,
                        label: "Challenge + PRF salt",
                        tone: "reply" as const,
                      },
                      { from: 1, to: 2, label: "signIn(username)" },
                      { from: 2, to: 0, label: "Face ID / PIN prompt" },
                      {
                        from: 0,
                        to: 2,
                        label: "Biometric OK",
                        tone: "reply" as const,
                      },
                      { from: 2, to: 2, label: "HKDF → secp256k1" },
                      { from: 2, to: 3, label: "Auth response" },
                      {
                        from: 3,
                        to: 2,
                        label: "Session",
                        tone: "reply" as const,
                      },
                      {
                        from: 2,
                        to: 1,
                        label: "Ready · address only",
                        tone: "reply" as const,
                      },
                    ].map((message, i) => (
                      <SequenceMessage key={i} msg={message} />
                    ))}
                  </ol>
                </div>
              </div>
              <p>
                Knowing PRF exists is one thing. Doing it right requires
                thinking through a few details — which is exactly what
                we&apos;ve done at 1Shot.
              </p>
              <p>
                The pattern that works best: host the passkey credential on a
                dedicated subdomain of your app, and serve the wallet logic from
                an iframe embedded in your product. This approach gives you the
                optionality to allow your iframe wallet to be embedded in other
                sites so your users can benefit from interoperability and your
                app can benefit from network effects.
              </p>
              <p>
                This is the same architecture payment processors like PayPal,
                Block and Stripe use for their embedded payment wallets on
                traditional rails. The iframe handles credential creation and
                key re-derivation via assertion, and because it runs in an
                isolated JavaScript context, the derived key in memory is
                protected from any other scripts running on the parent page.
                Your app communicates with the wallet via a{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  postMessage
                </code>{" "}
                interface.
              </p>
              <p>
                You can implement the full EIP-1193 connector interface or
                EIP-7715 permissions, so the wallet works out of the box with
                standard web3 libraries like Ethers, viem, or MetaMask&apos;s
                smart account kit. The key persists in iframe memory for the
                page session, so users authenticate once with their passkey and
                are done — no re-prompting per transaction.
              </p>
              <p>
                When you&apos;re ready for smart account features like batch
                transactions or gas sponsorship, you upgrade to EIP-7702 instead
                of legacy 4337. Roughly half the gas overhead. No vendor
                required.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The Recovery Question
              </h2>
              <div className="overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <div className="min-w-[720px] bg-slate-50/60 rounded-3xl border border-slate-100 p-6 md:p-8">
                  <div className="grid grid-cols-4 gap-3 mb-5">
                    {["User", "Parent App", "Wallet Iframe", "Server"].map(
                      (lane, i) => (
                        <div
                          key={lane}
                          className={`rounded-xl px-3 py-2.5 text-center text-xs md:text-sm font-headline font-semibold ${
                            i === 2
                              ? "bg-[#239aaa] text-white"
                              : "bg-white border border-slate-200 text-slate-800"
                          }`}
                        >
                          {lane}
                        </div>
                      ),
                    )}
                  </div>

                  <ol className="relative grid grid-cols-4 gap-x-3 gap-y-2">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        aria-hidden
                        className="absolute top-0 bottom-0"
                        style={{
                          left: `calc(${(i + 0.5) * 25}% - 1px)`,
                          width: 2,
                          background:
                            "repeating-linear-gradient(to bottom, #e2e8f0 0 6px, transparent 6px 12px)",
                        }}
                      />
                    ))}

                    {[
                      { from: 0, to: 1, label: "Click recover wallet" },
                      { from: 1, to: 2, label: "recoverWallet(uuid)" },
                      { from: 2, to: 3, label: "Get encrypted key blob" },
                      {
                        from: 3,
                        to: 2,
                        label: "Ciphertext + metadata",
                        tone: "reply" as const,
                      },
                      { from: 2, to: 0, label: "Enter recovery phrase" },
                      {
                        from: 0,
                        to: 2,
                        label: "Recovery phrase submitted",
                        tone: "reply" as const,
                      },
                      { from: 2, to: 2, label: "Decrypt key in iframe memory" },
                      { from: 2, to: 0, label: "Create new passkey prompt" },
                      {
                        from: 0,
                        to: 2,
                        label: "Biometric OK",
                        tone: "reply" as const,
                      },
                      { from: 2, to: 3, label: "Bind new credential" },
                      {
                        from: 3,
                        to: 2,
                        label: "Recovery session",
                        tone: "reply" as const,
                      },
                      {
                        from: 2,
                        to: 1,
                        label: "Wallet restored · address ready",
                        tone: "reply" as const,
                      },
                    ].map((message, i) => (
                      <SequenceMessage key={i} msg={message} />
                    ))}
                  </ol>
                </div>
              </div>
              <p>The obvious objection: what if a user loses their passkey?</p>
              <p>
                It&apos;s a real risk, and anyone selling you a PRF-based wallet
                without a recovery strategy is cutting corners. Here&apos;s the
                answer that doesn&apos;t require handing user keys to a third
                party:
              </p>
              <p>
                The wallet iframe encrypts the derived key client-side using
                browser-native cryptographic APIs, pairs it with a UUID assigned
                to your user, and your application stores the encrypted blob in
                your own database. If a user loses their passkey, they supply
                their UUID — the iframe decrypts the key in their new session.
                Your server stores something it can never decrypt. You remain
                fully non-custodial.
              </p>
              <p>
                We&apos;ve implemented this in production in{" "}
                <a
                  href="https://1shotpay.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#239aaa] hover:underline"
                >
                  1ShotPay
                </a>{" "}
                — you can see it working yourself.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What You Actually Own
              </h2>
              <p>
                With a third-party embedded wallet vendor, you own an
                integration. When they change their pricing, and they will, your
                options are renegotiate or rebuild. When they get acquired, you
                wait and see what the new owners decide. When they deprecate an
                API version, you scramble.
              </p>
              <p>
                With a PRF wallet, you own the source code. Your wallet is an
                implementation of a W3C standard, running on cryptographic APIs
                that ship in every browser and mobile OS. There are no per-user
                fees because there&apos;s no third party touching your
                users&apos; keys. There are no per-signature fees because
                signing happens locally. User credentials are secured by Chrome,
                Safari, iOS, and Android — software that already protects
                credentials for billions of people.
              </p>
              <p>
                The technical moat that justified these vendors&apos; pricing no
                longer exists. The question is just whether you know it yet.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Get Started
              </h2>
              <p>
                The 1Shot team has packaged this entire implementation pattern
                into an open-source WebAuthn PRF skill at{" "}
                <Link
                  href="/solutions/1shot-wallet"
                  className="font-semibold text-[#239aaa] hover:underline"
                >
                  1shotapi.com/solutions/1shot-wallet
                </Link>
                . It covers credential creation, key derivation, corner-cases
                and environment detection, the iframe isolation pattern, the
                recovery flow, and EIP-1193 connector integration — in enough
                detail that a modern coding agent can implement it end-to-end in
                one or two prompts.
              </p>
              <p>
                Zero third-party dependencies. No business account. No
                per-signature fees. No per-user fees.
              </p>
              <p>
                The infrastructure for doing embedded wallets right is already
                in your users&apos; browsers. You just have to use it.
              </p>
              <p>
                Related:{" "}
                <Link
                  href="/blog/stablecoin-onboarding-conversion"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  why stablecoin onboarding loses most users before the first
                  transaction
                </Link>
                , and{" "}
                <Link
                  href="/blog/1shot-vs-privy"
                  className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 transition-colors hover:text-[#0a5e9f]"
                >
                  1Shot vs Privy: pricing, custody and lock-in
                </Link>
                .
              </p>
            </section>

            <p className="pt-2 border-t border-slate-100 text-slate-800 font-medium">
              Ready to ship a PRF-based wallet without vendor lock-in?{" "}
              <Link
                href="/solutions/1shot-wallet"
                className="text-[#239aaa] font-semibold hover:underline inline-flex items-center gap-0.5"
              >
                Explore the WebAuthn PRF wallet skill
                <span aria-hidden> →</span>
              </Link>
            </p>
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

function SequenceMessage({
  msg,
}: {
  msg: { from: number; to: number; label: string; tone?: "reply" };
}) {
  const { from, to, label, tone } = msg;
  const min = Math.min(from, to);
  const span = Math.abs(to - from) + 1;
  const self = from === to;
  const reply = tone === "reply";

  return (
    <li
      className="relative z-10"
      style={{ gridColumnStart: min + 1, gridColumnEnd: `span ${span}` }}
    >
      <div
        className={`relative flex items-center gap-2 rounded-lg px-3 py-2 shadow-sm border text-[11px] md:text-xs font-semibold ${
          self
            ? "bg-cyan-50/80 border-cyan-200 text-[#1d7f8d] italic"
            : reply
              ? "bg-white border-slate-200 text-slate-700"
              : "bg-[#239aaa] text-white border-[#239aaa]"
        }`}
      >
        {!self ? (
          <Icon
            name={
              from > to ? "arrow_back" : reply ? "arrow_back" : "arrow_forward"
            }
            className={`text-[14px] shrink-0 ${
              reply ? "text-slate-400" : "text-white/80"
            } ${from > to && !reply ? "text-white/80" : ""}`}
          />
        ) : (
          <Icon
            name="autorenew"
            className="text-[#239aaa] text-[14px] shrink-0"
          />
        )}
        <span className="truncate">{label}</span>
      </div>
    </li>
  );
}
