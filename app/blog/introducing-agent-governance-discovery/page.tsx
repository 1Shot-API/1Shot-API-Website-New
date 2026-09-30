import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { JsonLd } from "../../components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import { getPostBySlug } from "../../lib/blog";
import { pageMetaDescription } from "../../lib/meta-description";

const SLUG = "introducing-agent-governance-discovery";
const PATH = `/blog/${SLUG}`;
const PREVIEW_IMAGE = SOCIAL_LINK_PREVIEW;

const AGD_REPO = "https://github.com/1Shot-API/Agent-Governance-Discovery";
const AGD_CORE_SPEC = `${AGD_REPO}/blob/main/docs/agd-core.md`;
const AGD_LINK_SPEC = `${AGD_REPO}/blob/main/docs/agd-link-relations.md`;
const AGD_SCHEMA = `${AGD_REPO}/blob/main/schemas/api-governance.schema.json`;
const AGD_EXAMPLES = `${AGD_REPO}/tree/main/examples`;
const AGD_REFERENCE = `${AGD_REPO}/tree/main/reference`;
const AGD_ROADMAP = `${AGD_REPO}/blob/main/docs/roadmap.md`;
const AGD_ISSUES = `${AGD_REPO}/issues`;
const AGD_PRS = `${AGD_REPO}/pulls`;

const SEO_DESCRIPTION =
  "Agent Governance Discovery (AGD) is an open spec for machine-readable governance metadata: Terms of Service, AUP, privacy, and operator contacts at /.well-known/api-governance and HTTP Link relations.";

const SEO_KEYWORDS = [
  "Agent Governance Discovery",
  "AGD",
  "MCP",
  "x402",
  "ERC-7710",
  "ERC-7715",
  "smart wallets",
  "gas abstraction",
  "relayer",
  "API governance",
  "machine-readable policies",
  "agentic web",
  "well-known",
  "RFC 8288",
  "OpenID Connect",
  "security.txt",
] as const;
const META_DESCRIPTION = pageMetaDescription(SEO_DESCRIPTION);

const AGD_JSON_EXAMPLE = `{
  "version": "1.0",

  "operator": {
    "name": "1Shot API, Inc.",
    "website": "https://1shotapi.com"
  },

  "termsOfService": "https://1shotapi.com/terms",
  "acceptableUsePolicy": "https://1shotapi.com/aup",
  "privacyPolicy": "https://1shotapi.com/privacy",
  "compliancePolicy": "https://1shotapi.com/compliance",

  "jurisdiction": "Delaware, USA",

  "contact": {
    "abuse": "abuse@1shotapi.com",
    "legal": "legal@1shotapi.com",
    "security": "security@1shotapi.com"
  }
}`;

const postMeta = getPostBySlug(SLUG);
export const metadata: Metadata = postMeta
  ? {
      title: {
        absolute:
          "Introducing Agent Governance Discovery (AGD) | 1Shot API Blog",
      },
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
        title:
          "Introducing Agent Governance Discovery (AGD): Machine-Readable Policy Discovery",
        description: META_DESCRIPTION,
        url: absoluteUrl(PATH),
        type: "article",
        publishedTime: postMeta.date,
        modifiedTime: postMeta.date,
        authors: postMeta.author ? [postMeta.author.name] : [SITE_NAME],
        section: postMeta.category,
        tags: [...SEO_KEYWORDS],
        images: [
          {
            url: absoluteUrl(PREVIEW_IMAGE),
            width: SOCIAL_LINK_PREVIEW_WIDTH,
            height: SOCIAL_LINK_PREVIEW_HEIGHT,
            alt: postMeta.title,
          },
        ],
      },
      twitter: {
        ...TWITTER_CARD_BASE,
        title:
          "Introducing Agent Governance Discovery (AGD): Machine-Readable Policy Discovery",
        description: META_DESCRIPTION,
        images: [{ url: absoluteUrl(PREVIEW_IMAGE), alt: postMeta.title }],
      },
    }
  : { title: "Not found", robots: { index: false, follow: false } };

function ArticleDivider() {
  return <hr className="border-slate-200 my-10 md:my-12" />;
}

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
      className="font-semibold text-[#239aaa] hover:underline break-all"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function Subheading({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-headline text-lg font-semibold text-slate-900">
      {children}
    </h3>
  );
}

export default function IntroducingAgdBlogPage() {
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
      ? { "@type": "Person", name: post.author.name, url: post.author.url }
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
      { "@type": "Thing", name: "Agent Governance Discovery" },
      { "@type": "Thing", name: "Machine-readable governance metadata" },
      { "@type": "Thing", name: "MCP" },
      { "@type": "Thing", name: "ERC-7710" },
      { "@type": "Thing", name: "x402" },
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
              Introducing Agent Governance Discovery (AGD): Machine-Readable
              Policy Discovery for the Agentic Web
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

          <div className="text-slate-700 leading-relaxed space-y-8 text-[15px] sm:text-base">
            <section className="space-y-4">
              <p>
                1Shot API operates several permissionless APIs in the Web3 and
                AI-agent ecosystem, including the{" "}
                <Link
                  href="/docs/api-reference/public-relayer"
                  className="font-semibold text-[#239aaa] hover:underline"
                >
                  1Shot Public Relayer
                </Link>
                , a gas abstraction service built around ERC-7710 and ERC-7715
                smart wallet delegations. These services are intentionally
                non-custodial. Users interact through wallets, SDKs, MCP
                servers, and autonomous agents. Many never visit a website. Many
                never read human-oriented documentation.
              </p>
              <p>
                That creates a problem nobody has solved well: how does an API
                tell an agent what its governance policies are?
              </p>
              <p>
                Today we are publishing Agent Governance Discovery (AGD), an
                open specification for machine-readable governance metadata. AGD
                defines a standardized way for APIs, relayers, MCP servers, and
                other autonomous-system endpoints to publish Terms of Service,
                Acceptable Use Policies, Privacy Policies, compliance
                information, and operator contact details in a format that
                software can discover and parse, without assuming a human ever
                opens a browser.
              </p>
              <p>
                This post explains why we built it, what problem it solves, and
                how it works. The full specification, JSON schema, examples, and
                reference implementations are available now in the public GitHub
                repository:{" "}
                <ExternalLink href={AGD_REPO}>
                  github.com/1Shot-API/Agent-Governance-Discovery
                </ExternalLink>
                .
              </p>
              <p>
                One framing point worth stating upfront: AGD is a policy
                discovery standard, not a policy enforcement mechanism. It does
                not define how services enforce terms, block abusive clients, or
                establish legal acceptance. It defines how autonomous software
                finds governance information in the first place. That
                distinction matters, and we will return to it throughout this
                post.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The old model assumes a browser
              </h2>
              <p>
                For decades, the implied interaction path for online services
                has looked like this:
              </p>
              <CodeBlock>
                {"Human → Browser → Website → Terms of Service page"}
              </CodeBlock>
              <p>
                Governance communication was designed around that path. Terms of
                Service live on marketing sites. Privacy policies are linked in
                footers. Acceptable use rules are buried in developer docs.
                Abuse contacts appear on{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  /contact
                </code>{" "}
                pages. Legal teams assume that somewhere in the flow, a human
                saw the policy, or at least that a human could have seen it.
              </p>
              <p>
                That model still works for many services. It breaks down when
                the primary consumer of your API is not a human with a browser,
                but software acting on a human&apos;s behalf.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The new model: Human → Agent → API
              </h2>
              <p>The interaction path is changing fast:</p>
              <CodeBlock>{"Human → Agent → API"}</CodeBlock>
              <p>Consider what this looks like in practice at 1Shot.</p>
              <p>
                A developer configures an AI agent with access to our MCP
                server. The agent discovers the 1Shot Public Relayer, constructs
                a delegated transaction through an ERC-7715 permission envelope,
                and submits it for gas abstraction. The human may have approved
                a high-level intent, such as &quot;swap these tokens&quot; or
                &quot;execute this contract call,&quot; but never visited{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  1shotapi.com
                </code>
                . They never scrolled through a Terms of Service page. They may
                not even know which relayer infrastructure executed the
                transaction.
              </p>
              <p>
                This is not an edge case. It is increasingly the default path
                for:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  AI agents invoking tools through MCP servers or direct HTTP
                  APIs
                </li>
                <li>
                  Smart wallets submitting UserOperations through gas
                  abstraction relayers
                </li>
                <li>
                  SDKs and libraries wrapping permissionless endpoints without
                  embedding policy URLs
                </li>
                <li>
                  x402-enabled APIs where payment and access happen
                  programmatically, with no login page or marketing site in the
                  loop
                </li>
                <li>
                  Autonomous software that selects services, routes requests,
                  and retries across providers without human intervention at
                  each step
                </li>
              </ul>
              <p>
                These clients share a common property: they are machines looking
                for machine interfaces. They expect JSON schemas, OpenAPI
                documents, MCP tool definitions, and{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  .well-known
                </code>{" "}
                discovery endpoints. They do not expect to scrape HTML footers
                for legal links.
              </p>
              <p>
                And yet governance information, the policies that define what a
                service allows, what it prohibits, who operates it, and how to
                report abuse, has no standardized machine-readable home.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What we learned operating the 1Shot Public Relayer
              </h2>
              <p>
                The 1Shot Public Relayer sits at an interesting intersection of
                Web3 infrastructure and agent-driven access patterns.
              </p>
              <p>
                It is permissionless. Smart wallet holders can delegate
                execution rights via ERC-7710/7715 and submit transactions for
                relay without creating an account, without KYC, and without
                visiting a dashboard. That is a feature. Non-custodial, open
                access is exactly what many agentic workflows need.
              </p>
              <p>
                But permissionless does not mean policy-free. Every relayer
                operator still has Terms of Service. Every API has acceptable
                use constraints, including rate limits, prohibited transaction
                types, and abuse reporting channels. Every service has a
                jurisdiction, an operator identity, and contact paths for legal
                and security inquiries.
              </p>
              <p>
                The gap is not that these policies do not exist. The gap is that
                there is no standard place for an agent to look for them.
              </p>
              <p>
                When an MCP-connected agent first encounters our relayer
                endpoint, what should it do?
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  Should it search our website for a Terms of Service link? Many
                  agents cannot browse websites reliably.
                </li>
                <li>
                  Should it look for a custom{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    X-Terms-Of-Service
                  </code>{" "}
                  header? That is not a standard, and every API vendor would
                  invent their own header name.
                </li>
                <li>
                  Should it assume governance metadata is embedded in OpenAPI or
                  MCP tool descriptions? Sometimes, inconsistently, maybe. But
                  there is no shared schema or discovery path.
                </li>
                <li>
                  Should it simply proceed without policy awareness? That is
                  what happens today, by default.
                </li>
              </ul>
              <p>
                We observed the same pattern across other services in our
                ecosystem: payment APIs, RPC providers, MCP servers, x402
                endpoints. Each operator solves governance communication ad hoc,
                if at all. Agents cannot interoperably discover policy metadata
                across providers. Framework authors cannot build generic
                &quot;check governance before use&quot; tooling because there is
                nothing generic to check against.
              </p>
              <p>
                This is an interoperability problem. And interoperability
                problems are what open specifications are for.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What exists today, and why it is not enough
              </h2>
              <p>
                Several existing standards solve adjacent problems. None solve
                this one.
              </p>
              <p>
                security.txt (RFC 9116) defines a well-known location for
                security contact information. It is excellent for vulnerability
                disclosure. It does not cover Terms of Service, acceptable use,
                privacy policy, or general operator governance metadata.
              </p>
              <p>
                OAuth Authorization Server Metadata (RFC 8414) and OpenID
                Connect Discovery define machine-readable metadata for
                authorization servers, including issuer URLs, JWKS endpoints,
                and supported scopes. They assume an OAuth/OIDC authentication
                context. Most permissionless APIs, relayers, and MCP servers are
                not OAuth authorization servers.
              </p>
              <p>
                WebFinger (RFC 7033) resolves identities to service links. It is
                identity-centric, not governance-centric.
              </p>
              <p>
                robots.txt communicates crawling policy to automated clients. It
                is a rare example of a machine-readable policy file designed for
                non-human consumers, but it covers web crawling, not service
                governance.
              </p>
              <p>
                OpenAPI and MCP tool metadata can embed arbitrary documentation,
                including links to policies. But there is no standard field, no
                standard relation name, and no standard discovery path that
                works across OpenAPI, MCP, raw HTTP APIs, and Web3 RPC endpoints
                alike.
              </p>
              <p>
                The result is a patchwork. Agents that want to be policy-aware
                must implement bespoke logic for every service they touch.
                Service operators who want to be policy-transparent must hope
                agents know where to look.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Introducing Agent Governance Discovery (AGD)
              </h2>
              <p>
                Agent Governance Discovery defines two complementary mechanisms
                for publishing governance metadata in a standardized,
                machine-readable format:
              </p>
              <ol className="list-decimal pl-6 space-y-3 marker:text-[#239aaa]">
                <li>
                  AGD Core, a{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    .well-known
                  </code>{" "}
                  discovery endpoint that returns a JSON governance document
                </li>
                <li>
                  AGD Link Relations, standardized HTTP{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    Link
                  </code>{" "}
                  header relation types for inline governance references on any
                  API response
                </li>
              </ol>
              <p>
                Together, these provide both explicit discovery (for onboarding
                and SDK initialization) and runtime discovery (for agents that
                encounter an API before they have performed explicit metadata
                lookup).
              </p>
              <p>AGD is designed for:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  API providers and relayers (like the 1Shot Public Relayer)
                </li>
                <li>MCP server operators</li>
                <li>x402-enabled payment APIs</li>
                <li>Wallet SDKs and agent frameworks (as consumers)</li>
                <li>
                  Any permissionless or programmatic service where the primary
                  client may never visit a website
                </li>
              </ul>
              <p>AGD is explicitly not designed to:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>Define the legal content of governance documents</li>
                <li>Enforce policy compliance</li>
                <li>
                  Block, rate-limit, or authenticate clients based on policy
                  acknowledgment
                </li>
                <li>Replace existing legal agreements or consent flows</li>
              </ul>
              <p>
                It solves discovery. What clients and operators do with
                discovered policy information is outside the scope of the
                specification.
              </p>
              <p>
                The draft specifications are published at{" "}
                <ExternalLink href={AGD_REPO}>
                  github.com/1Shot-API/Agent-Governance-Discovery
                </ExternalLink>
                .
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                AGD Core: the{" "}
                <code className="text-lg bg-slate-100 px-1.5 py-0.5 rounded font-mono">
                  /.well-known/api-governance
                </code>{" "}
                endpoint
              </h2>
              <p>
                AGD Core follows the established{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  .well-known
                </code>{" "}
                URI pattern defined in RFC 8615. This is the same pattern used
                by security.txt, OAuth metadata, and other discovery mechanisms
                that autonomous clients already know how to find.
              </p>
              <p>Every AGD-compliant service publishes a JSON document at:</p>
              <CodeBlock>{"/.well-known/api-governance"}</CodeBlock>
              <p>For the 1Shot Public Relayer, that would be:</p>
              <CodeBlock>
                {"https://relayer.1shotapi.com/.well-known/api-governance"}
              </CodeBlock>
              <p>
                A client, whether an agent, an SDK, or an MCP tool runner,
                performs a single GET request and receives structured governance
                metadata:
              </p>
              <CodeBlock>{AGD_JSON_EXAMPLE}</CodeBlock>

              <Subheading>Field design</Subheading>
              <p>The schema is intentionally simple:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    version
                  </code>{" "}
                  identifies the AGD Core specification version (currently{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    &quot;1.0&quot;
                  </code>
                  ).
                </li>
                <li>
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    operator
                  </code>{" "}
                  identifies who runs the service, including name and optional
                  website.
                </li>
                <li>
                  Governance document URLs (
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    termsOfService
                  </code>
                  ,{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    acceptableUsePolicy
                  </code>
                  ,{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    privacyPolicy
                  </code>
                  ,{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    compliancePolicy
                  </code>
                  ) are absolute HTTPS URLs pointing to the actual policy
                  documents. At least one must be present.
                </li>
                <li>
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    jurisdiction
                  </code>{" "}
                  is a human-readable string indicating governing law or
                  regulatory context.
                </li>
                <li>
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    contact
                  </code>{" "}
                  provides machine-readable paths for abuse, legal, privacy, and
                  security inquiries.
                </li>
              </ul>
              <p>
                The document URLs remain human-readable web pages or PDFs. AGD
                does not attempt to replace legal documents with JSON. It
                provides a map to them: a single, predictable location where an
                agent can find all governance references for a service.
              </p>

              <Subheading>Why .well-known?</Subheading>
              <p>
                Autonomous clients already probe{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  .well-known
                </code>{" "}
                paths. OAuth clients look for{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  /.well-known/openid-configuration
                </code>
                . Security researchers look for{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  /.well-known/security.txt
                </code>
                . Certificate transparency systems, WebAuthn deployments, and
                password managers all use the same pattern.
              </p>
              <p>
                By placing governance metadata at{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  /.well-known/api-governance
                </code>
                , AGD piggybacks on discovery behavior that infrastructure
                already supports. No new DNS records. No custom registration
                flows. No vendor-specific SDK required to find the endpoint.
              </p>

              <Subheading>Caching and availability</Subheading>
              <p>
                The endpoint returns{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  Content-Type: application/json; charset=utf-8
                </code>{" "}
                and should include cache headers (we recommend{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  Cache-Control: public, max-age=3600
                </code>
                ). Clients can cache governance metadata and refresh
                periodically.
              </p>
              <p>
                If the endpoint returns{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  404
                </code>
                , clients should treat that as &quot;no governance metadata
                published,&quot; not as an error that blocks operation. AGD is
                opt-in for operators and best-effort for clients.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                AGD Link Relations: governance metadata on every response
              </h2>
              <p>
                The{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  .well-known
                </code>{" "}
                endpoint covers explicit discovery. But agents do not always
                discover services through a deliberate onboarding step.
                Sometimes the first interaction is an API call that succeeds, or
                fails.
              </p>
              <p>
                An agent submits a transaction to a relayer and receives{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  429 Too Many Requests
                </code>
                . A wallet SDK hits an x402 payment endpoint and gets{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  402 Payment Required
                </code>
                . An MCP tool invocation returns{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  403 Forbidden
                </code>
                . In each case, the agent has already encountered the service
                before it thought to check{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  /.well-known/api-governance
                </code>
                .
              </p>
              <p>
                AGD Link Relations solves this with standardized HTTP{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  Link
                </code>{" "}
                headers on API responses, following RFC 8288 (Web Linking).
              </p>
              <CodeBlock>{`HTTP/1.1 200 OK
Content-Type: application/json
Link: <https://1shotapi.com/terms>; rel="terms-of-service"
Link: <https://1shotapi.com/aup>; rel="acceptable-use-policy"
Link: <https://1shotapi.com/privacy>; rel="privacy-policy"
Link: <https://relayer.1shotapi.com/.well-known/api-governance>; rel="api-governance"

{"status": "ok"}`}</CodeBlock>

              <Subheading>Defined relation types</Subheading>
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Relation
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Purpose
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        terms-of-service
                      </td>
                      <td className="px-4 py-3">Terms of Service document</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        acceptable-use-policy
                      </td>
                      <td className="px-4 py-3">Acceptable Use Policy</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        privacy-policy
                      </td>
                      <td className="px-4 py-3">Privacy Policy</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        compliance-policy
                      </td>
                      <td className="px-4 py-3">Compliance Policy</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">
                        api-governance
                      </td>
                      <td className="px-4 py-3">
                        Link to the AGD Core discovery endpoint
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Optional contact relations (
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  abuse-contact
                </code>
                ,{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  security-contact
                </code>
                ,{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  legal-contact
                </code>
                ) are also defined for cases where inline contact references are
                useful.
              </p>

              <Subheading>Why Link headers, not custom X- headers?</Subheading>
              <p>
                HTTP{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  Link
                </code>{" "}
                headers are a defined standard (RFC 8288). Parsers exist in
                every major HTTP library. CDNs, API gateways, and reverse
                proxies can inject or pass through Link headers without custom
                logic. Using standardized relation names instead of proprietary{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  X-Terms-Of-Service
                </code>{" "}
                headers means agents can write one parser and handle governance
                metadata from any AGD-compliant service.
              </p>
              <p>
                No custom headers. No vendor lock-in. Infrastructure-compatible.
              </p>

              <Subheading>Runtime discovery patterns</Subheading>
              <p>Link relations enable several useful patterns:</p>
              <p>
                Error responses with policy context. When a relayer returns{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  429 Too Many Requests
                </code>
                , it can include a link to its acceptable use policy so the
                agent understands why the request was rejected and what the
                rules are, without requiring a separate discovery request.
              </p>
              <p>
                API gateway injection. An operator can add governance Link
                headers at the gateway level, covering all backend services with
                a single configuration. This is useful for relayer
                infrastructure where multiple endpoints share common governance.
              </p>
              <p>
                MCP server initialization. An MCP server can include governance
                links in server metadata, allowing agent frameworks to discover
                policies at connection time.
              </p>
              <p>
                x402 payment flows. Payment-required responses can include
                governance links, giving agents policy context before
                authorizing payment.
              </p>

              <Subheading>Complementary, not redundant</Subheading>
              <p>
                AGD Core and Link Relations serve different moments in the
                client lifecycle:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Mechanism
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        When
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 font-headline font-semibold"
                      >
                        Use case
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-4 py-3 font-semibold">AGD Core</td>
                      <td className="px-4 py-3">Explicit discovery</td>
                      <td className="px-4 py-3">
                        Agent onboarding, SDK config, pre-flight checks
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold">
                        Link Relations
                      </td>
                      <td className="px-4 py-3">Every response</td>
                      <td className="px-4 py-3">
                        Runtime reference, error context, fallback discovery
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Implementations should support both. Clients should check Link
                headers first (they are free with every response), and fall back
                to the{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  .well-known
                </code>{" "}
                endpoint when links are not present.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What AGD does not do
              </h2>
              <p>
                We want to be precise about scope, because the governance space
                is full of proposals that conflate discovery with enforcement.
              </p>
              <p>
                AGD does not enforce policies. Publishing an acceptable use
                policy URL does not give a service the ability to automatically
                block violating clients. Enforcement requires separate systems,
                including rate limiting, authentication, on-chain permissions,
                and human review. AGD provides the policy reference. Enforcement
                is the operator&apos;s responsibility through their own
                infrastructure.
              </p>
              <p>
                AGD does not define legal acceptance. Discovering a Terms of
                Service URL is not the same as agreeing to terms. AGD makes no
                claims about consent, contractual formation, or legal effect.
                Operators who need evidence of acceptance must implement that
                through their own legal and technical processes.
              </p>
              <p>
                AGD does not replace human-readable policies. The JSON discovery
                document and Link headers point to governance documents. Those
                documents remain written for humans (and their lawyers). AGD is
                the index, not the content.
              </p>
              <p>
                AGD does not require client compliance. Clients are not required
                to fetch, parse, or act on governance metadata. AGD is opt-in
                for operators and advisory for clients. An agent that ignores
                governance metadata can still call the API, the same way a
                browser user can ignore a Terms of Service link. The difference
                is that conscientious agents now have a standard place to look.
              </p>
              <p>
                This is deliberate. A discovery standard that tried to solve
                enforcement would need to address authentication, identity,
                jurisdictional variation, and legal validity across every API
                type in every country. That is a different project. AGD stays
                focused on giving autonomous software a standard way to find
                governance information.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How agents should use AGD
              </h2>
              <p>
                For agent framework authors, SDK maintainers, and MCP server
                consumers, the recommended client workflow is straightforward:
              </p>
              <ol className="list-decimal pl-6 space-y-3 marker:text-[#239aaa]">
                <li>
                  On first encounter with a new service origin, fetch{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    /.well-known/api-governance
                  </code>
                  .
                </li>
                <li>
                  Parse the JSON response and extract governance document URLs,
                  operator information, and contact details.
                </li>
                <li>
                  On every API response, check{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    Link
                  </code>{" "}
                  headers for governance relations.
                </li>
                <li>
                  Fetch governance documents as needed for the use case. For
                  example, an agent might prepare a user-facing summary before
                  executing a high-value transaction.
                </li>
                <li>
                  Cache governance metadata according to HTTP cache headers and
                  refresh periodically.
                </li>
                <li>
                  Proceed with the API interaction. AGD metadata informs the
                  agent&apos;s behavior but does not gate access unless the
                  agent&apos;s own configuration requires it.
                </li>
              </ol>
              <p>
                An agent framework might implement this as a middleware layer:
              </p>
              <CodeBlock>{`Agent receives tool/API endpoint
  → Check Link headers for governance relations
  → If not found, fetch /.well-known/api-governance
  → Store governance metadata in session context
  → Optionally fetch and summarize policy documents for the user
  → Continue with tool invocation`}</CodeBlock>
              <p>
                The key insight is that governance discovery becomes a generic,
                reusable step rather than bespoke per-service logic. An agent
                that knows AGD can discover policies from the 1Shot Public
                Relayer, an x402 payment API, and an MCP server using the same
                code path.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                How service operators should implement AGD
              </h2>
              <p>
                For API providers, relayer operators, and MCP server
                maintainers:
              </p>
              <ol className="list-decimal pl-6 space-y-3 marker:text-[#239aaa]">
                <li>
                  Prepare your governance document, a JSON file matching the AGD
                  Core schema with your operator info, policy URLs,
                  jurisdiction, and contacts.
                </li>
                <li>
                  Serve it at{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    /.well-known/api-governance
                  </code>{" "}
                  on your API origin.
                </li>
                <li>
                  Add Link headers to API responses with the defined relation
                  types.
                </li>
                <li>
                  Validate your document against the published JSON schema.
                </li>
              </ol>
              <p>
                We are publishing{" "}
                <ExternalLink href={AGD_REFERENCE}>
                  reference implementations
                </ExternalLink>{" "}
                for Express.js middleware, nginx, and Cloudflare Workers to make
                adoption straightforward. For most deployments, this is a static
                JSON file and a handful of HTTP headers, not a new microservice.
              </p>
              <p>
                For the 1Shot Public Relayer specifically, we plan to implement
                AGD across our relayer endpoints, MCP servers, and API surfaces
                as part of our ongoing rollout. Other services in our ecosystem
                will follow.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Relationship to the broader ecosystem
              </h2>
              <p>
                AGD is designed to complement, not compete with, existing
                standards:
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                <li>
                  OpenAPI describes API capabilities. AGD describes API
                  governance. An OpenAPI document might link to the AGD
                  endpoint; AGD does not replace OpenAPI.
                </li>
                <li>
                  MCP defines tool interfaces for agents. AGD defines governance
                  metadata for the services those tools call. MCP server
                  metadata is a natural place to include AGD Link relations.
                </li>
                <li>
                  x402 defines payment-required HTTP responses. AGD Link headers
                  can accompany x402 responses, giving agents policy context
                  alongside payment requirements.
                </li>
                <li>
                  ERC-7710/7715 define on-chain delegation permissions. AGD
                  operates at the HTTP/API layer. It tells agents about
                  off-chain governance policies that complement on-chain
                  permission envelopes.
                </li>
              </ul>
              <p>
                We see AGD as infrastructure-layer metadata, as fundamental for
                agent-era APIs as{" "}
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  robots.txt
                </code>{" "}
                became for web crawlers, or as OAuth discovery became for
                authorization servers.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What we are publishing today
              </h2>
              <p>
                Phase 1 of the AGD project is available now in the{" "}
                <ExternalLink href={AGD_REPO}>
                  Agent Governance Discovery repository
                </ExternalLink>
                :
              </p>
              <ul className="space-y-3">
                <li>
                  <ExternalLink href={AGD_CORE_SPEC}>
                    AGD Core v1.0 (Draft)
                  </ExternalLink>
                  , the{" "}
                  <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                    .well-known/api-governance
                  </code>{" "}
                  specification
                </li>
                <li>
                  <ExternalLink href={AGD_LINK_SPEC}>
                    AGD Link Relations v1.0 (Draft)
                  </ExternalLink>
                  , standardized HTTP Link relation types
                </li>
                <li>
                  <ExternalLink href={AGD_SCHEMA}>JSON Schema</ExternalLink>,
                  for validating governance discovery documents
                </li>
                <li>
                  <ExternalLink href={AGD_EXAMPLES}>Examples</ExternalLink>,
                  including sample documents, HTTP header scenarios, and test
                  cases
                </li>
                <li>
                  <ExternalLink href={AGD_REFERENCE}>
                    Reference implementations
                  </ExternalLink>
                  , including Express middleware, nginx config, and a Cloudflare
                  Worker
                </li>
              </ul>
              <p>
                Each specification is versioned independently. The project is
                MIT-licensed. We welcome feedback, implementations, and adoption
                from other API providers, agent frameworks, MCP server
                operators, and infrastructure teams facing the same discovery
                problem. Open an{" "}
                <ExternalLink href={AGD_ISSUES}>issue</ExternalLink> or{" "}
                <ExternalLink href={AGD_PRS}>pull request</ExternalLink> on
                GitHub.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                What comes next
              </h2>
              <p>Our roadmap has five phases:</p>
              <ol className="list-decimal pl-6 space-y-3 marker:text-[#239aaa]">
                <li>Publish draft specifications (done today)</li>
                <li>
                  Implement internally across 1Shot API services, the Public
                  Relayer, and MCP servers
                </li>
                <li>
                  Community awareness, including blog posts, integration
                  examples, and agent framework guides
                </li>
                <li>
                  External adoption among AI tooling providers, MCP operators,
                  payment APIs, and Web3 infrastructure
                </li>
                <li>
                  Formal standardization, including an IETF Internet Draft, IANA
                  Well-Known URI registration, and IANA Link Relation
                  registration
                </li>
              </ol>
              <p>
                We are at the beginning. The specifications are drafts. We
                expect them to evolve based on real-world implementation
                experience, both ours and others&apos;.
              </p>
              <p>
                If you operate a permissionless API, a relayer, an MCP server,
                or any service where agents are primary clients, consider
                implementing AGD. If you build agent frameworks or SDKs,
                consider adding AGD discovery to your client tooling. If you
                have feedback on the specifications, open an{" "}
                <ExternalLink href={AGD_ISSUES}>
                  issue or pull request
                </ExternalLink>{" "}
                on the repository.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                The bottom line
              </h2>
              <p>
                Autonomous software is becoming the primary consumer of APIs.
                Gas abstraction relayers, x402 payment endpoints, MCP servers,
                and agent-orchestrated workflows all operate in a world where
                the human may never visit your website, but your governance
                policies still exist, and conscientious agents still need to
                find them.
              </p>
              <p>
                Agent Governance Discovery provides a standardized,
                machine-readable, infrastructure-compatible way to publish that
                information. It uses established patterns (
                <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  .well-known
                </code>{" "}
                URIs, HTTP Link headers) that autonomous clients already
                understand. It requires no new authentication schemes, no
                proprietary headers, and no legal framework.
              </p>
              <p>
                It solves policy discovery, not policy enforcement. That is
                intentional, and we think it is the right scope for an
                interoperability standard.
              </p>
              <p>
                The agentic web needs governance metadata that agents can
                actually find. AGD is our proposal for how to do that.
              </p>
            </section>

            <ArticleDivider />

            <section className="space-y-4">
              <h2 className="font-headline text-xl font-semibold text-slate-900">
                Resources
              </h2>
              <ul className="space-y-2">
                <li>
                  <ExternalLink href={AGD_REPO}>
                    Agent Governance Discovery repository
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={AGD_CORE_SPEC}>
                    AGD Core specification
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={AGD_LINK_SPEC}>
                    AGD Link Relations specification
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={AGD_SCHEMA}>JSON Schema</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={AGD_EXAMPLES}>Examples</ExternalLink>
                </li>
                <li>
                  <ExternalLink href={AGD_REFERENCE}>
                    Reference implementations
                  </ExternalLink>{" "}
                  (Express, nginx, Cloudflare Workers)
                </li>
                <li>
                  <ExternalLink href={AGD_ROADMAP}>Roadmap</ExternalLink>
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
