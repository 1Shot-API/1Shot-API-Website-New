import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { ReactNode } from "react";

import { Footer } from "../../components/Footer";
import { Icon } from "../../components/Icon";
import { JsonLd } from "../../components/JsonLd";
import { Nav } from "../../components/Nav";
import {
  SITE_NAME,
  SITE_URL,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../../lib/site";
import { CopyCommandRow } from "../components/CopyCommandRow";
import { DocNoteBlock } from "../components/DocNoteBlock";
import { HighlightedCodeBlock } from "../components/HighlightedCodeBlock";
import { OpenApiRenderer } from "../components/OpenApiRenderer";
import { OpenRpcRenderer } from "../components/OpenRpcRenderer";
import { RelayerCapabilitiesCommandRow } from "../components/RelayerCapabilitiesCommandRow";
import { RelayerDelegationBuilder } from "../components/RelayerDelegationBuilder";
import { RelayerEstimateCommandRow } from "../components/RelayerEstimateCommandRow";
import { RelayerFeeDataCommandRow } from "../components/RelayerFeeDataCommandRow";
import { RelayerStatusLookup } from "../components/RelayerStatusLookup";
import { RemoteCodeBlock } from "../components/RemoteCodeBlock";
import devPlatformWebhookSample from "../data/dev-platform-webhook-sample.json";
import { DOC_NAV_GROUPS, DOC_PAGES, type DocPage } from "../docs-content";
import { docMetaDescription } from "../lib/doc-meta";

const devPlatformWebhookSampleFormatted = JSON.stringify(
  devPlatformWebhookSample,
  null,
  2,
);

function toDocPath(slug?: string[]): string {
  if (!slug || !slug.length) return "/docs";
  return `/docs/${slug.join("/")}`;
}

function getDoc(path: string): DocPage | undefined {
  return DOC_PAGES[path];
}

function docSectionId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function renderParagraphWithLinks(paragraph: string): ReactNode {
  const regex = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(paragraph);

  while (match) {
    const [fullMatch, inlineCode, boldText, label, href] = match;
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
    } else if (boldText) {
      nodes.push(
        <strong
          key={`bold-${match.index}`}
          className="font-semibold text-slate-900"
        >
          {renderParagraphWithLinks(boldText)}
        </strong>,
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
            <p className="text-sm font-semibold text-slate-700">
              {block.label}
            </p>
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
              Sign EIP-7702 authorization for a stateless delegator smart
              account.
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              2
            </span>
            <p className="text-sm font-semibold text-slate-900">
              Sign delegation and fee scope
            </p>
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
                  {
                    label: "USDG",
                    src: "/images/logos/tokens/GlobalDollarUSDG.svg",
                  },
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
                    <span className="text-[11px] font-semibold text-slate-700">
                      {token.label}
                    </span>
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
              Sign delegation/caveats for fee payment and the target onchain
              execution.
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              3
            </span>
            <p className="text-sm font-semibold text-slate-900">
              Submit to the public relayer
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-center text-sm font-semibold text-slate-900">
              EVM Account
            </div>
            <div className="flex justify-center">
              <Icon
                name="arrow_forward"
                className="text-[18px] text-slate-500"
              />
            </div>
            <div className="rounded-lg border-2 border-[#239aaa] bg-cyan-50 px-3 py-2 text-center text-sm font-bold text-[#1d7f8d]">
              1Shot Public Relayer
            </div>
          </div>
          <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
            <strong className="text-slate-900">POST payload:</strong> delegation
            context, encoded transactions, optional: 7702 authorization +{" "}
            <code>destinationUrl</code>.
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#239aaa] px-2 text-xs font-bold text-white">
              4
            </span>
            <p className="text-sm font-semibold text-slate-900">
              Track lifecycle status
            </p>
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
    {
      key: "usdg",
      label: "USDG",
      logo: "/images/logos/tokens/GlobalDollarUSDG.svg",
    },
    { key: "musd", label: "mUSD", logo: "/images/logos/tokens/mUSD-icon.svg" },
  ] as const;

  type NetworkRow = {
    network: string;
    chainId: string;
    logo: string;
    support: { usdc: boolean; usdt: boolean; usdg: boolean; musd: boolean };
  };

  const mainnetRows: NetworkRow[] = [
    {
      network: "Arc",
      chainId: "5042",
      logo: "/images/logos/networks/Arc_network.png",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
    {
      network: "Ethereum",
      chainId: "1",
      logo: "/images/logos/networks/ethereum-eth-logo.png",
      support: { usdc: true, usdt: true, usdg: true, musd: true },
    },
    {
      network: "Linea",
      chainId: "59144",
      logo: "/images/logos/networks/linea-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: true },
    },
    {
      network: "Arbitrum",
      chainId: "42161",
      logo: "/images/logos/networks/arbitrum-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Optimism",
      chainId: "10",
      logo: "/images/logos/networks/optimism-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "BSC",
      chainId: "56",
      logo: "/images/logos/networks/binance-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Base",
      chainId: "8453",
      logo: "/images/logos/networks/coinbase-base-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Polygon",
      chainId: "137",
      logo: "/images/logos/networks/polygon-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Sonic",
      chainId: "146",
      logo: "/images/logos/networks/Sonic-logo.jpg",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
    {
      network: "Unichain",
      chainId: "130",
      logo: "/images/logos/networks/unichain-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Monad",
      chainId: "143",
      logo: "/images/logos/networks/monad-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Celo",
      chainId: "42220",
      logo: "/images/logos/networks/celo-logo.png",
      support: { usdc: true, usdt: true, usdg: false, musd: false },
    },
    {
      network: "Robinhood",
      chainId: "4663",
      logo: "/images/logos/networks/robinhood-logo.png",
      support: { usdc: false, usdt: false, usdg: true, musd: false },
    },
    {
      network: "Solana",
      chainId: "solana:mainnet",
      logo: "/images/logos/networks/solana-logo.svg",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
  ];

  const testnetRows: NetworkRow[] = [
    {
      network: "Arc Testnet",
      chainId: "5042002",
      logo: "/images/logos/networks/Arc_network.png",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
    {
      network: "Base Sepolia",
      chainId: "84532",
      logo: "/images/logos/networks/coinbase-base-logo.png",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
    {
      network: "Ethereum Sepolia",
      chainId: "11155111",
      logo: "/images/logos/networks/ethereum-eth-logo.png",
      support: { usdc: true, usdt: false, usdg: false, musd: false },
    },
    {
      network: "Solana Devnet",
      chainId: "solana:devnet",
      logo: "/images/logos/networks/solana-logo.svg",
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
                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  Network
                </th>
                {tokens.map((token) => (
                  <th
                    key={token.key}
                    className="px-4 py-3 text-center font-semibold text-slate-700"
                  >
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
                <tr
                  key={row.network}
                  className="border-b border-slate-100 last:border-b-0"
                >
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
                    <td
                      key={`${row.network}-${token.key}`}
                      className="px-4 py-3 text-center"
                    >
                      {row.support[token.key] ? (
                        <Icon
                          name="check_circle"
                          className="text-emerald-600 text-[20px]"
                        />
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
        <h2 className="font-headline text-xl font-semibold text-slate-900">
          Production (mainnet)
        </h2>
        <p className="text-sm text-slate-600">
          JSON-RPC endpoint:{" "}
          <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
            https://relayer.1shotapi.com/relayers
          </code>
          . Pass the chain id in <code>relayer_getCapabilities</code> params —
          there is no network switch on the URL path.
        </p>
        {renderNetworkTable(mainnetRows)}
      </section>

      <section className="space-y-4">
        <h2 className="font-headline text-xl font-semibold text-slate-900">
          Testnet (development)
        </h2>
        <p className="text-sm text-slate-600">
          JSON-RPC endpoint:{" "}
          <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
            https://relayer.1shotapi.dev/relayers
          </code>
          . Use Base Sepolia (recommended), Ethereum Sepolia, or Solana
          devnet for iteration before moving to mainnet. Get testnet USDC from
          the{" "}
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
        Source of truth is the live relayer response from{" "}
        <code>relayer_getCapabilities</code>. Token checkmarks above are
        indicative — always confirm addresses and support at runtime.
      </p>
      <RelayerCapabilitiesCommandRow
        extraOptions={[
          {
            id: "solana:mainnet",
            label: "Solana",
            logo: "/images/logos/networks/solana-logo.svg",
          },
          {
            id: "solana:devnet",
            label: "Solana Devnet",
            logo: "/images/logos/networks/solana-logo.svg",
          },
        ]}
      />
    </section>
  );
}

type RouteParams = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata({
  params,
}: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const path = toDocPath(slug);
  const doc = getDoc(path);
  if (!doc) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }

  const title = `${doc.title} | 1Shot Docs`;
  const metaDescription = docMetaDescription(doc);
  const documentTitle = { absolute: title } as const;
  const preview = doc.socialPreview;
  const previewImageUrl = preview
    ? absoluteUrl(encodeURI(preview.src))
    : undefined;

  return {
    title: documentTitle,
    description: metaDescription,
    ...(doc.draft ? { robots: { index: false, follow: false } } : {}),
    alternates: { canonical: path },
    openGraph: {
      title,
      description: metaDescription,
      url: absoluteUrl(path),
      type: "article",
      siteName: SITE_NAME,
      ...(preview && previewImageUrl
        ? {
            images: [
              {
                url: previewImageUrl,
                width: preview.width,
                height: preview.height,
                alt: preview.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      ...TWITTER_CARD_BASE,
      title,
      description: metaDescription,
      ...(preview && previewImageUrl
        ? {
            images: [{ url: previewImageUrl, alt: preview.alt }],
          }
        : {}),
    },
  };
}

export default async function DocsPage({ params }: RouteParams) {
  const { slug } = await params;
  const path = toDocPath(slug);
  if (path === "/docs/quickstarts/gas-sponsorship-eip7702") {
    redirect("/docs/quickstarts/gas-sponsorship-eip7710");
  }
  if (path === "/docs/quickstarts/passkey-wallet-prf") {
    redirect("/docs/quickstarts/1shot-wallet");
  }
  const doc = getDoc(path);
  if (!doc) notFound();
  const isDevPlatformSpecPage = path === "/docs/api-reference/dev-platform";
  const isPublicRelayerSpecPage = path === "/docs/api-reference/public-relayer";
  const isDocsHome = path === "/docs";
  const isSkillsPage = path === "/docs/skills";
  const is1ShotWalletQuickstartPage = path === "/docs/quickstarts/1shot-wallet";
  const isGasAbstractionQuickstartPage =
    path === "/docs/quickstarts/gas-sponsorship-eip7710";
  const isRelayerSupportedNetworksPage =
    path === "/docs/relayer/get-started/overview";
  const isRelayerFirstJsonRpcPage =
    path === "/docs/relayer/get-started/first-json-rpc-call";
  const isRelayerSolanaPage = path === "/docs/relayer/get-started/solana";
  const isDevPlatformOverviewPage =
    path === "/docs/dev-platform/get-started/overview";
  const isDevPlatformServerWalletsPage =
    path === "/docs/dev-platform/get-started/server-wallets";
  const isDevPlatformSmartContractsPage =
    path === "/docs/dev-platform/get-started/smart-contracts";
  const isDevPlatformAuthenticationPage =
    path === "/docs/dev-platform/get-started/authentication";
  const isDevPlatformWebhooksPage =
    path === "/docs/dev-platform/get-started/error-handling";
  const isDevPlatformApiKeysEnvironmentsPage =
    path === "/docs/dev-platform/get-started/api-keys-environments";
  const devPlatformOverviewQuickLinks = [
    {
      label: "Server Wallets",
      href: "/docs/dev-platform/get-started/server-wallets",
    },
    {
      label: "Smart Contracts",
      href: "/docs/dev-platform/get-started/smart-contracts",
    },
    {
      label: "Authentication & Requests",
      href: "/docs/dev-platform/get-started/authentication",
    },
    {
      label: "Webhooks",
      href: "/docs/dev-platform/get-started/error-handling",
    },
  ];

  const articleJsonLd = {
    "@type": "TechArticle",
    headline: doc.title,
    description: docMetaDescription(doc),
    url: absoluteUrl(path),
    ...(doc.socialPreview
      ? { image: absoluteUrl(encodeURI(doc.socialPreview.src)) }
      : {}),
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Docs",
        item: `${SITE_URL}/docs`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: doc.title,
        item: absoluteUrl(path),
      },
    ],
  };

  const docsNav = (
    <nav className="space-y-5">
      {DOC_NAV_GROUPS.map((group) =>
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
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {group.title}
              </h3>
              <Icon name="expand_more" className="text-[16px] text-slate-400" />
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
        ),
      )}
    </nav>
  );

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <Nav />
      <main className="site-main bg-white">
        <div
          className={`max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[260px_1fr] gap-10 ${
            isDocsHome ? "py-16 md:py-24" : "py-12 md:py-16"
          }`}
        >
          <details className="lg:hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <summary className="cursor-pointer list-none flex items-center justify-between">
              <span className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa]">
                Docs Navigation
              </span>
              <Icon name="expand_more" className="text-slate-500" />
            </summary>
            <div className="mt-4 border-t border-slate-200 pt-4">{docsNav}</div>
          </details>

          <aside className="site-sticky-top hidden lg:block lg:sticky self-start h-fit rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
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
              <p
                className={
                  isDocsHome
                    ? "content-page-eyebrow"
                    : "text-[10px] font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3"
                }
              >
                {doc.category}
              </p>
              <h1
                className={
                  isDocsHome
                    ? "content-page-title"
                    : "font-headline text-3xl sm:text-4xl font-semibold text-slate-900 mb-3 leading-tight"
                }
              >
                {doc.title}
              </h1>
              {doc.description || doc.descriptionEmphasisLines?.length ? (
                <div
                  className={
                    isDocsHome
                      ? "content-page-intro space-y-3"
                      : "space-y-3 text-slate-600 text-lg leading-relaxed"
                  }
                >
                  {doc.description ? (
                    <p>{renderParagraphWithLinks(doc.description)}</p>
                  ) : null}
                  {doc.descriptionEmphasisLines?.length ? (
                    <div className="space-y-3 pt-1">
                      {doc.descriptionEmphasisLines.map((line) => (
                        <p key={line.label} className="space-y-1">
                          <strong className="block font-semibold text-slate-900">
                            {line.label}
                          </strong>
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
                            <span className="block font-mono text-base break-all">
                              {line.text}
                            </span>
                          )}
                        </p>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </header>

            <div className="space-y-8 text-slate-700 leading-relaxed">
              {is1ShotWalletQuickstartPage ? (
                <section className="space-y-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5">
                  <h2 className="font-headline text-2xl font-semibold text-slate-900">
                    Recommended first step: load the skill
                  </h2>
                  <p>
                    For best results, install and use the{" "}
                    <code>1shot-wallet</code> skill before implementing this
                    quickstart. It includes proven defaults for OWSProxy setup,
                    configure theming, EIP-1193 integration, and the Host →
                    Branding → Signing architecture.
                  </p>
                  <CopyCommandRow
                    label="Install skill"
                    command="npx skills add 1Shot-API/skills/1shot-wallet -y"
                  />
                </section>
              ) : null}

              {isGasAbstractionQuickstartPage ? (
                <section className="space-y-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5">
                  <h2 className="font-headline text-2xl font-semibold text-slate-900">
                    Recommended first step: load the skill
                  </h2>
                  <p>
                    For best results, install and use the{" "}
                    <code>public-relayer</code> skill before implementing this
                    quickstart. It includes proven guidance for capability
                    discovery, fee quote locking, delegation payloads, and
                    status tracking.
                  </p>
                  <CopyCommandRow
                    label="Install skill"
                    command="npx skills add 1Shot-API/skills/public-relayer"
                  />
                </section>
              ) : null}

              {isRelayerSupportedNetworksPage ? (
                <PublicRelayerSupportedNetworksTable />
              ) : null}

              {isRelayerFirstJsonRpcPage ? (
                <section className="space-y-4">
                  <h2 className="font-headline text-xl font-semibold text-slate-900">
                    Full TypeScript example
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600">
                    Below are two complete examples showing how to do end-to-end
                    gas abstracted transactions on the testnet relayer. You can
                    copy them to a local project. You will need the{" "}
                    <code>@viem</code> and{" "}
                    <code>@metamask/smart-accounts-kit</code> packages
                    installed. You can get testnet USDC from the{" "}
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
                        sourceUrl:
                          "/examples/relayer-first-json-rpc-call-multichain.ts",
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
                  <p className="text-sm sm:text-base text-slate-600">
                    Sponsored Solana uses the same endpoint and a different
                    flow. See{" "}
                    <Link
                      href="/docs/relayer/get-started/solana"
                      className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                    >
                      Solana Sponsorship
                    </Link>
                    .
                  </p>
                </section>
              ) : null}

              {isDevPlatformAuthenticationPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      API Keys
                    </h2>
                    <p>
                      Once you have funded a wallet and configured a contract
                      method, create an onchain transaction by making a POST
                      request to the 1Shot API. First, generate a bearer token
                      from your API key and secret.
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
                      tab in the 1Shot API console. Click Create New Key and
                      give it a name. Keys are active immediately and can be
                      used to generate bearer tokens right away. If a key is
                      deleted, it is immediately and permanently deactivated.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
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
                      flow for authentication. Generate a bearer token with a
                      POST request to{" "}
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
                      A successful request returns status 200 with a JSON
                      payload containing your access token:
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
                      . Bearer tokens expire after 1 hour, so generate a new
                      token when needed.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Triggering a Transaction
                    </h2>
                    <p>
                      Trigger a transaction with{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        POST https://api.1shotapi.com/v0/methods/
                        {`{CONTRACT_METHOD_ID}`}/execute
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
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        params
                      </code>{" "}
                      must match the input data your contract method endpoint is
                      configured to accept.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      List Available Contract Methods
                    </h2>
                    <p>
                      Get a JSON list of all transactions currently configured
                      for your organization:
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
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Client SDK
                    </h2>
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
                      instead of raw HTTP requests. For agentic coding
                      workflows, use it in combination with the 1Shot API skill
                      and MCP server.
                    </p>
                  </section>
                </>
              ) : null}

              {isDevPlatformApiKeysEnvironmentsPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      API Keys by Environment
                    </h2>
                    <p>
                      Use separate API credentials for local development,
                      staging, and production. This prevents accidental
                      cross-environment transactions and makes revocation safer
                      if a key is exposed.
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
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Secret Storage and Config
                    </h2>
                    <p>
                      Never hardcode client secrets. Store credentials in
                      environment variables or a managed secrets system and
                      inject them at runtime.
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
                      Add secret files to git ignore and keep production
                      credentials in your deployment platform secret manager.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Generate Tokens Server-Side
                    </h2>
                    <p>
                      Mint bearer tokens from your backend using client
                      credentials. Avoid exposing API client secrets in browser
                      code.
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
                      Access tokens expire after one hour, so refresh when
                      expired or when the API returns an authentication failure.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Example Calls with Environment Variables
                    </h2>
                    <p>
                      Use environment variables in scripts and CI jobs to avoid
                      embedding secrets directly in commands.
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
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Rotation and Revocation Workflow
                    </h2>
                    <ol className="list-decimal pl-6 space-y-2 marker:text-[#239aaa]">
                      <li>
                        Create a new key for the same environment and service.
                      </li>
                      <li>
                        Deploy with both old and new credentials supported
                        during cutover.
                      </li>
                      <li>
                        Verify token minting and transaction execution with the
                        new key.
                      </li>
                      <li>
                        Delete the old key once all workloads are using the new
                        one.
                      </li>
                    </ol>
                    <p>
                      Deleted keys are permanently deactivated, so only remove
                      old keys after rollout checks pass.
                    </p>
                  </section>
                </>
              ) : null}

              {isSkillsPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
                      Skill-driven development workflow
                    </h2>
                    <p>
                      1Shot skills are designed for agentic coding: you define
                      the build objective, install the right skill context, and
                      ask your coding agent for production-ready implementation
                      output in small, verifiable steps.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
                      Install commands
                    </h2>
                    <div className="space-y-3">
                      <CopyCommandRow
                        label="1Shot Wallet skill"
                        command="npx skills add 1Shot-API/skills/1shot-wallet"
                      />
                      <CopyCommandRow
                        label="Public relayer skill"
                        command="npx skills add 1Shot-API/skills/public-relayer"
                      />
                      <CopyCommandRow
                        label="Dev platform skill"
                        command="npx skills add 1Shot-API/skills/1shot-api"
                      />
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
                      Pick the right skill
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-3">
                          <Icon name="fingerprint" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-semibold text-slate-900 mb-2">
                          1shot-wallet
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm marker:text-[#239aaa]">
                          <li>Embed wallet.1shotapi.com via OWSProxy</li>
                          <li>configure theming and copy overrides</li>
                          <li>EIP-1193 accounts, signing, and chain methods</li>
                          <li>
                            Credentials RPC and Host → Branding → Signing rules
                          </li>
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-white p-5">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-3">
                          <Icon
                            name="local_gas_station"
                            className="text-[20px]"
                          />
                        </div>
                        <h3 className="font-headline text-lg font-semibold text-slate-900 mb-2">
                          public-relayer
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm marker:text-[#239aaa]">
                          <li>Permissionless gas abstraction</li>
                          <li>EIP-7701/7710 delegation examples</li>
                          <li>
                            Fee quotes, capability discovery, and status
                            tracking
                          </li>
                          <li>
                            Single-chain and multichain execution patterns
                          </li>
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:col-span-2">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-3">
                          <Icon name="api" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-semibold text-slate-900 mb-2">
                          1shot-api
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm marker:text-[#239aaa]">
                          <li>Server wallets and transaction execution</li>
                          <li>Smart contract read/write/simulate flows</li>
                          <li>
                            Webhooks, delegated execution, x402 facilitator
                          </li>
                          <li>1Shot API MCP setup and account configuration</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
                      Best practice: pick the right skill for the job
                    </h2>
                    <ol className="list-decimal pl-6 space-y-2 marker:text-[#239aaa]">
                      <li>
                        <strong className="text-slate-900">
                          Integrating the embedded wallet:
                        </strong>{" "}
                        use <code>1shot-wallet</code> when you need a
                        non-custodial embedded wallet with no vendor lock-in or
                        signature fees. Gas abstraction and delegated
                        transaction are built-in.
                      </li>
                      <li>
                        <strong className="text-slate-900">
                          Adding gas abstraction:
                        </strong>{" "}
                        use <code>public-relayer</code> to implement
                        capabilities discovery, fee quoting, single/multichain
                        submission, and status tracking when you are adding gas
                        abstraction to existing wallet infrastructure.
                      </li>
                      <li>
                        <strong className="text-slate-900">
                          Need server wallets:
                        </strong>{" "}
                        use <code>1shot-api</code> for building custom onchain
                        solutions that require onchain reads and writes. You
                        will need to sign up for a{" "}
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
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
                      Prompt templates
                    </h2>
                    <div className="space-y-3">
                      {[
                        "Use the 1shot-wallet skill to embed the 1Shot embedded wallet in my site. Capture all wallet events in my google analytics account.",
                        "Use the public-relayer skill to execute delegations from my agent. Ensure it fetches fee quotes and confirms the feeCollector and targetAddress before submitting the transaction. Leverage the quote context to lock in fee quotes.",
                        "Use the 1shot-api skill to implement server wallet creation plus execution endpoint in TypeScript. Return: Plan, Code, Config, Validation, Risks.",
                      ].map((template) => (
                        <div
                          key={template}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                        >
                          <code className="text-sm text-slate-800 break-words">
                            {template}
                          </code>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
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
                        href="/.well-known/skills/1shot-wallet/SKILL.md"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        1shot-wallet SKILL.md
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
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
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
                              fig.className ??
                              "w-full rounded-lg border border-slate-200"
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
                    {renderDocCodeBlocks(
                      section.codeBlocks,
                      `${section.heading}-code`,
                    )}
                    {section.notes?.map((note, idx) => (
                      <DocNoteBlock key={`${section.heading}-note-${idx}`}>
                        {renderParagraphWithLinks(note)}
                      </DocNoteBlock>
                    ))}
                    {section.trailParagraphs?.map((paragraph, idx) => (
                      <p key={`${section.heading}-trail-${idx}`}>
                        {renderParagraphWithLinks(paragraph)}
                      </p>
                    ))}
                    {section.bullets?.length ? (
                      <ul className="list-disc pl-6 space-y-1 marker:text-[#239aaa]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>
                            {renderParagraphWithLinks(bullet)}
                          </li>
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
                              <span className="font-headline text-base font-semibold text-slate-900">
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
                  <h2 className="font-headline text-xl font-semibold text-slate-900">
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
                        <Icon
                          name="arrow_downward"
                          className="text-[22px] text-slate-500"
                        />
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
                            <Icon
                              name="arrow_forward"
                              className="text-[18px] text-slate-500"
                            />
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
                        <Icon
                          name="arrow_downward"
                          className="text-[22px] text-slate-500"
                        />
                      </div>
                      <div className="rounded-xl border border-slate-300 bg-white px-4 py-5 text-center">
                        <p className="font-semibold text-slate-900">
                          Blockchain
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              ) : null}

              {isDocsHome ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
                      Choose your path
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Link
                        href="/docs/quickstarts/1shot-wallet"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon name="fingerprint" className="text-[20px]" />
                        </div>
                        <h3 className="font-headline text-lg font-semibold text-slate-900 mb-2">
                          1Shot Wallet
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Embed a free, permissionless passkey wallet via iframe
                          — no developer account needed and no user account
                          limits.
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
                        href="/docs/quickstarts/gas-sponsorship-eip7710"
                        className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-cyan-200 hover:shadow-sm transition-all"
                      >
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-50 text-[#239aaa] mb-4">
                          <Icon
                            name="local_gas_station"
                            className="text-[20px]"
                          />
                        </div>
                        <h3 className="font-headline text-lg font-semibold text-slate-900 mb-2">
                          Gas abstraction (public relayer)
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Execute delegated intents, pay for gas in stablecoins.
                          Integrate the permissionless relayer with
                          EIP-7702/7710 permission contexts. No signups or
                          pre-funding needed.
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
                        <h3 className="font-headline text-lg font-semibold text-slate-900 mb-2">
                          Server wallets and onchain reads
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">
                          Build what you need with server wallets, onchain
                          reads, transaction history, custom webhooks and team
                          management.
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
                    <h2 className="font-headline text-2xl font-semibold text-slate-900">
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
                            <Icon
                              name={quickLink.icon}
                              className="text-[18px]"
                            />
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
                      Rendering live from{" "}
                      <code>/openapi/m2mGatewaySpec.yaml</code>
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

              {is1ShotWalletQuickstartPage ? (
                <>
                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Why 1Shot Wallet
                    </h2>
                    <p>
                      1Shot Wallet is free and permissionless. Embed{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        https://wallet.1shotapi.com/
                      </code>{" "}
                      with{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        @1shotapi/ows-provider
                      </code>{" "}
                      — no developer account, no API keys, no signup. Users
                      unlock the same passkey-backed account across different
                      apps without installing a browser extension. Gas
                      abstraction is built in, so users can pay for gas in
                      supported stablecoins — see{" "}
                      <a
                        href="/docs/relayer/get-started/overview"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        Supported Networks
                      </a>{" "}
                      for the available chains and fee tokens.
                    </p>
                    <p>
                      The wallet is built around the{" "}
                      <a
                        href="https://github.com/w3c/webauthn/blob/main/explainers/prf-extension.md"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 hover:text-[#0a5e9f]"
                      >
                        WebAuthn PRF extension
                      </a>
                      : signing happens client-side in an isolated Signing
                      iframe (implemented in pure javascript with no
                      dependencies), so 1Shot Wallet will never charge for MAUs
                      or signing operations.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Integrate 1Shot Wallet
                    </h2>
                    <p>
                      Install the Host Layer packages, create an{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        OWSProxy
                      </code>{" "}
                      pointed at the hosted Branding Layer, then connect via
                      EIP-1193. Always embed Host → Branding → Signing — never
                      point your host at{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        /signer/
                      </code>{" "}
                      directly.
                    </p>
                    <CopyCommandRow
                      label="Install packages"
                      command="npm install @1shotapi/ows-provider @1shotapi/ows-types viem"
                    />
                    <HighlightedCodeBlock
                      language="typescript"
                      code={`import { OWSProxy } from "@1shotapi/ows-provider";
import { createWalletClient, custom } from "viem";
import { mainnet } from "viem/chains";

const WALLET_URL = "https://wallet.1shotapi.com/";

const container = document.getElementById("wallet-container")!;
const proxy = await OWSProxy.create(container, WALLET_URL);

// Optional: theme / copy before showing the flyout
await proxy.rpc("configure", {
  copy: { productName: "Acme Wallet", tagline: "Powered by 1Shot" },
  theme: { primary: "oklch(0.45 0.18 250)" },
});

proxy.showWallet();

// Use proxy.ethereum as a standard EIP-1193 provider with viem
const walletClient = createWalletClient({
  chain: mainnet,
  transport: custom(proxy.ethereum),
});

const [address] = await walletClient.requestAddresses();
const signature = await walletClient.signMessage({
  account: address,
  message: "Hello from 1Shot Wallet",
});`}
                    />
                    <p>
                      For the full Host API surface —{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        configure
                      </code>
                      , credentials,{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        showWallet
                      </code>
                      /
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        hideWallet
                      </code>
                      , and local HTTPS notes — use the{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        1shot-wallet
                      </code>{" "}
                      skill (install command above) or read{" "}
                      <a
                        href="/.well-known/skills/1shot-wallet/SKILL.md"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        /.well-known/skills/1shot-wallet/SKILL.md
                      </a>
                      .
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Focus mode
                    </h2>
                    <p>
                      By default the wallet opens in{" "}
                      <strong className="text-slate-900">General</strong> mode
                      (network selector + tabs). Use{" "}
                      <strong className="text-slate-900">Focus mode</strong>{" "}
                      when your app should lock the shell to a single chain and
                      asset — for example a checkout or token detail flow —
                      without asking the user to confirm. That keeps the
                      experience on-task and conserves attention: users see only
                      the asset that matters for the current step in your app,
                      not the fully featured multi-chain wallet.
                    </p>
                    <HighlightedCodeBlock
                      language="typescript"
                      code={`// Lock to one chain + asset (no user confirmation)
await proxy.rpc("focusWallet", {
  chainId: "0x4cef52", // Arc Testnet
  assetAddress: "0x3600000000000000000000000000000000000000", // USDC
});
proxy.showWallet();

// Restore general mode (keeps the current chain)
await proxy.rpc("unfocusWallet");`}
                    />
                    <p>
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        focusWallet
                      </code>{" "}
                      switches the active chain, sets the focused asset, and
                      opens the Asset Details shell.{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        unfocusWallet
                      </code>{" "}
                      clears focus and returns to the network selector + tabs.
                      Try both in the{" "}
                      <a
                        href="/playground"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        playground
                      </a>
                      .
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Test and customize in the playground
                    </h2>
                    <p>
                      Open the{" "}
                      <a
                        href="/playground"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        wallet playground
                      </a>{" "}
                      to try EIP-1193 flows (connect, sign, send), preview
                      branding in <strong>Design</strong> mode, and explore OID4
                      credential demos before shipping your integration.
                    </p>
                    <p>
                      When you are ready to add gas abstraction, continue with
                      the{" "}
                      <a
                        href="/docs/quickstarts/gas-sponsorship-eip7710"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        Gas Abstraction quickstart
                      </a>
                      .
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      USDC bridging
                    </h2>
                    <p>
                      The wallet ships built-in{" "}
                      <a
                        href="https://www.circle.com/cross-chain-transfer-protocol"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        Circle CCTP V2
                      </a>{" "}
                      bridging for native USDC. Users can bridge from Asset
                      Details, or your Host can open the same flow with the{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        bridge
                      </code>{" "}
                      RPC — gasless source burns via the Public Relayer,
                      destination mint via Circle Forwarding Service.
                    </p>
                    <HighlightedCodeBlock
                      language="typescript"
                      code={`// Open bridge — user picks amount, source, and destination
await proxy.rpc("bridge", {});

// Or pre-fill params (decimal EVM chain IDs)
await proxy.rpc("bridge", {
  amount: "10.50",
  sourceChainId: 8453,
  destinationChainId: 42161,
});`}
                    />
                    <p>
                      See{" "}
                      <a
                        href="/docs/embedded-wallet/usdc-bridging"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        Embedded Wallet: USDC Bridging
                      </a>{" "}
                      for fees, customization, webhooks, and playground testing.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Clear signing
                    </h2>
                    <p>
                      Other contract calls and typed messages use{" "}
                      <a
                        href="https://eips.ethereum.org/EIPS/eip-7730"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 hover:text-[#0a5e9f]"
                      >
                        ERC-7730
                      </a>{" "}
                      clear signing when a descriptor matches. The consent
                      screen shows the intent — token, amount, spender,
                      recipient — with a line that the description comes from
                      the ERC-7730 registry.
                    </p>
                    <p>
                      A decoded token transfer, Sign-In with Ethereum, and a
                      batched{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        wallet_sendCalls
                      </code>{" "}
                      keep their own screens. When the registry has no match,
                      the wallet keeps the generic transaction or message view,
                      and signing still completes.
                    </p>
                    <p>
                      Descriptors come from the{" "}
                      <a
                        href="/docs/relayer/get-started/clear-signing"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        1Shot Public Relayer
                      </a>
                      , which stays current with the official{" "}
                      <a
                        href="https://github.com/ethereum/clear-signing-erc7730-registry"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0c6bb8] underline decoration-[#0c6bb8]/60 underline-offset-2 hover:text-[#0a5e9f]"
                      >
                        Ethereum clear-signing registry
                      </a>
                      .
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Branding Customization
                    </h2>
                    <p>
                      Brand the embedded wallet from your Host with{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        proxy.rpc(&quot;configure&quot;, options)
                      </code>{" "}
                      — theme colors, product name and tagline, consent modal
                      copy, feature flags, and dark mode. Options are partially
                      merged, so you can call{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        configure
                      </code>{" "}
                      again when your app theme changes.
                    </p>
                    <p>
                      The marketing site homepage and wallet page embeds, plus
                      the playground <strong>Design</strong> mode, all use the
                      same API. See{" "}
                      <a
                        href="/docs/embedded-wallet/customization"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        Embedded Wallet: Customization
                      </a>{" "}
                      for the full{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        theme
                      </code>
                      ,{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        copy
                      </code>
                      , and{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        features
                      </code>{" "}
                      reference.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="font-headline text-xl font-semibold text-slate-900">
                      Analytics &amp; Observability
                    </h2>
                    <p>
                      The Branding Layer publishes product telemetry to your Host
                      over{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        proxy.analytics
                      </code>{" "}
                      when users create accounts, sign, send transactions, issue
                      or present credentials, or grant delegations. Subscribe
                      after{" "}
                      <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                        OWSProxy.create()
                      </code>{" "}
                      and forward events to GA4, Segment, PostHog, or your own
                      backend — including on-chain fields such as wallet
                      addresses and transaction hashes when your analytics
                      stack needs them.
                    </p>
                    <p>
                      The 1Shot marketing site uses the same client-side pattern
                      on the homepage, wallet page, and playground. See{" "}
                      <a
                        href="/docs/embedded-wallet/analytics"
                        className="text-[#1d7f8d] underline decoration-[#1d7f8d]/60 underline-offset-2 hover:text-[#176b76]"
                      >
                        Embedded Wallet: Analytics
                      </a>{" "}
                      for the full subscribe → forward → GA4 portal setup
                      procedure.
                    </p>
                  </section>
                </>
              ) : null}

              {!isSkillsPage &&
                !isDocsHome &&
                !is1ShotWalletQuickstartPage &&
                !isRelayerSupportedNetworksPage &&
                !isRelayerFirstJsonRpcPage &&
                !isDevPlatformAuthenticationPage &&
                !isDevPlatformApiKeysEnvironmentsPage &&
                doc.sections.map((section) => (
                  <section
                    key={section.heading}
                    id={docSectionId(section.heading)}
                    className="scroll-mt-24 space-y-3"
                  >
                    {section.level === 3 ? (
                      <h3 className="font-headline text-lg font-semibold text-slate-900">
                        {section.heading}
                      </h3>
                    ) : (
                      <h2 className="font-headline text-xl font-semibold text-slate-900">
                        {section.heading}
                      </h2>
                    )}
                    {section.figures?.length ? (
                      <div className="space-y-3">
                        {section.figures.map((fig, figIdx) => (
                          <img
                            key={`${section.heading}-figure-${figIdx}`}
                            src={fig.src}
                            alt={fig.alt}
                            className={
                              fig.className ??
                              "w-full rounded-lg border border-slate-200"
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
                      <DocNoteBlock>
                        {renderParagraphWithLinks(section.paragraphs[0])}
                      </DocNoteBlock>
                    ) : null}
                    {section.paragraphs?.map((paragraph, idx) =>
                      isDevPlatformSmartContractsPage &&
                      section.heading === "Smart Contract Methods" &&
                      idx === 0 ? null : (
                        <p key={`${section.heading}-paragraph-${idx}`}>
                          {renderParagraphWithLinks(paragraph)}
                        </p>
                      ),
                    )}
                    {isRelayerSolanaPage &&
                    section.heading === "TypeScript example" ? (
                      <RemoteCodeBlock
                        files={[
                          {
                            id: "solana",
                            label: "relayer-solana-sponsored.ts",
                            sourceUrl: "/examples/relayer-solana-sponsored.ts",
                          },
                        ]}
                      />
                    ) : null}
                    {section.bulletsBeforeCode && section.bullets?.length ? (
                      <ul className="list-disc pl-6 space-y-1 marker:text-[#239aaa]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>
                            {renderParagraphWithLinks(bullet)}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {renderDocCodeBlocks(
                      section.codeBlocks,
                      `${section.heading}-code`,
                    )}
                    {section.notes?.map((note, idx) => (
                      <DocNoteBlock key={`${section.heading}-note-${idx}`}>
                        {renderParagraphWithLinks(note)}
                      </DocNoteBlock>
                    ))}
                    {section.trailParagraphs?.map((paragraph, idx) => (
                      <p key={`${section.heading}-trail-${idx}`}>
                        {renderParagraphWithLinks(paragraph)}
                      </p>
                    ))}
                    {isDevPlatformWebhooksPage &&
                    section.heading === "Example payload" ? (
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
                        {devPlatformOverviewQuickLinks.map(
                          (quickLink, index) => (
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
                          ),
                        )}
                      </div>
                    ) : section.bullets?.length && !section.bulletsBeforeCode ? (
                      isDevPlatformSmartContractsPage &&
                      section.heading === "Importing contract methods" ? (
                        <ol className="list-decimal pl-6 space-y-1 marker:text-[#239aaa]">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>
                              {renderParagraphWithLinks(bullet)}
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <ul className="list-disc pl-6 space-y-1 marker:text-[#239aaa]">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>
                              {renderParagraphWithLinks(bullet)}
                            </li>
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
                              <span className="font-headline text-base font-semibold text-slate-900">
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
                    section.heading ===
                      "Step 1: Discover relayer capabilities" ? (
                      <div className="pt-2">
                        <RelayerCapabilitiesCommandRow />
                      </div>
                    ) : null}
                    {isGasAbstractionQuickstartPage &&
                    section.heading ===
                      "Step 2 (Option A): Quote fee and lock context" ? (
                      <div className="space-y-2 pt-2">
                        <RelayerFeeDataCommandRow />
                      </div>
                    ) : null}
                    {isGasAbstractionQuickstartPage &&
                    section.heading ===
                      "Step 2 (Option B): Estimate fee from a signed bundle" ? (
                      <div className="space-y-2 pt-2">
                        <RelayerEstimateCommandRow />
                      </div>
                    ) : null}
                    {isGasAbstractionQuickstartPage &&
                    section.heading ===
                      "Step 3: Build and send the transaction bundle" ? (
                      <div className="pt-2">
                        <RelayerDelegationBuilder />
                      </div>
                    ) : null}
                    {isGasAbstractionQuickstartPage &&
                    section.heading ===
                      "Step 4: Track execution to terminal state" ? (
                      <div className="pt-2">
                        <RelayerStatusLookup />
                      </div>
                    ) : null}
                    {isGasAbstractionQuickstartPage &&
                    section.heading === "What you need before starting" ? (
                      <section className="space-y-3 pt-1">
                        <h2 className="font-headline text-xl font-semibold text-slate-900">
                          Lifecycle
                        </h2>
                        <p className="text-slate-600">
                          The end-to-end flow from account authorization to
                          confirmed relay status.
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
