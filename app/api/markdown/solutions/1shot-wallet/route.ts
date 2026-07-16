import { absoluteUrl } from "../../../../lib/site";

const TITLE = "1Shot API | WebAuthn PRF Wallet";
const DESCRIPTION =
  "Ship a passkey-powered Ethereum wallet experience that is secure by design, easy for users, and entirely under your control.";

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

## The embedded, non-custodial wallet you fully own

Your app derives wallet keys from WebAuthn PRF, runs signing in an isolated iframe, and keeps private keys out of your backend forever.

- No extensions
- No vendor lock-in
- No custody risk

### Install the skill

\`\`\`bash
npx skills add 1Shot-API/skills/webauthn-prf-wallet
\`\`\`

- [Read the quickstart](${quickstart})
- [Pair with the gas relayer](${gasRelayer})

## Architecture

**Client · secure zone**

1. Passkey (Face ID, Touch ID, or PIN)
2. PRF output (HMAC-SHA-256 per credential)
3. secp256k1 key (HKDF -> valid EVM key)
4. Iframe signer (isolated, same-origin)

Out of the iframe: signatures only. Keys never leave the iframe.

**Server zone**

- Challenge generation
- Signature verification

No private keys. No PRF output. No derived material. Ever.

## Why teams choose this approach

The passkey-first wallet pattern — everything you get without handing your users (or your wallet stack) to someone else.

- **No 3rd-party wallet software** — Users sign in with native passkeys instead of installing extensions or external wallet apps. Onboarding finishes in one biometric tap.
- **100% source-code ownership** — Implement directly in your stack and control every line of client and server logic. No SDK black boxes, no usage metering, no dashboards that own your user.
- **Fully non-custodial** — Your server never receives private keys, PRF output, or derived key material. The only thing leaving the client is a signature.
- **Embeddable across products** — Expose wallet capabilities through an iframe so third-party applications can integrate your wallet UX without inheriting custody.
- **Modern auth UX** — Biometric and passkey prompts replace seed-phrase friction for everyday users. Face ID in, signed transaction out.
- **Security-forward architecture** — Key material stays in an isolated same-origin iframe context, shrinking the blast radius of any XSS or supply-chain compromise in the parent app.

## How it works — four steps from passkey to signature

No seed phrases, no server-side keys, no vendor in the middle. Just deterministic client-side cryptography.

1. **Passkey authentication** — User completes a WebAuthn ceremony (Face ID, Touch ID, fingerprint, or PIN) on the device they already own.
2. **Deterministic key derivation** — WebAuthn PRF output is transformed via HKDF-SHA-256 into a valid secp256k1 private key, on-device, every time.
3. **Isolated signing runtime** — The key exists only in a same-origin iframe context and signs through a narrow, typed RPC interface — never exposed to the parent app.
4. **Embeddable wallet interface** — Third-party apps consume wallet actions through iframe embedding. They get signatures and addresses — and never touch keys.

## A real EVM key — not a smart-wallet workaround

Most passkey wallets hand you a P-256 key — which forces you into a smart-contract wallet, on-chain signature validation, and per-user deployments just to send a transaction. The PRF pattern instead derives a **native secp256k1 EVM private key** on-device. Exactly what MetaMask, hardware wallets, and every EVM tool already speak.

The result is a standard EOA that works everywhere — including 1Shot's public relayers, out of the box.

- Standard EOA — no per-user smart-contract deploy on first transaction
- Signatures verify natively in any EVM contract, on any chain
- Drop-in with 1Shot's public relayers, public RPCs, and any wallet connector
- No account-abstraction bundlers, no P-256 precompile dependencies, no custom validation contracts

### Key-type comparison

**Typical passkey wallet (P-256, smart wallet)**

1. Passkey ceremony -> P-256 key
2. Deploy smart-contract wallet
3. On-chain P-256 signature validation
4. Bundler + paymaster -> tx lands

**PRF wallet (secp256k1, EOA) — this pattern**

1. Passkey -> PRF -> secp256k1 EOA key
2. No contract to deploy
3. Native ECDSA signature — verifies anywhere
4. 1Shot relayer -> tx lands

## Trust boundary — where keys live, and where they don't

- Private key derivation and signing stay client-side.
- Backend is limited to WebAuthn challenge generation + signature verification.
- No key export to server, logs, analytics pipelines, or third-party custody layers.
- Same-origin iframe isolation and CSP hardening improve defense-in-depth.

Server zone does not hold: private keys, PRF output, or seed material.

## Comparison vs alternatives

| Capability | Extension wallet (MetaMask-style) | Hosted custodial (SaaS wallet vendor) | Embedded PRF (this pattern) |
| --- | --- | --- | --- |
| User install required | Yes — browser extension | No — hosted | No — native passkey |
| Key custody | User (extension vendor) | Vendor holds keys | User — client-only |
| Source-code control | Vendor-controlled | Vendor-controlled | Full ownership |
| Iframe embeddable | No | Limited (custody-bound) | Yes (same-origin isolation) |
| Server key exposure | None | Full custody | None |

## Compatibility & fallback — PRF-first, with a path for every user

PRF is the happy path. For platforms that don't support it yet, we ship a graceful LongBlob + recovery-phrase fallback so no user is left out.

**Primary: PRF-first flow**

- Support: Chrome, Safari, Edge, Android (Chrome), macOS, iOS 17+
- Deterministic HKDF -> secp256k1 derivation
- One passkey = one wallet, per credential
- Zero client-side secrets persisted

**Fallback: LongBlob + recovery phrase**

- Support: Firefox-for-Android, in-app webviews, legacy authenticators
- 32-byte key stored inside the credential via credBlob / largeBlob
- Multiple passkeys can share the same wallet
- AES-256 recovery phrase encrypts a server-side backup ciphertext

## Ideal use cases

- **Embedded wallets for consumer apps** — Add a native wallet to your product without a wallet browser extension.
- **Passkey-first onboarding** — Replace seed-phrase onboarding with a single biometric tap for Web3 products.
- **Browser-native wallets** — Wallet-as-a-pattern: no user limits or dependencies on external providers.
- **Partner portals with delegated access** — Secure, policy-bound wallet access for partners who should not hold keys directly.
- **Developer platforms with wallet features** — Expose wallet actions to customer apps via iframe without inheriting their custody risk.

## Ship a wallet your users — and your security team — can trust

- [Install the skill](https://github.com/1Shot-API/skills) — \`npx skills add 1Shot-API/skills/webauthn-prf-wallet\`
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
