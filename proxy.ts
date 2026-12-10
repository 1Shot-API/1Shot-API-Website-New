import { type NextRequest , NextResponse } from "next/server";

const PERMANENT_REDIRECTS: Record<string, string> = {
  "/solutions/webauthn-prf-wallet": "/solutions/1shot-wallet",
};

const MARKDOWN_REWRITES: Record<string, string> = {
  "/": "/api/markdown/home",
  "/solutions/devplatform": "/api/markdown/solutions/devplatform",
  "/solutions/gas-relayer": "/api/markdown/solutions/gas-relayer",
  "/solutions/1shot-wallet": "/api/markdown/solutions/1shot-wallet",
  "/pricing": "/api/markdown/pricing",
  "/blog/what-are-embedded-wallets":
    "/api/markdown/blog/what-are-embedded-wallets",
  "/blog/stablecoin-onboarding-conversion":
    "/api/markdown/blog/stablecoin-onboarding-conversion",
  "/blog/who-actually-controls-an-embedded-wallet":
    "/api/markdown/blog/who-actually-controls-an-embedded-wallet",
  "/blog/embedded-wallets-session-keys":
    "/api/markdown/blog/embedded-wallets-session-keys",
  "/blog/gas-abstraction-stablecoin-products":
    "/api/markdown/blog/gas-abstraction-stablecoin-products",
  "/blog/what-is-a-self-custodial-wallet":
    "/api/markdown/blog/what-is-a-self-custodial-wallet",
  "/blog/1shot-wallet-arc-onramp-kit":
    "/api/markdown/blog/1shot-wallet-arc-onramp-kit",
  "/blog/automated-crypto-savings":
    "/api/markdown/blog/automated-crypto-savings",
  "/blog/eth-estimategas-state-overrides":
    "/api/markdown/blog/eth-estimategas-state-overrides",
  "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet":
    "/api/markdown/blog/one-passkey-evm-solana-bitcoin-embedded-wallet",
  "/blog/erc-7730-clear-signing":
    "/api/markdown/blog/erc-7730-clear-signing",
  "/blog/solana-fee-sponsorship":
    "/api/markdown/blog/solana-fee-sponsorship",
  "/blog/1shot-wallet-walletconnect":
    "/api/markdown/blog/1shot-wallet-walletconnect",
  "/blog/solana-server-wallets": "/api/markdown/blog/solana-server-wallets",
  "/blog/1shot-vs-coinbase-cdp": "/api/markdown/blog/1shot-vs-coinbase-cdp",
  "/blog/best-embedded-wallets": "/api/markdown/blog/best-embedded-wallets",
  "/blog/1shot-vs-privy": "/api/markdown/blog/1shot-vs-privy",
  "/blog/1shot-vs-dynamic": "/api/markdown/blog/1shot-vs-dynamic",
  "/blog/1shot-vs-turnkey": "/api/markdown/blog/1shot-vs-turnkey",
};

// RFC 8288 Link headers for agent discovery on the homepage.
// vinext does not apply next.config `headers()` at runtime on Cloudflare,
// so we inject these here instead.
const HOMEPAGE_DISCOVERY_LINKS: ReadonlyArray<string> = [
  '</.well-known/oauth-protected-resource>; rel="oauth-protected-resource"; type="application/json"',
  '</.well-known/openid-configuration>; rel="openid-configuration"; type="application/json"',
  '</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</openrpc/openrpc.json>; rel="service-desc"; type="application/openrpc+json"',
  '</openapi/m2mGatewaySpec.yaml>; rel="service-desc"; type="application/yaml"',
  '</docs/api-reference/public-relayer>; rel="service-doc"; type="text/html"',
  '</docs/api-reference/dev-platform>; rel="service-doc"; type="text/html"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</llms-full.txt>; rel="describedby"; type="text/plain"',
];

function shouldReturnMarkdown(request: NextRequest): boolean {
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  return accept.includes("text/markdown");
}

function attachHomepageDiscoveryLinks(response: NextResponse): void {
  for (const value of HOMEPAGE_DISCOVERY_LINKS) {
    response.headers.append("Link", value);
  }
}

function resolveMarkdownTarget(pathname: string): string | null {
  if (pathname === "/1shotprompts" || pathname.startsWith("/1shotprompts/")) {
    return `/api/markdown${pathname}`;
  }
  return MARKDOWN_REWRITES[pathname] ?? null;
}

export function proxy(request: NextRequest): NextResponse {
  const pathname = request.nextUrl.pathname;
  const redirectTo = PERMANENT_REDIRECTS[pathname];
  if (redirectTo) {
    const url = request.nextUrl.clone();
    url.pathname = redirectTo;
    return NextResponse.redirect(url, 308);
  }

  const target = resolveMarkdownTarget(pathname);
  if (!target) {
    return NextResponse.next();
  }

  const wantsMarkdown =
    (request.method === "GET" || request.method === "HEAD") &&
    shouldReturnMarkdown(request);

  const response = wantsMarkdown
    ? NextResponse.rewrite(new URL(target, request.url))
    : NextResponse.next();

  if (pathname === "/") {
    attachHomepageDiscoveryLinks(response);
  }

  return response;
}

export const config = {
  matcher: [
    "/",
    "/solutions/devplatform",
    "/solutions/gas-relayer",
    "/solutions/1shot-wallet",
    "/pricing",
    "/solutions/webauthn-prf-wallet",
    "/blog/what-are-embedded-wallets",
    "/blog/stablecoin-onboarding-conversion",
    "/blog/who-actually-controls-an-embedded-wallet",
    "/blog/embedded-wallets-session-keys",
    "/blog/gas-abstraction-stablecoin-products",
    "/blog/what-is-a-self-custodial-wallet",
    "/blog/1shot-wallet-arc-onramp-kit",
    "/blog/automated-crypto-savings",
    "/blog/eth-estimategas-state-overrides",
    "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet",
    "/blog/erc-7730-clear-signing",
    "/blog/solana-fee-sponsorship",
    "/blog/1shot-wallet-walletconnect",
    "/blog/solana-server-wallets",
    "/blog/1shot-vs-coinbase-cdp",
    "/blog/best-embedded-wallets",
    "/blog/1shot-vs-privy",
    "/blog/1shot-vs-dynamic",
    "/blog/1shot-vs-turnkey",
    "/1shotprompts",
    "/1shotprompts/:path*",
  ],
};
