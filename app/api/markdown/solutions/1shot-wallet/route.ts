import { markdownHead, markdownResponse } from "../../../../lib/markdown-response";
import { absoluteUrl } from "../../../../lib/site";
import {
  WALLET_CTA_HEADING,
  WALLET_CTA_SUBCOPY,
  WALLET_DESCRIPTION,
  WALLET_FAQ,
  WALLET_TITLE,
  WALLET_USE_CASES,
} from "../../../../solutions/1shot-wallet/wallet-page-seo";

function buildMarkdown(): string {
  const quickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const playground = absoluteUrl("/playground");
  const blogRoundup = absoluteUrl("/blog/best-embedded-wallets");
  const blogExplainer = absoluteUrl("/blog/what-are-embedded-wallets");
  const blogAlternatives = absoluteUrl("/blog/rip-embedded-wallets-stop-paying-privy");
  const blogOnboarding = absoluteUrl("/blog/stablecoin-onboarding-conversion");
  const blogClearSigning = absoluteUrl("/blog/erc-7730-clear-signing");
  const home = absoluteUrl("/");
  const apiCatalog = absoluteUrl("/.well-known/api-catalog");
  const agentSkills = absoluteUrl("/.well-known/agent-skills/index.json");

  const faqBlock = WALLET_FAQ.map((item) => {
    const answer = item.answerLink
      ? item.answer.replace(
          item.answerLink.phrase,
          `[${item.answerLink.phrase}](${
            item.answerLink.href.startsWith("/")
              ? absoluteUrl(item.answerLink.href)
              : item.answerLink.href
          })`,
        )
      : item.answer;
    return `### ${item.question}\n\n${answer}`;
  }).join("\n\n");

  const useCasesBlock = WALLET_USE_CASES.map(
    (item) => `- **${item.title}** — ${item.body}`,
  ).join("\n");

  return `---
title: ${WALLET_TITLE}
description: ${WALLET_DESCRIPTION}
---

# ${WALLET_TITLE}

${WALLET_DESCRIPTION}

## The free embedded wallet you own

Stop renting your user layer from middlemen. Let customers hold, move, and spend Bitcoin and stablecoins directly in your existing product experience. Fully non-custodial, with no API keys, paymasters, or rent fees.

### Install the skill

\`\`\`bash
npx skills add 1Shot-API/skills/1shot-wallet
\`\`\`

- [Read the quickstart](${quickstart})
- [Open the wallet playground](${playground})
- [Pair with the gas relayer](${gasRelayer})

## Enterprise use cases

${useCasesBlock}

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

See [Embedded Wallet: Verifiable Credentials](/docs/embedded-wallet/verifiable-credentials) for the full integration guide.

### x402 HTTP micropayments

Pay x402-gated HTTP APIs from your Host app.

- EIP-3009 signing via \`eth_signTypedData_v4\` through the embedded wallet
- Wire \`@x402/core\` and \`@x402/evm\` with an EIP-1193 signer adapter

See [Embedded Wallet: x402 Payments](/docs/embedded-wallet/x402-payments) for the full integration guide.

### Agent Ready

Outcome-scoped permissions for agents.

- EIP-7710 delegations enable outcome-scoped permissions
- Execute strategies when users are offline, protected by onchain enforcers

See [Embedded Wallet: Delegations](/docs/embedded-wallet/delegations) for the full integration guide.

### Built-in Gas Abstraction

Pay gas in the stablecoins users already hold.

- Transactions can be paid in popular stablecoins (USDC, USDT, USDG, mUSD)
- Sponsor transactions for your users or let them pay from their own stablecoin holdings
- Built-in cross-network USDC transfers via Circle's official CCTP bridge

See [Embedded Wallet: USDC Bridging](/docs/embedded-wallet/usdc-bridging) for the in-wallet bridge flow and host \`bridge\` RPC.

### Observability

Observability with the tools you already use.

The wallet reports every step users take back to your app, so wallet activity lands in the analytics tools your team already trusts. No separate vendor dashboard to learn, and no waiting on us for reporting.

- See where users succeed, cancel, or hit errors — account setup, approvals, and payments
- Works with Google Analytics, Segment, PostHog, or your own reporting
- Stay on top of the most important interactions users make with their wallet to inform product decisions.

See [Embedded Wallet: Analytics](/docs/embedded-wallet/analytics) for the full integration guide.

## Architecture

Hosted 1Shot Wallet is an Open Wallet Standard (OWS) three-layer stack:

\`\`\`
Host (integrator dapp)     @1shotapi/ows-provider → OWSProxy
  └── Branding iframe      https://wallet.1shotapi.com/
        └── Signing        https://wallet.1shotapi.com/signer/  (same origin)
\`\`\`

Hard rule: the Host never embeds \`/signer/\`.

### Three-layer model

- **Host** — Your dapp embeds Branding with OWSProxy. EIP-1193, credentials RPC, and \`configure\`. Never embeds Signing.
- **Branding** (\`wallet.1shotapi.com\`) — Product UX, consent modals, theming, credential UI. Holds no private keys.
- **Signing** (\`/signer/\`) — PRF custody kernel. Passkey → HKDF → secp256k1. Accepts \`postMessage\` only from its nested parent.

### How it works (integrator path)

1. **Embed Branding** — \`OWSProxy.create(container, "https://wallet.1shotapi.com/")\`
2. **Theme with configure** — Optional product name, colors, and copy
3. **Passkey + PRF in Signing** — Unlock/sign ceremonies run inside Signing; challenges are generated client-side there, not by your backend
4. **EIP-1193 to your app** — Host receives addresses and signatures only

### Trust boundary

- **Signing:** PRF → HKDF → secp256k1 (and ed25519); \`signDigest\`; WebAuthn challenges via \`crypto.getRandomValues\`
- **Branding:** consent UI, address/credential-id cache, encrypted backup ciphertext in Branding localStorage — no private keys
- **Host:** addresses and signatures only; XSS in the Host cannot reach Signing \`postMessage\` — iframe isolation via the OWS three-layer stack
- Relayer may store encrypted OID4 credential blobs — not wallet private keys

### Native EVM key

PRF inside Signing derives a **native secp256k1 EOA** — not a P-256 smart-wallet workaround. Compatible with standard EVM tooling (viem, ethers, public RPCs). Gas abstraction via the public relayer is complementary; Architecture focuses on custody and Host integration.

## Compare

How 1Shot compares to common embedded-wallet vendors:

| Vendor | Charges per MAU | Charges per user op | Account portability | Passkey / non-custodial | White-label UX | No API key required |
| --- | --- | --- | --- | --- | --- | --- |
| Privy | yes | yes | [When approved](https://docs.privy.io/wallets/global-wallets/overview) | yes | yes | no |
| Thirdweb | yes | yes | no | Varies | yes | no |
| Web3Auth | yes | yes | no | MPC / social | Limited | no |
| ZeroDev | yes | yes | no | Smart account | Limited | no |
| Turnkey | yes | yes | no | yes | API-driven | no |
| **1Shot** | **no** | **no** | **yes** | **yes** | **yes** | **yes** |

See also: [What are embedded wallets?](${blogExplainer}), [compare embedded wallet pricing](${blogRoundup}), [embedded wallet alternatives analysis](${blogAlternatives}), and [ERC-7730 clear signing](${blogClearSigning}).

## FAQ

${faqBlock}

## ${WALLET_CTA_HEADING}

${WALLET_CTA_SUBCOPY}

- [Read the quickstart](${quickstart})
- [What are embedded wallets?](${blogExplainer})
- Install the skill: \`npx skills add 1Shot-API/skills/1shot-wallet\`

## Discover

- [Home](${home})
- [What are embedded wallets?](${blogExplainer})
- [Compare embedded wallet pricing](${blogRoundup})
- [Embedded wallet alternatives blog](${blogAlternatives})
- [Why stablecoin onboarding loses most users](${blogOnboarding})
- [ERC-7730 clear signing](${blogClearSigning})
- [Pair with the gas relayer](${gasRelayer})
- [Agent Skills Index](${agentSkills})
- [API Catalog (Linkset)](${apiCatalog})
`;
}

export async function GET(): Promise<Response> {
  return markdownResponse(buildMarkdown());
}

export async function HEAD(): Promise<Response> {
  return markdownHead(buildMarkdown());
}
