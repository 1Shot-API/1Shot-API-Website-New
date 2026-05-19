import { absoluteUrl } from "../../../../lib/site";

const TITLE = "1Shot API | Permissionless Gas Abstraction Relayer";
const DESCRIPTION =
  "Permissionless gas abstraction relayer built on EIP-7702 / 7710 / 7715. Sponsor transactions for any smart-account wallet with no business account and no SDK integration.";

function buildMarkdown(): string {
  const quickstart = absoluteUrl("/docs/quickstarts/gas-sponsorship-eip7710");
  const overview = absoluteUrl("/docs/relayer/get-started/overview");
  const firstCall = absoluteUrl("/docs/relayer/get-started/first-json-rpc-call");
  const permissions = absoluteUrl("/docs/relayer/get-started/permission-context");
  const errors = absoluteUrl("/docs/relayer/get-started/error-handling");
  const apiRef = absoluteUrl("/docs/api-reference/public-relayer");
  const openrpc = absoluteUrl("/openrpc/openrpc.json");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const prfWallet = absoluteUrl("/solutions/webauthn-prf-wallet");
  const home = absoluteUrl("/");

  return `---
title: ${TITLE}
description: ${DESCRIPTION}
---

# ${TITLE}

${DESCRIPTION}

## Permissionless gas abstraction for smart accounts — no SDK, no business signup

Point your app at \`relayer.1shotapi.com/relayers\`, grant an EIP-7710 permission, and include a stablecoin payment for gas. Fully permissionless and fully non-custodial.

### Install the public relayer skill

\`\`\`bash
npx skills add 1Shot-API/skills/public-relayer
\`\`\`

- [View documentation](${quickstart})
- [Public relayer overview](${overview})
- [API reference](${apiRef})

## Why teams choose it

Permissionless gas abstraction built around wallet standards that are already shipping — EIP-7702, EIP-7710, and EIP-7715 — with the operational rigor to run in production.

- **No business account, no SDK** — Just point your app at \`relayer.1shotapi.com\`. No SDKs, no paymasters, and no vendor sign-up — just enterprise-grade gas abstraction.
- **Upgrade + transact in one action** — Upgrade any EOA into an EIP-7702 smart account and execute a gas-abstracted transaction in the same call. One user signature, one atomic action.
- **Sponsor exactly what matters** — Perform 7702 upgrades, token transfers, or DeFi trades; sponsor your users or let them pay in stablecoins they already hold.
- **Non-custodial by design** — EIP-7710 grants are bound by scope, amount, and expiry. Users stay in full control of their keys; you only ever see what they explicitly delegate.

## How a sponsored transaction flows

Save your team and your users money by upgrading to a smart account with EIP-7702. Your user grants an EIP-7710 permission scoped to your app from an EIP-7715 enabled wallet. From that point on, you can submit transactions on their behalf while we provide gas and confirm execution.

- Save up to 50% on gas costs compared to EIP-4337
- Pay your gas tab in USDC, USDT, or any popular stablecoin
- Works with canonical EIP-7710 smart contract deployments

## Any stablecoin. Any network.

Your users pick the token they want to pay with — USDC, USDT, USDG, or the native asset. We bridge, swap, and settle the gas fee under the hood, even when the transaction is executing on a different network than the token sits on.

- Users never need native gas on the destination chain
- Transparent fee quote shown in the currency they're paying with
- Speed tiers map to priority fees — slow, average, or fast
- Works across every EVM chain the relayer supports

## Better together — pair with the WebAuthn PRF Wallet

Combine the relayer with our passkey-derived, XSS-hardened wallet to ship reliable stablecoin payments from day one — no seed phrases, no browser extensions, no custodian in the middle. Users sign in with a passkey; you sponsor the gas.

- Passkey-derived Ethereum key, generated in an isolated iframe
- Pay gas in stablecoins — ETH balances optional
- Zero custodial exposure on either side of the stack

[Explore the WebAuthn PRF Wallet](${prfWallet})

## Transparent relayer pricing — no surprises

Many providers tax growth with MAU-based pricing, charging you for users even when they do not transact. 1Shot only charges when a transaction is confirmed.

- **Under $0.01 gas** — Flat $0.01 fee per transaction. Great for batching.
- **Over $0.01 gas** — 20% premium applied to the network gas cost.

No other charges or hidden fees.

## Compatible with industry-tested smart account wallets

Built on open standards. If a wallet implements the smart account specs, the relayer works with it — no special integration code on your side.

- **OKX Wallet** — Smart account standard
- **MetaMask** — [EIP-7710 smart accounts](https://eips.ethereum.org/EIPS/eip-7710)

## Your users shouldn't need ETH to use your app

Point at \`relayer.1shotapi.com\`, grant a permission, and start sponsoring. No business contract required.

- [Read the gas sponsorship quickstart](${quickstart})
- [Public relayer overview](${overview})
- [First JSON-RPC call](${firstCall})
- [Permission context](${permissions})
- [Error handling](${errors})

## Discover

- [Home](${home})
- [Public relayer (OpenRPC spec)](${openrpc})
- [API reference](${apiRef})
- [API Catalog (Linkset)](${apiCatalog})
- [WebAuthn PRF Wallet](${prfWallet})
`;
}

function createMarkdownHeaders(markdown: string): HeadersInit {
  return {
    "Content-Type": "text/markdown; charset=utf-8",
    "x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
    "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    Vary: "Accept",
  };
}

export async function GET(): Promise<Response> {
  const markdown = buildMarkdown();
  return new Response(markdown, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}

export async function HEAD(): Promise<Response> {
  const markdown = buildMarkdown();
  return new Response(null, {
    status: 200,
    headers: createMarkdownHeaders(markdown),
  });
}
