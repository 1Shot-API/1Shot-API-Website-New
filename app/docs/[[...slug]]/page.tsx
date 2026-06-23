import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import { CopyCommandRow } from "../components/CopyCommandRow";
import { RelayerCapabilitiesCommandRow } from "../components/RelayerCapabilitiesCommandRow";
import { RelayerFeeDataCommandRow } from "../components/RelayerFeeDataCommandRow";
import { RelayerEstimateCommandRow } from "../components/RelayerEstimateCommandRow";
import { RemoteCodeBlock } from "../components/RemoteCodeBlock";
import { HighlightedCodeBlock } from "../components/HighlightedCodeBlock";
import { RelayerDelegationBuilder } from "../components/RelayerDelegationBuilder";
import { RelayerStatusLookup } from "../components/RelayerStatusLookup";
import { OpenApiRenderer } from "../components/OpenApiRenderer";
import { OpenRpcRenderer } from "../components/OpenRpcRenderer";
import { SITE_NAME, SITE_URL, TWITTER_CARD_BASE, absoluteUrl } from "../../lib/site";
import { DOC_NAV_GROUPS, DOC_PAGES, type DocPage } from "../docs-content";
import devPlatformWebhookSample from "../data/dev-platform-webhook-sample.json";

const devPlatformWebhookSampleFormatted = JSON.stringify(devPlatformWebhookSample, null, 2);

function toDocPath(slug?: string[]): string {
  if (!slug || !slug.length) return "/docs";
  return `/docs/${slug.join("/")}`;
}

function getDoc(path: string): DocPage | undefined {
  return DOC_PAGES[path];
}

function docMetaDescription(doc: DocPage): string {
  if (doc.descriptionEmphasisLines?.length) {
    const tail = doc.descriptionEmphasisLines.map((l) => `${l.label}: ${l.text}`).join(" ");
    const combined = doc.description ? `${doc.description} ${tail}` : tail;
    if (combined.trim()) return combined;
  } else if (doc.description.trim()) {
    return doc.description;
  }

  const flattened = doc.sections
    .flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? [])])
    .join(" ")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

  if (flattened) {
    return flattened.length > 160 ? `${flattened.slice(0, 157)}…` : flattened;
  }

  return doc.title;
}

function renderParagraphWithLinks(paragraph: string) {
  const regex = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(paragraph);

  while (match) {
    const [fullMatch, inlineCode, label, href] = match;
    if (match.index > lastIndex) {
      nodes.push(paragraph.slice(lastIndex, match.index));
    }
    if (inlineCode) {
      nodes.push(
        <code
          key={`code-${match.index}`}
          className="text-sm bg-slate-100 px-1.5 py-0.5 rounded"
        >
          {inlineCode}
        </code>,
      );
    } else if (label && href) {
      const isExternalHref = /^https?:\/\//.test(href);
      nodes.push(
        isExternalHref ? (
          <a
            key={`${href}-${match.index}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
          >
            {label}
          </a>
        ) : (
          <Link
            key={`${href}-${match.index}`}
            href={href}
            className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
          >
            {label}
          </Link>
        ),
      );
    }
    lastIndex = match.index + fullMatch.length;
    match = regex.exec(paragraph);
  }

  if (lastIndex < paragraph.length) {
    nodes.push(paragraph.slice(lastIndex));
  }

  return nodes.length ? nodes : paragraph;
}

function renderDocCodeBlocks(
  blocks:
    | Array<{
        label?: string;
        code: string;
        language?: "bash" | "typescript" | "javascript";
      }>
    | undefined,
  keyPrefix: string,
) {
  if (!blocks?.length) return null;
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="space-y-2">
          {block.label ? (
            <p className="text-sm font-semibold text-slate-700">{block.label}</p>
          ) : null}
          <HighlightedCodeBlock code={block.code} language={block.language} />
        </div>
      ))}
    </div>
  );
}

function PublicRelayerLifecycleDiagram() {
  return (
    <section className="rounded-2xl border border-cyan-200 bg-cyan-50/50 p-4 sm:p-6">
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              1
            </span>
            <p className="text-sm font-semibold text-slate-900">
              Authorize smart-account upgrade if needed
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_1.4fr] sm:items-center">
            <div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-sm font-semibold text-slate-900">
              EVM Account
            </div>
            <div className="flex flex-col items-center gap-1 text-slate-500">
              <Icon name="autorenew" className="text-[18px]" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Local
              </span>
            </div>
            <div className="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2 text-sm text-slate-800">
              Sign EIP-7702 authorization for a stateless delegator smart account.
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              2
            </span>
            <p className="text-sm font-semibold text-slate-900">Sign delegation and fee scope</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_1.4fr] sm:items-center">
            <div className="space-y-2">
              <div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-sm font-semibold text-slate-900">
                EVM Account
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  { label: "USDC", src: "/images/logos/tokens/CircleUSDC.svg" },
                  { label: "USDT", src: "/images/logos/tokens/tetherUSD.svg" },
                  { label: "USDG", src: "/images/logos/tokens/GlobalDollarUSDG.svg" },
                ].map((token) => (
                  <div
                    key={token.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2 py-1"
                  >
                    <img
                      src={token.src}
                      alt={token.label}
                      width={16}
                      height={16}
                      className="h-4 w-4 rounded-full"
                    />
                    <span className="text-[11px] font-semibold text-slate-700">{token.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center gap-1 text-slate-500">
              <Icon name="autorenew" className="text-[18px]" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Local
              </span>
            </div>
            <div className="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2 text-sm text-slate-800">
              Sign delegation/caveats for fee payment and the target onchain execution.
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              3
            </span>
            <p className="text-sm font-semibold text-slate-900">Submit to the public relayer</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-sm font-semibold text-slate-900">
              EVM Account
            </div>
            <div className="flex justify-center">
              <Icon name="arrow_forward" className="text-[18px] text-slate-500" />
            </div>
            <div className="rounded-lg border-2 border-[#239aaa] bg-cyan-50 px-3 py-2 text-center text-sm font-bold text-[#1d7f8d]">
              1Shot Public Relayer
            </div>
          </div>
          <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
            <strong className="text-slate-900">POST payload:</strong> delegation context, encoded
            transactions, optional: 7702 authorization + <code>destinationUrl</code>.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              4
            </span>
            <p className="text-sm font-semibold text-slate-900">Track lifecycle status</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-sm font-semibold text-slate-900">
              EVM Account / App Backend
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                <Icon name="arrow_back" className="text-[16px]" />
                Webhook
              </div>
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                Polling
                <Icon name="arrow_forward" className="text-[16px]" />
              </div>
            </div>
            <div className="rounded-lg border-2 border-[#239aaa] bg-cyan-50 px-3 py-2 text-center text-sm font-bold text-[#1d7f8d]">
              1Shot Public Relayer
            </div>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs sm:text-sm">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              Webhook status updates to your <code>destinationUrl</code>.
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              Poll <code>relayer_getStatus</code> until terminal state.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PublicRelayerSupportedNetworksTable() {
  const tokens = [
    { key: "usdc", label: "USDC", logo: "/images/logos/tokens/CircleUSDC.svg" },
    { key: "usdt", label: "USDT", logo: "/images/logos/tokens/tetherUSD.svg" },
    { key: "usdg", label: "USDG", logo: "/images/logos/tokens/GlobalDollarUSDG.svg" },
    { key: "musd", label: "mUSD", logo: "/images/logos/tokens/mUSD-icon.svg" },
  ] as const;

  type NetworkRow = {
    network: string;
    chainId: number;
    logo: string;
    support: { usdc: boolean; usdt: boolean; usdg: boolean; musd: boolean };
  };

  const mainnetRows: NetworkRow[] = [
    {
      network: "Ethereum",
      chainId: 1,
      logo: "/images/logos/networks/ethereum-eth-logo.png",
      support: { usdc: true, usdt: true, usdg: true, musd: true },
    },
    {
      network: "Linea",
      chainId: 59144,
      logo: "/images/logos/networks/linea-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: true },
    },
    {
      network: "Arbitrum",
      chainId: 42161,
      logo: "/images/logos/networks/arbitrum-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Optimism",
      chainId: 10,
      logo: "/images/logos/networks/optimism-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "BSC",
      chainId: 56,
      logo: "/images/logos/networks/binance-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Base",
      chainId: 8453,
      logo: "/images/logos/networks/coinbase-base-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Polygon",
      chainId: 137,
      logo: "/images/logos/networks/polygon-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Sonic",
      chainId: 146,
      logo: "/images/logos/networks/Sonic-logo.jpg",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
    {
      network: "Unichain",
      chainId: 130,
      logo: "/images/logos/networks/unichain-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Monad",
      chainId: 143,
      logo: "/images/logos/networks/monad-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Celo",
      chainId: 42220,
      logo: "/images/logos/networks/celo-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
  ];

  const testnetRows: NetworkRow[] = [
    {
      network: "Base Sepolia",
      chainId: 84532,
      logo: "/images/logos/networks/coinbase-base-logo.png",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
    {
      network: "Ethereum Sepolia",
      chainId: 11155111,
      logo: "/images/logos/networks/ethereum-eth-logo.png",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
  ];

  function renderNetworkTable(rows: NetworkRow[]) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Network</th>
                {tokens.map((token) => (
                  <th key={token.key} className="px-4 py-3 text-center font-semibold text-slate-700">
                    <div className="inline-flex items-center gap-2">
                      <img
                        src={token.logo}
                        alt={token.label}
                        width={20}
                        height={20}
                        className="h-5 w-5 rounded-full"
                      />
                      <span>{token.label}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.network} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-4 py-3">
                    <div className="inline-flex items-center gap-2">
                      <img
                        src={row.logo}
                        alt={row.network}
                        width={20}
                        height={20}
                        className="h-5 w-5 rounded-full object-cover"
                      />
                      <span className="font-medium text-slate-900">
                        {row.network} ({row.chainId})
                      </span>
                    </div>
                  </td>
                  {tokens.map((token) => (
                    <td key={`${row.network}-${token.key}`} className="px-4 py-3 text-center">
                      {row.support[token.key] ? (
                        <Icon name="check_circle" className="text-emerald-600 text-[20px]" />
                      ) : (
                        <span className="text-slate-300">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <section className="space-y-4">
        <h2 className="font-headline text-xl font-bold text-slate-900">Production (mainnet)</h2>
        <p className="text-sm text-slate-600">
          JSON-RPC endpoint:{" "}
          <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">https://relayer.1shotapi.com/relayers</code>
          . Pass the chain id in <code>relayer_getCapabilities</code> params — there is no network switch on the URL path.
        </p>
        {renderNetworkTable(mainnetRows)}
      </section>

      <section className="space-y-4">
        <h2 className="font-headline text-xl font-bold text-slate-900">Testnet (development)</h2>
        <p className="text-sm text-slate-600">
          JSON-RPC endpoint:{" "}
          <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">https://relayer.1shotapi.dev/relayers</code>
          . Use Base Sepolia (recommended) or Ethereum Sepolia for iteration before moving to mainnet. Get testnet USDC from the{" "}
          <a
            href="https://faucet.circle.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
          >
            Circle faucet
          </a>
          . See{" "}
          <a
            href="/docs/relayer/get-started/first-json-rpc-call"
            className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
          >
            First JSON-RPC Call
          </a>{" "}
          for a runnable Base Sepolia example.
        </p>
        {renderNetworkTable(testnetRows)}
      </section>

      <p className="text-sm text-slate-600">
        Source of truth is the live relayer response from <code>relayer_getCapabilities</code>. Token
        checkmarks above are indicative — always confirm addresses and support at runtime.
      </p>
      <RelayerCapabilitiesCommandRow />
    </section>
  );
}

type RouteParams = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const path = toDocPath(slug);
  const doc = getDoc(path);
  if (!doc) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }

  const title = `${doc.title} | 1Shot Docs`;
  const metaDescription = docMetaDescription(doc);
  return {
    title,
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: metaDescription,
      url: absoluteUrl(path),
      type: "article",
      siteName: SITE_NAME,
    },
    twitter: {
      ...TWITTER_CARD_BASE,
      title,
      description: metaDescription,
    },
  };
}

export default async function DocsPage({ params }: RouteParams) {
  const { slug } = await params;
  const path = toDocPath(slug);
  if (path === "/docs/quickstarts/gas-sponsorship-eip7702") {
    redirect("/docs/quickstarts/gas-sponsorship-eip7710");
  }
  const doc = getDoc(path);
  if (!doc) notFound();
  const isDevPlatformSpecPage = path === "/docs/api-reference/dev-platform";
  const isPublicRelayerSpecPage = path === "/docs/api-reference/public-relayer";
  const isDocsHome = path === "/docs";
  const isSkillsPage = path === "/docs/skills";
  const isPasskeyQuickstartPage = path === "/docs/quickstarts/passkey-wallet-prf";
  const isGasAbstractionQuickstartPage = path === "/docs/quickstarts/gas-sponsorship-eip7710";
  const isRelayerSupportedNetworksPage = path === "/docs/relayer/get-started/overview";
  const isRelayerFirstJsonRpcPage = path === "/docs/relayer/get-started/first-json-rpc-call";
  const isDevPlatformOverviewPage = path === "/docs/dev-platform/get-started/overview";
  const isDevPlatformServerWalletsPage = path === "/docs/dev-platform/get-started/server-wallets";
  const isDevPlatformSmartContractsPage = path === "/docs/dev-platform/get-started/smart-contracts";
  const isDevPlatformAuthenticationPage = path === "/docs/dev-platform/get-started/authentication";
  const isDevPlatformWebhooksPage = path === "/docs/dev-platform/get-started/error-handling";
  const isDevPlatformApiKeysEnvironmentsPage =
    path === "/docs/dev-platform/get-started/api-keys-environments";
  const is1ShotPayOverviewPage = path === "/docs/1shotpay/overview";
  const devPlatformOverviewQuickLinks = [
    { label: "Server Wallets", href: "/docs/dev-platform/get-started/server-wallets" },
    { label: "Smart Contracts", href: "/docs/dev-platform/get-started/smart-contracts" },
    { label: "Authentication & Requests", href: "/docs/dev-platform/get-started/authentication" },
    { label: "Webhooks", href: "/docs/dev-platform/get-started/error-handling" },
  ];

  const articleJsonLd = {
    "@type": "TechArticle",
    headline: doc.title,
    description: docMetaDescription(doc),
    url: absoluteUrl(path),
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
    },
    mainEntityOfPage: absoluteUrl(path),
    articleSection: doc.category,
    inLanguage: "en-US",
  };

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Docs", item: `${SITE_URL}/docs` },
      { "@type": "ListItem", position: 3, name: doc.title, item: absoluteUrl(path) },
    ],
  };

  const docsNav = (
    <nav className="space-y-5">
      {DOC_NAV_GROUPS.map((group) => (
        group.links.length === 1 ? (
          <div key={group.title}>
            {group.links.map((link) => {
              const active = link.href === path;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-[#239aaa] text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        ) : (
          <details
            key={group.title}
            open={group.links.some((link) => link.href === path)}
            className="group"
          >
            <summary className="cursor-pointer list-none flex items-center justify-between rounded-md px-1 py-1.5 hover:bg-slate-100">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {group.title}
              </h3>
              <span className="material-symbols-outlined text-[16px] text-slate-400">
                expand_more
              </span>
            </summary>
            <ul className="space-y-1 mt-1.5">
              {group.links.map((link) => {
                const active = link.href === path;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                        active
                          ? "bg-[#239aaa] text-white font-semibold"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        )
      ))}
    </nav>
  );

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <Nav />
      <main className="pt-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16 grid lg:grid-cols-[260px_1fr] gap-10">
          <details className="lg:hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <summary className="cursor-pointer list-none flex items-center justify-between">
              <span className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa]">
                Docs Navigation
              </span>
              <span className="material-symbols-outlined text-slate-500">expand_more</span>
            </summary>
            <div className="mt-4 border-t border-slate-200 pt-4">{docsNav}</div>
          </details>

          <aside className="hidden lg:block lg:sticky lg:top-24 self-start h-fit rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <h2 className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-4">
              Docs
            </h2>
            {docsNav}
          </aside>

          <article className="max-w-3xl min-w-0">
            <header className="mb-9 border-b border-slate-200 pb-7">
              {doc.heroImage ? (
                <div className="mb-6 w-full">
                  <img
                    src={doc.heroImage.src}
                    alt={doc.heroImage.alt}
                    width={216}
                    height={72}
                    className={doc.heroImage.className ?? "h-10 w-auto sm:h-11"}
                  />
                </div>
              ) : null}
              <p className="text-[10px] font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
                {doc.category}
              </p>
              <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3 leading-tight">
                {doc.title}
              </h1>
              {doc.description || doc.descriptionEmphasisLines?.length ? (
                <div className="space-y-3 text-slate-600 text-lg leading-relaxed">
                  {doc.description ? (
                    <p>{renderParagraphWithLinks(doc.description)}</p>
                  ) : null}
                  {doc.descriptionEmphasisLines?.length ? (
                    <div className="space-y-3 pt-1">
                      {doc.descriptionEmphasisLines.map((line) => (
                        <p key={line.label} className="space-y-1">
                          <strong className="block font-semibold text-slate-900">{line.label}</strong>
                          {line.href ? (
                            <a
                              href={line.href}
                              className="block font-mono text-base text-[#1d7f8d] underline-offset-2 hover:underline break-all"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {line.text}
                            </a>
                          ) : (
                            <span className="block font-mono text-base break-all">{line.text}</span>
                          )}
                        </p>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </header>

            <div className="space-y-8 text-slate-700 leading-relaxed">
              {is1ShotPayOverviewPage ? (
                <section className="space-y-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5">
                  <h2 className="font-headline text-2xl font-bold text-slate-900">
                    Building with a coding agent?
                  </h2>
                  <p>
                    Install the <code className="text-sm bg-cyan-100/80 px-1.5 py-0.5 rounded">1shot-api</code>{" "}
                    skill so your agent gets step-by-step TypeScript guidance for 1ShotPay — including
                    client iframe integration, server pay links, and related 1Shot API patterns.
                  </p>
                  <CopyCommandRow
                    label="Install 1shot-api skill"
                    command="npx skills add 1Shot-API/skills/1shot-api -y"
                  />
                </section>
              ) : null}

              {isPasskeyQuickstartPage ? (
                <section className="space-y-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5">
                  <h2 className="font-headline text-2xl font-bold text-slate-900">
                    Recommended first step: load the skill
                  </h2>
                  <p>
                    For best results, install and use the{" "}
                    <code>webauthn-prf-wallet</code> skill before implementing this quickstart.
                    It includes proven defaults for PRF derivation, iframe isolation, platform
                    gating, and fallback/recovery behavior.
                  </p>
                  <CopyCommandRow
                    label="Install skill"
                    command="npx skills add 1Shot-API/skills/webauthn-prf-wallet -y"
                  />
                </section>
              ) : null}

              {isGasAbstractionQuickstartPage ? (
                <section className="space-y-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5">
                  <h2 className="font-headline text-2xl font-bold text-slate-900">
                    Recommended first step: load the skill
                  </h2>
                  <p>
                    For best results, install and use the <code>public-relayer</code> skill before
                    implementing this quickstart. It includes proven guidance for capability
                    discovery, fee quote locking, delegation payloads, and status tracking.
                  </p>
                  <CopyCommandRow
                    label="Install skill"
                    command="npx skills add 1Shot-API/skills/public-relayer"
                  />
                </section>
              ) : null}

              {isRelayerSupportedNetworksPage ? <PublicRelayerSupportedNetworksTable /> : null}

              {isRelayerFirstJsonRpcPage ? (
                <section className="space-y-4">
                  <h2 className="font-headline text-xl font-bold text-slate-900">
                    Full TypeScript example
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600">
                    Below are two complete examples showing how to do end-to-end gas abstracted
                    transactions on the testnet relayer. You can copy them to a local project. You
                    will need the <code>@viem</code> and{" "}
                    <code>@metamask/smart-accounts-kit</code> packages installed. You can get
                    testnet USDC from the{" "}
                    <a
                      href="https://faucet.circle.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                    >
                      Circle faucet
                    </a>{" "}
                    to pay for the transactions.
                  </p>
                  <RemoteCodeBlock
                    files={[
                      {
                        id: "main",
                        label: "SingleChain.ts",
                        sourceUrl: "/examples/relayer-first-json-rpc-call.ts",
                      },
                      {
                        id: "multichain",
                        label: "MultiChain.ts",
                        sourceUrl: "/examples/relayer-first-json-rpc-call-multichain.ts",
                      },
                      {
                        id: "script-log",
                        label: "scriptLog.ts",
                        sourceUrl: "/examples/scriptLog.ts",
                      },
                      {
                        id: "load-env",
                        label: "loadScriptsEnv.ts",
                        sourceUrl: "/examples/loadScriptsEnv.ts",
                      },
                      {
                        id: "pk-env",
                        label: "privateKeyEnv.ts",
                        sourceUrl: "/examples/privateKeyEnv.ts",
                      },
                      {
                        id: "env-example",
                        label: ".env.example",
                        sourceUrl: "/examples/relayer-scripts.env.example",
                        language: "ini",
                      },
                    ]}
                  />
                </section>
              ) : null}

              {isDevPlatformAuthenticationPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">API Keys</h2>
                    <p>
                      Once you have funded a wallet and configured a contract method, create an
                      onchain transaction by making a POST request to the 1Shot API. First,
                      generate a bearer token from your API key and secret.
                    </p>
                    <p>
                      Create an API key and secret from the{" "}
                      <a
                        href="https://app.1shotapi.com/api-keys"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        API Keys
                      </a>{" "}
                      tab in the 1Shot API console. Click Create New Key and give it a name. Keys
                      are active immediately and can be used to generate bearer tokens right away.
                      If a key is deleted, it is immediately and permanently deactivated.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Generating a Bearer Token
                    </h2>
                    <p>
                      1Shot API uses the{" "}
                      <a
                        href="https://auth0.com/blog/using-m2m-authorization/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        machine-to-machine (M2M)
                      </a>{" "}
                      flow for authentication. Generate a bearer token with a POST request to{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        https://api.1shotapi.com/v0/token
                      </code>
                      .
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`curl -X POST https://api.1shotapi.com/v0/token \\
    -H "Content-Type: application/json" \\
    -d '{"grant_type": "client_credentials", "client_id":"{YOUR_API_CLIENT_ID}", "client_secret": "{YOUR_API_CLIENT_SECRET}"}'`}</code>
                      </pre>
                    </div>
                    <p>
                      A successful request returns status 200 with a JSON payload containing your
                      access token:
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`{
    "access_token": "string",
    "token_type": "Bearer",
    "expires_in": 0,
    "scope": "string"
}`}</code>
                      </pre>
                    </div>
                    <p>
                      You can inspect your access token in{" "}
                      <a
                        href="https://jwt.io/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        JWT.io
                      </a>
                      . Bearer tokens expire after 1 hour, so generate a new token when needed.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Triggering a Transaction
                    </h2>
                    <p>
                      Trigger a transaction with{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        POST https://api.1shotapi.com/v0/methods/{`{CONTRACT_METHOD_ID}`}/execute
                      </code>{" "}
                      and your bearer token:
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`# Transfer 1 ERC-20 token to address 0xE936e8FAf4A5655469182A49a505055B71C17604
curl -X POST https://api.1shotapi.com/v0/methods/{CONTRACT_METHOD_ID}/execute \\
    -H "Authorization: Bearer YOUR_BEARER_TOKEN" \\
    -H "Content-Type: application/json" \\
    -d '{"params": {"to": "0xE936e8FAf4A5655469182A49a505055B71C17604", "value": "1000000000000000000"}}' | jq .`}</code>
                      </pre>
                    </div>
                    <p>
                      The object under{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">params</code>{" "}
                      must match the input data your contract method endpoint is configured to
                      accept.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      List Available Contract Methods
                    </h2>
                    <p>
                      Get a JSON list of all transactions currently configured for your
                      organization:
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`curl -X GET https://api.1shotapi.com/v0/business/{BUSINESS_ID}/methods \\
    -H "Authorization: Bearer YOUR_BEARER_TOKEN" | jq .`}</code>
                      </pre>
                    </div>
                    <p>
                      See the{" "}
                      <Link
                        href="/docs/api-reference/dev-platform"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        OpenAPI specification
                      </Link>{" "}
                      for a complete reference of all 1Shot API endpoints.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">Client SDK</h2>
                    <p>
                      You can use the official 1Shot API{" "}
                      <a
                        href="https://www.npmjs.com/package/@1shotapi/client-sdk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        TypeScript SDK
                      </a>{" "}
                      instead of raw HTTP requests. For agentic coding workflows, use it in
                      combination with the 1Shot API skill and MCP server.
                    </p>
                  </section>
                </>
              ) : null}

              {isDevPlatformApiKeysEnvironmentsPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      API Keys by Environment
                    </h2>
                    <p>
                      Use separate API credentials for local development, staging, and production.
                      This prevents accidental cross-environment transactions and makes revocation
                      safer if a key is exposed.
                    </p>
                    <p>
                      Create keys in the{" "}
                      <a
                        href="https://app.1shotapi.com/api-keys"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        API Keys
                      </a>{" "}
                      console and name them clearly, for example:
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`myapp-local-api
myapp-staging-api
myapp-production-api`}</code>
                      </pre>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Secret Storage and Config
                    </h2>
                    <p>
                      Never hardcode client secrets. Store credentials in environment variables or
                      a managed secrets system and inject them at runtime.
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`# .env.local
ONESHOT_CLIENT_ID=local_client_id
ONESHOT_CLIENT_SECRET=local_client_secret
ONESHOT_BUSINESS_ID=local_business_id

# .env.staging
ONESHOT_CLIENT_ID=staging_client_id
ONESHOT_CLIENT_SECRET=staging_client_secret
ONESHOT_BUSINESS_ID=staging_business_id

# .env.production
ONESHOT_CLIENT_ID=prod_client_id
ONESHOT_CLIENT_SECRET=prod_client_secret
ONESHOT_BUSINESS_ID=prod_business_id`}</code>
                      </pre>
                    </div>
                    <p>
                      Add secret files to git ignore and keep production credentials in your
                      deployment platform secret manager.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Generate Tokens Server-Side
                    </h2>
                    <p>
                      Mint bearer tokens from your backend using client credentials. Avoid exposing
                      API client secrets in browser code.
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`import axios from "axios";

export async function getOneShotAccessToken() {
  const response = await axios.post(
    "https://api.1shotapi.com/v0/token",
    {
      grant_type: "client_credentials",
      client_id: process.env.ONESHOT_CLIENT_ID,
      client_secret: process.env.ONESHOT_CLIENT_SECRET,
    },
    { headers: { "Content-Type": "application/json" } },
  );

  return response.data.access_token as string;
}`}</code>
                      </pre>
                    </div>
                    <p>
                      Access tokens expire after one hour, so refresh when expired or when the API
                      returns an authentication failure.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Example Calls with Environment Variables
                    </h2>
                    <p>
                      Use environment variables in scripts and CI jobs to avoid embedding secrets
                      directly in commands.
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-slate-900 p-4">
                      <pre className="overflow-x-auto text-sm leading-relaxed text-slate-100">
                        <code>{`# 1) Generate a bearer token
TOKEN=$(curl -s -X POST https://api.1shotapi.com/v0/token \\
  -H "Content-Type: application/json" \\
  -d "{\\"grant_type\\":\\"client_credentials\\",\\"client_id\\":\\"$ONESHOT_CLIENT_ID\\",\\"client_secret\\":\\"$ONESHOT_CLIENT_SECRET\\"}" \\
  | jq -r .access_token)

# 2) List contract methods for the current environment
curl -X GET "https://api.1shotapi.com/v0/business/$ONESHOT_BUSINESS_ID/methods" \\
  -H "Authorization: Bearer $TOKEN" | jq .`}</code>
                      </pre>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Rotation and Revocation Workflow
                    </h2>
                    <ol className="list-decimal pl-6 space-y-2 marker:text-[#239aaa]">
                      <li>Create a new key for the same environment and service.</li>
                      <li>Deploy with both old and new credentials supported during cutover.</li>
                      <li>Verify token minting and transaction execution with the new key.</li>
                      <li>Delete the old key once all workloads are using the new one.</li>
                    </ol>
                    <p>
                      Deleted keys are permanently deactivated, so only remove old keys after
                      rollout checks pass.
                    </p>
                  </section>
                </>
              ) : null}

              {isSkillsPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Skill-driven development workflow
                    </h2>
                    <p>
                      1Shot skills are designed for agentic coding: you define the build objective,
                      install the right skill context, and ask your coding agent for production-ready
                      implementation output in small, verifiable steps.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Install commands
                    </h2>
                    <div className="space-y-3">
                      <CopyCommandRow
                        label="Public relayer skill"
                        command="npx skills add 1Shot-API/skills/public-relayer"
                      />
                      <CopyCommandRow
                        label="Passkey wallet skill"
                        command="npx skills add 1Shot-API/skills/webauthn-prf-wallet"
                      />
                      <CopyCommandRow
                        label="Dev platform skill"
                        command="npx skills add 1Shot-API/skills/1shot-api"
                      />
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Pick the right skill
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-3">
                          <Icon name="local_gas_station" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          public-relayer
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm marker:text-[#239aaa]">
                          <li>Permissionless gas abstraction</li>
                          <li>EIP-7701/7710 delegation examples</li>
                          <li>Fee quotes, capability discovery, and status tracking</li>
                          <li>Single-chain and multichain execution patterns</li>
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-3">
                          <Icon name="fingerprint" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          webauthn-prf-wallet
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm marker:text-[#239aaa]">
                          <li>PRF + HKDF passkey-derived EVM key flow</li>
                          <li>Iframe-isolated signer architecture</li>
                          <li>Platform support gating + LongBlob fallback</li>
                          <li>Recovery architecture and security hardening</li>
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:col-span-2">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-3">
                          <Icon name="api" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          1shot-api
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm marker:text-[#239aaa]">
                          <li>Server wallets and transaction execution</li>
                          <li>Smart contract read/write/simulate flows</li>
                          <li>Webhooks, delegated execution, x402 facilitator</li>
                          <li>1Shot API MCP setup and account configuration</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Best practice: chain skills in phases
                    </h2>
                    <ol className="list-decimal pl-6 space-y-2 marker:text-[#239aaa]">
                      <li>
                        <strong className="text-slate-900">Phase 1 (relayer path):</strong> use{" "}
                        <code>public-relayer</code> to implement capabilities discovery, fee quoting,
                        single/multichain submission, and status tracking for multi-chain gas abstraction.
                      </li>
                      <li>
                        <strong className="text-slate-900">Phase 2 (embedded wallet):</strong> use{" "}
                        <code>webauthn-prf-wallet</code> when you need a non-custodial embedded wallet 
                        with no vendor lock-in or signature fees.
                      </li>
                      <li>
                        <strong className="text-slate-900">Phase 3 (Developer Platform):</strong> use{" "}
                        <code>1shot-api</code> for building custom onchain solutions that require
                        onchain reads and writes. You will need to sign up for a{" "}
                        <a
                          href="https://app.1shotapi.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                        >
                          business account
                        </a>
                        .
                      </li>
                    </ol>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Prompt templates
                    </h2>
                    <div className="space-y-3">
                      {[
                        "Use the public-relayer skill to implement a TypeScript client that discovers capabilities, quotes fees, submits relayer_send7710Transaction (single-chain + multichain), and tracks status via webhooks or relayer_getStatus polling.",
                        "Use the 1shot-api skill to implement server wallet creation plus execution endpoint in TypeScript. Return: Plan, Code, Config, Validation, Risks.",
                        "Use the webauthn-prf-wallet skill to implement a PRF-first embedded wallet in Next.js with iframe isolation, LongBlob fallback, and recovery hooks.",
                        "Apply webauthn-prf-wallet first, then 1shot-api. Keep each phase in separate commits and include integration test checkpoints.",
                      ].map((template) => (
                        <div
                          key={template}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                        >
                          <code className="text-sm text-slate-800 break-words">{template}</code>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Machine-readable skill sources
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="/.well-known/skills/index.json"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Skills index
                        <Icon name="open_in_new" className="text-[16px]" />
                      </a>
                      <a
                        href="/.well-known/skills/public-relayer/SKILL.md"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        public-relayer SKILL.md
                        <Icon name="open_in_new" className="text-[16px]" />
                      </a>
                      <a
                        href="/.well-known/skills/webauthn-prf-wallet/SKILL.md"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        webauthn-prf-wallet SKILL.md
                        <Icon name="open_in_new" className="text-[16px]" />
                      </a>
                      <a
                        href="/.well-known/skills/1shot-api/SKILL.md"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        1shot-api SKILL.md
                        <Icon name="open_in_new" className="text-[16px]" />
                      </a>
                    </div>
                  </section>
                </>
              ) : null}

              {!isSkillsPage &&
                isDocsHome &&
                doc.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      {section.heading}
                    </h2>
                    {section.figures?.length ? (
                      <div className="space-y-3">
                        {section.figures.map((fig, figIdx) => (
                          <img
                            key={`${section.heading}-figure-${figIdx}`}
                            src={fig.src}
                            alt={fig.alt}
                            className={
                              fig.className ?? "w-full rounded-lg border border-slate-200"
                            }
                            loading="lazy"
                            decoding="async"
                          />
                        ))}
                      </div>
                    ) : null}
                    {section.videoEmbeds?.length ? (
                      <div className="space-y-3">
                        {section.videoEmbeds.map((video, videoIdx) => (
                          <iframe
                            key={`${section.heading}-video-${videoIdx}`}
                            src={video.src}
                            title={video.title}
                            className={
                              video.className ??
                              "w-full aspect-video rounded-lg border border-slate-200"
                            }
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        ))}
                      </div>
                    ) : null}
                    {renderDocCodeBlocks(
                      section.leadingCodeBlocks,
                      `${section.heading}-lead`,
                    )}
                    {section.paragraphs?.map((paragraph, idx) => (
                      <p key={`${section.heading}-paragraph-${idx}`}>
                        {renderParagraphWithLinks(paragraph)}
                      </p>
                    ))}
                    {renderDocCodeBlocks(section.codeBlocks, `${section.heading}-code`)}
                    {section.trailParagraphs?.map((paragraph, idx) => (
                      <p key={`${section.heading}-trail-${idx}`}>
                        {renderParagraphWithLinks(paragraph)}
                      </p>
                    ))}
                    {section.bullets?.length ? (
                      <ul className="list-disc pl-6 space-y-1 marker:text-[#239aaa]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{renderParagraphWithLinks(bullet)}</li>
                        ))}
                      </ul>
                    ) : null}
                    {section.orderedBullets?.length ? (
                      <ol className="list-decimal pl-6 space-y-2 marker:text-[#239aaa]">
                        {section.orderedBullets.map((item, ordIdx) => (
                          <li key={`${section.heading}-ord-${ordIdx}`}>
                            {renderParagraphWithLinks(item)}
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {section.cards?.length ? (
                      <div className="grid gap-3 sm:grid-cols-2 pt-1">
                        {section.cards.map((card) => (
                          <Link
                            key={card.href}
                            href={card.href}
                            className="group rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-4 hover:bg-white hover:border-cyan-200 transition-colors flex flex-col gap-2"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <span className="font-headline text-base font-bold text-slate-900">
                                {card.title}
                              </span>
                              <Icon
                                name="arrow_forward"
                                className="text-[18px] text-[#239aaa] shrink-0 group-hover:translate-x-0.5 transition-transform"
                              />
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {card.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </section>
                ))}

              {isDevPlatformServerWalletsPage ? (
                <section className="space-y-4">
                  <h2 className="font-headline text-xl font-bold text-slate-900">
                    Server wallet transaction flow
                  </h2>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-6">
                    <div className="mx-auto max-w-xl space-y-3">
                      <div className="rounded-xl border border-slate-300 bg-white px-4 py-5 text-center">
                        <p className="font-semibold text-slate-900">Your App</p>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          HTTP Request
                        </span>
                        <Icon name="arrow_downward" className="text-[22px] text-slate-500" />
                      </div>
                      <div className="rounded-xl border-2 border-slate-300 bg-white p-4">
                        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
                          1Shot API Service
                        </p>
                        <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                          <div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-sm font-semibold text-slate-800">
                            Contract method endpoint
                          </div>
                          <div className="flex justify-center">
                            <Icon name="arrow_forward" className="text-[18px] text-slate-500" />
                          </div>
                          <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-center text-sm font-semibold text-emerald-700">
                            Server wallet
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          RPC Call
                        </span>
                        <Icon name="arrow_downward" className="text-[22px] text-slate-500" />
                      </div>
                      <div className="rounded-xl border border-slate-300 bg-white px-4 py-5 text-center">
                        <p className="font-semibold text-slate-900">Blockchain</p>
                      </div>
                    </div>
                  </div>
                </section>
              ) : null}

              {isDocsHome ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Choose your path
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Link
                        href="/docs/quickstarts/gas-sponsorship-eip7710"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon name="local_gas_station" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          Gas abstraction (public relayer)
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Execute delegated intents, pay for gas in stablecoins. Integrate the permissionless relayer with EIP-7702/7710 permission
                          contexts. No signups or pre-funding needed.
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#239aaa]">
                          Open path
                          <Icon
                            name="arrow_forward"
                            className="text-base group-hover:translate-x-0.5 transition-transform"
                          />
                        </span>
                      </Link>

                      <Link
                        href="/docs/quickstarts/passkey-wallet-prf"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon name="fingerprint" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          Build an embedded wallet
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Start with a passkey-native wallet flow using WebAuthn PRF and iframe
                          isolation patterns.
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#239aaa]">
                          Open path
                          <Icon
                            name="arrow_forward"
                            className="text-base group-hover:translate-x-0.5 transition-transform"
                          />
                        </span>
                      </Link>

                      <Link
                        href="/docs/dev-platform/get-started/overview"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all sm:col-span-2"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon name="hub" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-bold text-slate-900 mb-2">
                          Build a custom relayer
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Build what you need with server wallets, onchain reads, transaction
                          history, custom webhooks and team management.
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#239aaa]">
                          Open path
                          <Icon
                            name="arrow_forward"
                            className="text-base group-hover:translate-x-0.5 transition-transform"
                          />
                        </span>
                      </Link>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-bold text-slate-900">
                      Quick links
                    </h2>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {[
                        {
                          label: "API reference",
                          href: "/docs/api-reference/public-relayer",
                          icon: "api",
                        },
                        {
                          label: "Skills",
                          href: "/docs/skills",
                          icon: "build",
                        },
                        {
                          label: "Quickstarts",
                          href: "/docs/quickstarts/gas-sponsorship-eip7710",
                          icon: "rocket_launch",
                        },
                      ].map((quickLink) => (
                        <Link
                          key={quickLink.label}
                          href={quickLink.href}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 hover:bg-white hover:border-cyan-200 transition-colors"
                        >
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-50 text-[#239aaa] mb-2">
                            <Icon name={quickLink.icon} className="text-[18px]" />
                          </span>
                          <div className="text-sm font-semibold text-slate-800">
                            {quickLink.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>

                </>
              ) : null}

              {isDevPlatformSpecPage ? (
                <section className="space-y-4">
                  <div className="rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-cyan-900 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Rendering live from <code>/openapi/m2mGatewaySpec.yaml</code>
                    </span>
                    <a
                      href="/openapi/m2mGatewaySpec.yaml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1d7f8d] hover:underline"
                    >
                      View raw YAML
                    </a>
                  </div>
                  <OpenApiRenderer specUrl="/openapi/m2mGatewaySpec.yaml" />
                </section>
              ) : null}

              {isPublicRelayerSpecPage ? (
                <section className="space-y-4">
                  <div className="rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-cyan-900 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Rendering live from <code>/openrpc/openrpc.json</code>
                    </span>
                    <a
                      href="/openrpc/openrpc.json"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1d7f8d] hover:underline"
                    >
                      View raw JSON
                    </a>
                  </div>
                  <OpenRpcRenderer specUrl="/openrpc/openrpc.json" />
                </section>
              ) : null}

              {isPasskeyQuickstartPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Why this approach
                    </h2>
                    <p>
                      Every embedded wallet vendor — Privy, Thirdweb, Turnkey, Web3Auth — is
                      charging you per-user and per-signature fees to do something your
                      users&apos; browsers already do natively. The{" "}
                      <a
                        href="https://github.com/w3c/webauthn/blob/main/explainers/prf-extension.md"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 hover:text-[#0a5e9f]"
                      >
                        WebAuthn PRF extension
                      </a>{" "}
                      landed in Chrome, Safari, Firefox, and Edge in 2025. It lets an
                      authenticator — a passkey, Face ID, Touch ID, or a hardware key — produce
                      a deterministic cryptographic output you can use to derive a real EVM
                      private key. No third party involved. No server holding your
                      users&apos; keys. No per-signature bill.
                    </p>
                    <p>
                      The architecture that works best hosts the wallet logic in a dedicated
                      iframe. That iframe runs in its own JavaScript context, so the derived
                      private key in memory is invisible to the rest of your app — including
                      any third-party scripts or supply-chain dependencies running on the
                      parent page. Your app communicates with the wallet via a narrow{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">postMessage</code>{" "}
                      interface: sign this, get the address, unlock the wallet. The key never
                      crosses that boundary.
                    </p>
                    <p>
                      The same passkey always produces the same wallet address because the
                      derivation is deterministic. Register once, and the user can sign in
                      from any device that has their passkey synced. No seed phrase required.
                      No browser extension. No vendor account.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      How the flow works
                    </h2>
                    <p>
                      At registration, your server generates a WebAuthn credential options
                      payload with a 32-byte PRF salt encoded as base64url. The browser calls{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">navigator.credentials.create</code>,
                      the user approves with biometrics, and you send the response back for
                      server-side verification with{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">@simplewebauthn/server</code>.
                      No key material is involved yet — this step is just binding a credential
                      to your relying party.
                    </p>
                    <p>
                      At sign-in, the wallet iframe fetches authentication options and re-runs
                      the passkey ceremony, this time requesting PRF evaluation with a fixed{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">infoLabel</code>{" "}
                      baked into your client code (for example{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">com.yourapp.eth-key-v1</code>
                      ). The authenticator returns a 32-byte PRF output. The iframe runs that
                      through HKDF to produce a valid secp256k1 key, constructs a local
                      signer, and caches it in module memory. The parent page receives only
                      the account address — never the key itself.
                    </p>
                    <p>
                      Every signing operation goes through the iframe. If the wallet
                      isn&apos;t already unlocked from a recent ceremony, it triggers a fresh
                      passkey prompt. This means even a compromised app session can&apos;t
                      move funds — the attacker still needs the user&apos;s biometric.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Pairing with the Public Relayer
                    </h2>
                    <p>
                      Passkeys solve who controls the key. The Public Relayer solves who pays
                      for gas. They&apos;re naturally complementary: the wallet iframe
                      produces a signed transaction or EIP-7715 permission payload, and your
                      app submits it to the production relayer at{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer.1shotapi.com</code>{" "}
                      (or the{" "}
                      <a
                        href="/docs/relayer/get-started/overview"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        dev relayer
                      </a>{" "}
                      for Sepolia and Base Sepolia testnets), which covers the gas and broadcasts
                      on-chain. Your user never needs native ETH in their wallet to complete a
                      transaction.
                    </p>
                    <p>
                      This separation keeps the architecture clean. The wallet layer stays
                      fully non-custodial — the relayer never has access to the signing key,
                      only to the signed output the user explicitly authorized. You can set
                      sponsorship policies, amount caps, and expiry on the permission, so the
                      relayer only executes within whatever bounds you define. Nothing is open
                      ended.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      What you need before you start
                    </h2>
                    <p>
                      This quickstart assumes a web application that can serve a same-origin
                      iframe route (for example{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">/wallet/local</code>
                      ) and a server that can store short-lived challenge nonces with a TTL.
                      Redis is the typical choice; any KV store works.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                      <li>
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">@simplewebauthn/browser</code>{" "}
                        and{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">@simplewebauthn/server</code>{" "}
                        for credential ceremonies
                      </li>
                      <li>
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">ethers</code>{" "}
                        or{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">viem</code>{" "}
                        for the local signer inside the iframe
                      </li>
                      <li>
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">postmate</code>{" "}
                        or equivalent for cross-frame RPC
                      </li>
                      <li>
                        Public Relayer access — production at{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer.1shotapi.com</code>{" "}
                        or testnet at{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer.1shotapi.dev</code>{" "}
                        (see{" "}
                        <a
                          href="/docs/relayer/get-started/overview"
                          className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                        >
                          Supported Networks
                        </a>
                        ; permissionless — no account required)
                      </li>
                    </ul>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      Build sequence
                    </h2>
                    <p>
                      Work through this in order. Each step has a clear deliverable you can
                      verify before moving on.
                    </p>
                    <ol className="list-decimal pl-6 space-y-4 marker:text-[#239aaa] marker:font-semibold">
                      <li>
                        <strong className="text-slate-900">Pick your <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">infoLabel</code> now and write it down.</strong>{" "}
                        Something like{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">com.yourcompany.yourapp.eth-key-v1</code>.
                        This string is part of the key derivation. Changing it after users register
                        changes their wallet address — which looks like account loss. Version it
                        in the string itself and treat it as permanent.
                      </li>
                      <li>
                        <strong className="text-slate-900">Implement the server endpoints.</strong>{" "}
                        You need two routes: one that returns registration options with a 32-byte
                        PRF salt as base64url, and one that returns authentication options. Both
                        routes also accept the credential response for server-side verification.
                        Store challenge nonces with a ~60s TTL keyed by a server-generated ID
                        returned to the client.
                      </li>
                      <li>
                        <strong className="text-slate-900">Build the wallet iframe.</strong>{" "}
                        Create the iframe route with minimal dependencies — only what&apos;s
                        needed for passkey ceremonies, HKDF derivation, and signing. The iframe
                        exposes a Postmate{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">Model</code>{" "}
                        with methods like{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">signIn</code>,{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">getAccountAddress</code>,
                        and{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">signMessage</code>.
                        Set{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">allow=&quot;publickey-credentials-get publickey-credentials-create&quot;</code>{" "}
                        on the iframe element — without it, WebAuthn calls silently fail.
                      </li>
                      <li>
                        <strong className="text-slate-900">Add the parent-side proxy.</strong>{" "}
                        The proxy holds the Postmate{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">ParentAPI</code>{" "}
                        handle and exposes typed methods to the rest of your app. Before calling
                        into the iframe, set the container to{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">display: block; visibility: hidden</code>{" "}
                        so the WebAuthn prompt can appear — several browsers refuse to show it
                        if the iframe&apos;s ancestor chain has{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">display: none</code>.
                      </li>
                      <li>
                        <strong className="text-slate-900">Gate platform support at registration.</strong>{" "}
                        PRF is not available in every environment — in-app webviews (Facebook,
                        Instagram, LinkedIn) and some mobile browsers don&apos;t support it even
                        when the underlying engine does. Check before letting a user register a
                        passkey that won&apos;t work. The{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">webauthn-prf-wallet</code>{" "}
                        skill ships a{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">isPlatformSupported()</code>{" "}
                        helper you can use directly.
                      </li>
                      <li>
                        <strong className="text-slate-900">Add recovery before launch.</strong>{" "}
                        Users lose devices. At registration, the iframe can encrypt the derived
                        key client-side with a user-chosen recovery phrase, and your app stores
                        the ciphertext. The server stores something it can&apos;t decrypt. You
                        stay fully non-custodial. This step is non-negotiable before you let real
                        users register.
                      </li>
                      <li>
                        <strong className="text-slate-900">Wire the relayer.</strong>{" "}
                        Once the wallet iframe can sign delegations, pipe the signed bundle to{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">POST …/relayers</code>{" "}
                        as a{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer_send7710Transaction</code>{" "}
                        JSON-RPC call (production:{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer.1shotapi.com</code>
                        ; testnet:{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer.1shotapi.dev</code>
                        ). Call{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer_getCapabilities</code>{" "}
                        and{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer_getFeeData</code>{" "}
                        first, include the fee transfer as the first execution, and poll{" "}
                        <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">relayer_getStatus</code>{" "}
                        (or use webhooks) for confirmation.
                      </li>
                    </ol>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      The things that trip people up
                    </h2>
                    <p>
                      <strong className="text-slate-900">The <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">infoLabel</code> is permanent.</strong>{" "}
                      It&apos;s part of the HKDF derivation. Change it after launch and every
                      existing user ends up with a different wallet address. Pick it once, put
                      it in a constant with a comment that says exactly that, and never change
                      it.
                    </p>
                    <p>
                      <strong className="text-slate-900">PRF salt encoding causes silent failures.</strong>{" "}
                      The server must encode the salt as base64url, not plain base64. The client
                      must decode it back to an{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">ArrayBuffer</code>{" "}
                      before handing it to{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">navigator.credentials.create</code>.
                      If you pass a string, the browser silently ignores the PRF extension and{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">clientExtensionResults.prf</code>{" "}
                      comes back undefined. The auth ceremony still succeeds — you just
                      can&apos;t derive the key.
                    </p>
                    <p>
                      <strong className="text-slate-900">User activation must survive the postMessage hop.</strong>{" "}
                      WebAuthn requires transient user activation — the user must have clicked
                      something recently. Call into the iframe{" "}
                      <em>synchronously</em> inside your click handler. Wrap it behind an extra{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">setTimeout</code>{" "}
                      or unrelated{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">await</code>{" "}
                      and the activation window closes before the iframe sees it.
                    </p>
                    <p>
                      <strong className="text-slate-900">A valid session is not a signing authorization.</strong>{" "}
                      The passkey ceremony in the iframe is what unlocks the wallet — not the
                      server session. Keep those two things separate in your architecture. The
                      session says who the user is; the passkey says they&apos;re present and
                      consenting to sign right now.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-bold text-slate-900">
                      You&apos;re done when
                    </h2>
                    <ul className="list-disc pl-6 space-y-2 marker:text-[#239aaa]">
                      <li>Repeated sign-ins with the same passkey produce the same wallet address.</li>
                      <li>
                        No logs, network payloads, or telemetry events contain PRF output or the
                        derived private key.
                      </li>
                      <li>
                        Wallet operations prompt for biometric approval even when the user has an
                        active app session.
                      </li>
                      <li>
                        At least one full transaction completes through the Public Relayer without
                        the user holding native gas.
                      </li>
                      <li>
                        A user who registers, then clears all passkeys, can recover their wallet
                        address using the recovery phrase.
                      </li>
                    </ul>
                  </section>
                </>
              ) : null}

              {!isSkillsPage &&
                !isDocsHome &&
                !isPasskeyQuickstartPage &&
                !isRelayerSupportedNetworksPage &&
                !isRelayerFirstJsonRpcPage &&
                !isDevPlatformAuthenticationPage &&
                !isDevPlatformApiKeysEnvironmentsPage &&
                doc.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-headline text-xl font-bold text-slate-900">
                    {section.heading}
                  </h2>
                  {section.figures?.length ? (
                    <div className="space-y-3">
                      {section.figures.map((fig, figIdx) => (
                        <img
                          key={`${section.heading}-figure-${figIdx}`}
                          src={fig.src}
                          alt={fig.alt}
                          className={
                            fig.className ?? "w-full rounded-lg border border-slate-200"
                          }
                          loading="lazy"
                          decoding="async"
                        />
                      ))}
                    </div>
                  ) : null}
                  {section.videoEmbeds?.length ? (
                    <div className="space-y-3">
                      {section.videoEmbeds.map((video, videoIdx) => (
                        <iframe
                          key={`${section.heading}-video-${videoIdx}`}
                          src={video.src}
                          title={video.title}
                          className={
                            video.className ??
                            "w-full aspect-video rounded-lg border border-slate-200"
                          }
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      ))}
                    </div>
                  ) : null}
                  {renderDocCodeBlocks(
                    section.leadingCodeBlocks,
                    `${section.heading}-lead`,
                  )}
                  {isDevPlatformOverviewPage &&
                  section.heading === "Fastest way to get started" ? (
                    <CopyCommandRow
                      label="Install 1shot-api skill"
                      command="npx skills add 1Shot-API/skills/1shot-api"
                    />
                  ) : null}
                  {isDevPlatformSmartContractsPage &&
                  section.heading === "Smart Contract Methods" &&
                  section.paragraphs?.length ? (
                    <div className="overflow-hidden rounded-xl border border-blue-200 bg-blue-50/40">
                      <div className="flex items-center gap-2 border-b border-blue-200 bg-blue-100/70 px-4 py-2">
                        <Icon name="info" className="text-[18px] text-blue-600" />
                        <span className="text-sm font-semibold text-slate-900">Note</span>
                      </div>
                      <div className="px-4 py-4">
                        <p>{renderParagraphWithLinks(section.paragraphs[0])}</p>
                      </div>
                    </div>
                  ) : null}
                  {section.paragraphs?.map((paragraph, idx) => (
                    isDevPlatformSmartContractsPage &&
                    section.heading === "Smart Contract Methods" &&
                    idx === 0 ? null : (
                    <p key={`${section.heading}-paragraph-${idx}`}>
                      {renderParagraphWithLinks(paragraph)}
                    </p>
                    )
                  ))}
                  {renderDocCodeBlocks(section.codeBlocks, `${section.heading}-code`)}
                  {section.trailParagraphs?.map((paragraph, idx) => (
                    <p key={`${section.heading}-trail-${idx}`}>
                      {renderParagraphWithLinks(paragraph)}
                    </p>
                  ))}
                  {isDevPlatformWebhooksPage && section.heading === "Example payload" ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-950 p-3 sm:p-4">
                      <pre className="max-h-[min(70vh,840px)] overflow-auto text-[11px] leading-relaxed text-slate-100 [scrollbar-color:rgba(148,163,184,0.45)_transparent] sm:text-xs md:text-[13px]">
                        <code>{devPlatformWebhookSampleFormatted}</code>
                      </pre>
                    </div>
                  ) : null}
                  {isDevPlatformOverviewPage &&
                  section.heading === "Fastest way to get started" ? (
                    <div className="pt-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href="https://cursor.com/en-US/install-mcp?name=1Shot%20API&config=eyJ1cmwiOiJodHRwczovL21jcC4xc2hvdGFwaS5jb20vbWNwIiwidHJhbnNwb3J0Ijoic3RyZWFtYWJsZUh0dHAiLCJhdXRoIjp7IkNMSUVOVF9JRCI6IlA1SmR1dzgwdnBWQUlOZ1c4bG5Od2dhazlBTGdmQklTIiwic2NvcGVzIjpbIm9wZW5pZCIsInByb2ZpbGUiLCJlbWFpbCIsIm9mZmxpbmVfYWNjZXNzIl19LCJoZWFkZXJzIjp7fX0%3D"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex transition-transform hover:-translate-y-0.5"
                          aria-label="Add 1Shot API MCP to Cursor"
                        >
                          <img
                            src="/images/logos/agents/add-to-cursor.svg"
                            alt="Add to Cursor"
                            width={140}
                            height={32}
                            decoding="async"
                            className="h-8 w-auto"
                          />
                        </a>
                        <a
                          href="https://replit.com/integrations?mcp=eyJkaXNwbGF5TmFtZSI6IjFTaG90IEFQSSIsImJhc2VVcmwiOiJodHRwczovL21jcC4xc2hvdGFwaS5jb20vbWNwIn0="
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex transition-transform hover:-translate-y-0.5"
                          aria-label="Add 1Shot API MCP to Replit"
                        >
                          <img
                            src="/images/logos/agents/add-to-replit.svg"
                            alt="Add to Replit"
                            width={140}
                            height={36}
                            decoding="async"
                            className="h-9 w-auto"
                          />
                        </a>
                      </div>
                    </div>
                  ) : null}
                  {isDevPlatformOverviewPage &&
                  section.heading === "Recommended onboarding sequence" ? (
                    <div className="grid sm:grid-cols-2 gap-3">
                      {devPlatformOverviewQuickLinks.map((quickLink, index) => (
                        <Link
                          key={quickLink.href}
                          href={quickLink.href}
                          className="group rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 hover:bg-white hover:border-cyan-200 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-cyan-50 px-1.5 text-[11px] font-bold text-[#239aaa]">
                                {(index + 1).toString().padStart(2, "0")}
                              </span>
                              <span className="text-sm font-semibold text-slate-800 truncate">
                                {quickLink.label}
                              </span>
                            </div>
                            <Icon
                              name="arrow_forward"
                              className="text-[16px] text-[#239aaa] group-hover:translate-x-0.5 transition-transform shrink-0"
                            />
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : section.bullets?.length ? (
                    isDevPlatformSmartContractsPage &&
                    section.heading === "Importing contract methods" ? (
                      <ol className="list-decimal pl-6 space-y-1 marker:text-[#239aaa]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{renderParagraphWithLinks(bullet)}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="list-disc pl-6 space-y-1 marker:text-[#239aaa]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{renderParagraphWithLinks(bullet)}</li>
                        ))}
                      </ul>
                    )
                  ) : null}
                  {section.orderedBullets?.length ? (
                    <ol className="list-decimal pl-6 space-y-2 marker:text-[#239aaa]">
                      {section.orderedBullets.map((item, ordIdx) => (
                        <li key={`${section.heading}-ord-${ordIdx}`}>
                          {renderParagraphWithLinks(item)}
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  {section.cards?.length ? (
                    <div className="grid gap-3 sm:grid-cols-2 pt-1">
                      {section.cards.map((card) => (
                        <Link
                          key={card.href}
                          href={card.href}
                          className="group rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-4 hover:bg-white hover:border-cyan-200 transition-colors flex flex-col gap-2"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="font-headline text-base font-bold text-slate-900">
                              {card.title}
                            </span>
                            <Icon
                              name="arrow_forward"
                              className="text-[18px] text-[#239aaa] shrink-0 group-hover:translate-x-0.5 transition-transform"
                            />
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {card.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                  {isGasAbstractionQuickstartPage &&
                  section.heading === "Step 1: Discover relayer capabilities" ? (
                    <div className="pt-2">
                      <RelayerCapabilitiesCommandRow />
                    </div>
                  ) : null}
                  {isGasAbstractionQuickstartPage &&
                  section.heading === "Step 2 (Option A): Quote fee and lock context" ? (
                    <div className="space-y-2 pt-2">
                      <RelayerFeeDataCommandRow />
                    </div>
                  ) : null}
                  {isGasAbstractionQuickstartPage &&
                  section.heading === "Step 2 (Option B): Estimate fee from a signed bundle" ? (
                    <div className="space-y-2 pt-2">
                      <RelayerEstimateCommandRow />
                    </div>
                  ) : null}
                  {isGasAbstractionQuickstartPage &&
                  section.heading === "Step 3: Build and send the transaction bundle" ? (
                    <div className="pt-2">
                      <RelayerDelegationBuilder />
                    </div>
                  ) : null}
                  {isGasAbstractionQuickstartPage &&
                  section.heading === "Step 4: Track execution to terminal state" ? (
                    <div className="pt-2">
                      <RelayerStatusLookup />
                    </div>
                  ) : null}
                  {isGasAbstractionQuickstartPage &&
                  section.heading === "What you need before starting" ? (
                    <section className="space-y-3 pt-1">
                      <h2 className="font-headline text-xl font-bold text-slate-900">Lifecycle</h2>
                      <p className="text-slate-600">
                        The end-to-end flow from account authorization to confirmed relay status.
                      </p>
                      <PublicRelayerLifecycleDiagram />
                    </section>
                  ) : null}
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

