import { absoluteUrl } from "../../../../lib/site";

const TITLE = "1Shot API | 1Shot Wallet";
const DESCRIPTION =
  "A permissionless, non-custodial embedded wallet for any application.";

function buildMarkdown(): string {
  const quickstart = absoluteUrl("/docs/quickstarts/passkey-wallet-prf");
  const tutorial = absoluteUrl("/docs/tutorials/passkey-wallet-with-gas-sponsorship");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const home = absoluteUrl("/");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const agentSkills = absoluteUrl("/.well-known/agent-skills/index.json");

  return `---
title: ${TITLE}
description: ${DESCRIPTION}
---

# ${TITLE}

${DESCRIPTION}

## The permissionless embedded wallet you own

Stop renting your user layer from middlemen. Ship a customizable embedded wallet experience with no API keys, MAU overhead or user op fees.

### Install the skill

\`\`\`bash
npx skills add 1Shot-API/skills/1shot-wallet
\`\`\`

- [Read the quickstart](${quickstart})
- [Pair with the gas relayer](${gasRelayer})

## Features

### Permissionless Integration

Embed without a developer account.

- No developer account — embeddable across domains
- Compatible with all blockchain networks
- No API keys
- No MAU or user op fees
- Works with standard Web3 libraries like viem and ethers

### Portable Verifiable Credentials

Issue OpenID-compliant credentials to the wallet.

- Issue credentials to a user’s wallet, OpenID compliant
- Progressive disclosure — users only reveal what’s necessary

### Agent Ready

Outcome-scoped permissions for agents.

- EIP-7710 delegations enable outcome-scoped permissions
- Execute strategies when users are offline, protected by onchain enforcers

### Built-in Gas Abstraction

Pay gas in the stablecoins users already hold.

- Transactions can be paid in popular stablecoins (USDC, USDT, USDG, mUSD)
- Sponsor transactions for your users or let them pay from their own stablecoin holdings

## Architecture

Hosted 1Shot Wallet is an Open Wallet Standard (OWS) three-layer stack:

\`\`\`
Host (integrator dapp)     @1shotapi/ows-provider → OWSProxy
  └── Branding iframe      https://wallet.1shotapi.com/
        └── Signing        https://wallet.1shotapi.com/signer/  (same origin)
\`\`\`

Hard rule: the Host never embeds \`/signer/\`.

### Three-layer model

- **Host** — Your dapp embeds Branding with OWSProxy. EIP-1193, credentials RPC, and \`setStyle\`. Never embeds Signing.
- **Branding** (\`wallet.1shotapi.com\`) — Product UX, consent modals, theming, credential UI. Holds no private keys.
- **Signing** (\`/signer/\`) — PRF custody kernel. Passkey → HKDF → secp256k1. Accepts \`postMessage\` only from its nested parent.

### How it works (integrator path)

1. **Embed Branding** — \`OWSProxy.create(container, "https://wallet.1shotapi.com/")\`
2. **Theme with setStyle** — Optional product name, colors, and copy
3. **Passkey + PRF in Signing** — Unlock/sign ceremonies run inside Signing; challenges are generated client-side there, not by your backend
4. **EIP-1193 to your app** — Host receives addresses and signatures only

### Trust boundary

- **Signing:** PRF → HKDF → secp256k1 (and ed25519); \`signDigest\`; WebAuthn challenges via \`crypto.getRandomValues\`
- **Branding:** consent UI, address/credential-id cache, encrypted backup ciphertext in Branding localStorage — no private keys
- **Host:** addresses and signatures only; XSS in the Host cannot reach Signing \`postMessage\`
- Relayer may store encrypted OID4 credential blobs — not wallet private keys

### Native EVM key

PRF inside Signing derives a **native secp256k1 EOA** — not a P-256 smart-wallet workaround. Compatible with standard EVM tooling (viem, ethers, public RPCs). Gas abstraction via the public relayer is complementary; Architecture focuses on custody and Host integration.

## Compare

How 1Shot compares to common embedded-wallet vendors:

| Vendor | Charges per MAU | Charges per user op | Portable |
| --- | --- | --- | --- |
| Privy | yes | yes | [When approved](https://docs.privy.io/wallets/global-wallets/overview) |
| Thirdweb | yes | yes | no |
| Web3Auth | yes | yes | no |
| ZeroDev | yes | yes | no |
| Turnkey | yes | yes | no |
| **1Shot** | **no** | **no** | **yes** |

## Ship a wallet your users — and your security team — can trust

- [Install the skill](https://github.com/1Shot-API/skills) — \`npx skills add 1Shot-API/skills/1shot-wallet\`
- [Read the quickstart](${quickstart})
- [End-to-end tutorial: passkey wallet with gas sponsorship](${tutorial})
- [See it live at 1shotpay.com](https://1shotpay.com)

## Discover

- [Home](${home})
- [Pair with the gas relayer](${gasRelayer})
- [Agent Skills Index](${agentSkills})
- [API Catalog (Linkset)](${apiCatalog})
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
