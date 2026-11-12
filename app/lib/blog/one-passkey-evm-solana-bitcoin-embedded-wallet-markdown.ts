import { absoluteUrl } from "../site";

export const ONE_PASSKEY_EVM_SOLANA_BITCOIN_SLUG =
  "one-passkey-evm-solana-bitcoin-embedded-wallet";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "One Passkey, Three Chains: EVM, Solana and Bitcoin from a Single Embedded Wallet";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "One Passkey, Three Chains: EVM, Solana and Bitcoin Wallets";

export const SEO_DESCRIPTION =
  "Give every user EVM, Solana and Bitcoin wallets from one passkey. Free embedded wallet, no seed phrases, no API keys, no MAU fees.";

export const SEO_CATEGORY = "Embedded wallet";

export const OG_IMAGE = "/images/blog/3Wallets.png";
export const OG_IMAGE_WIDTH = 1280;
export const OG_IMAGE_HEIGHT = 720;
export const OG_IMAGE_ALT =
  "One passkey, three chains: 1Shot Wallet showing Bitcoin, Arc, and Solana balances";

export const SEO_KEYWORDS = [
  "embedded wallet",
  "passkey wallet",
  "multi-chain wallet",
  "Solana embedded wallet",
  "Bitcoin embedded wallet",
  "EVM wallet",
  "WebAuthn PRF",
  "self-custodial wallet",
  "USDC",
  "CCTP",
  "1Shot Wallet",
  "no MAU fees",
] as const;

export const BLOG_FAQ = [
  {
    question: "Does each user get the same addresses every time?",
    answer:
      "Yes. The addresses come from the user's passkey, so the same passkey always opens the same EVM address, the same Solana address, and the same Bitcoin address.",
  },
  {
    question: "What happens if a user loses their phone?",
    answer:
      "If their passkey syncs through iCloud Keychain, Google Password Manager, or a similar service, all three wallets come back on their new device.",
  },
  {
    question: "Can users leave and take their funds with them?",
    answer:
      "Yes. Export reveals the secp256k1 private key. That key is the EVM key and the Bitcoin key, and the Solana key is derived from it, so importing the same key back into 1Shot Wallet restores all three addresses. The export screen shows that secp256k1 key. A Solana wallet that expects an ed25519 secret needs the derived seed.",
  },
  {
    question: "Can my app show only one chain?",
    answer:
      'Yes. Set features.allowedChains to the networks you want in the wallet network list: EVM ids such as "0x2105" for Base, "Bitcoin" or "BitcoinTestnet", and "solana:mainnet" or "solana:devnet". Omit the field, or pass an empty list, and every enabled network stays available.',
  },
  {
    question: "Does the Bitcoin wallet support Lightning, Ordinals, or Runes?",
    answer:
      "Not today. It holds and sends BTC on-chain, with Native SegWit addresses. Apps can read the address and balance. Sends happen in the wallet.",
  },
  {
    question: "Do Solana users need SOL?",
    answer:
      "To send transfers, yes, for now. Receiving USDC through the bridge does not: the first bridge into a Solana wallet that has no USDC token account pays that deposit from the USDC transfer. Solana gas abstraction is coming soon.",
  },
  {
    question: "Can 1Shot access my users' keys?",
    answer:
      "No. Keys are derived and used inside the wallet's isolated signing layer. Your app and 1Shot only ever see addresses and signatures.",
  },
] as const;

export const CONFIGURE_SNIPPET = `import { OWSProxy } from "@1shotapi/ows-provider";

const proxy = await OWSProxy.create(
  document.getElementById("wallet-container")!,
  "https://wallet.1shotapi.com/",
);

await proxy.rpc("configure", {
  copy: { productName: "Acme Wallet" },
  theme: { primary: "#239aaa" },
  features: {
    // Bitcoin-only. A payments app might use ["0x2105", "solana:mainnet"].
    allowedChains: ["Bitcoin"],
  },
});

proxy.showWallet();`;

export const EVM_SNIPPET = `const [address] = await proxy.ethereum.request({
  method: "eth_requestAccounts",
});`;

export const SOLANA_CONNECT_SNIPPET = `import { getWallets } from "@wallet-standard/app";

proxy.solana.registerSolanaWallet();

const wallet = getWallets()
  .get()
  .find((w) => w.name === "1Shot Wallet");
await wallet.features["standard:connect"].connect();
const address = wallet.accounts[0].address;`;

export const SOLANA_SIGN_MESSAGE_SNIPPET = `import { ConversionUtils } from "@1shotapi/ows-types";

const { signatures } = await proxy.solana.signMessage({
  messages: [
    ConversionUtils.bytesToBase64(new TextEncoder().encode("hello")),
  ],
});`;

export const BITCOIN_SNIPPET = `const [{ address }] = await proxy.bitcoin.getAccountAddresses({
  chainId: "Bitcoin", // "BitcoinTestnet" for testnet
});

const balance = await proxy.rpc("getBitcoinBalance", {
  chainId: "Bitcoin",
});
// { chainId, address, confirmed, unconfirmed } — satoshis, decimal strings`;

export const BRIDGE_SNIPPET = `await proxy.rpc("bridge", {
  amount: "25",
  sourceChainId: 8453, // Base
  destinationChainId: "solana:mainnet",
  speed: "fast",
});`;

export const FEATURE_ROWS = [
  {
    label: "Hold and send",
    evm: "Native tokens and any ERC-20",
    solana: "SOL and any SPL token",
    bitcoin: "BTC",
  },
  {
    label: "Custom tracked assets",
    evm: "Yes",
    solana: "Yes",
    bitcoin: "BTC only (no Ordinals or Runes)",
  },
  {
    label: "What apps can do",
    evm: "Sign any transaction, messages, and EIP-712 typed data",
    solana: "Sign any valid Solana transaction, and sign and send it",
    bitcoin: "Read the address and balance. Transfers run in the wallet",
  },
  {
    label: "Network fees paid in",
    evm: "Stablecoins (USDC, USDT, USDG, mUSD), or sponsored by your app",
    solana: "SOL",
    bitcoin: "BTC",
  },
  {
    label: "Gas abstraction",
    evm: "Yes",
    solana: "Coming soon",
    bitcoin: "No",
  },
  {
    label: "USDC bridging (Circle CCTP)",
    evm: "Yes",
    solana: "Yes",
    bitcoin: "No",
  },
  {
    label: "Getting funds in",
    evm: "Built-in zero-fee USDC onramp",
    solana: "Bridge USDC in from EVM",
    bitcoin: "Your app's funding flow, or onramp USDC and convert",
  },
  {
    label: "Agent permissions (EIP-7710/7715)",
    evm: "Yes",
    solana: "No",
    bitcoin: "No",
  },
] as const;

function featureTableMarkdown(): string {
  const header = `| | EVM | Solana | Bitcoin |
| --- | --- | --- | --- |`;
  const rows = FEATURE_ROWS.map(
    (row) => `| ${row.label} | ${row.evm} | ${row.solana} | ${row.bitcoin} |`,
  );
  return [header, ...rows].join("\n");
}

export function buildOnePasskeyEvmSolanaBitcoinMarkdown(): string {
  const page = absoluteUrl(`/blog/${ONE_PASSKEY_EVM_SOLANA_BITCOIN_SLUG}`);
  const whoControls = absoluteUrl(
    "/blog/who-actually-controls-an-embedded-wallet",
  );
  const walletQuickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const usdcBridging = absoluteUrl("/docs/embedded-wallet/usdc-bridging");
  const pricing = absoluteUrl("/pricing");
  const home = absoluteUrl("/");
  const playground = absoluteUrl("/playground");
  const stablecoinOnboarding = absoluteUrl(
    "/blog/stablecoin-onboarding-conversion",
  );
  const coinOperatedAnnouncement = absoluteUrl(
    "/blog/automated-crypto-savings",
  );
  const cctp = "https://www.circle.com/cross-chain-transfer-protocol";
  const lifi = "https://li.fi/";

  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION}"
canonical: ${page}
---

# ${SEO_HEADLINE}

Every user who creates a 1Shot Wallet now gets three wallets from a single passkey: an EVM address, a Solana address, and a Bitcoin address. There are no seed phrases, no extra SDKs, and no per-user fees on any chain.

Bitcoin and Solana support is live today. You can create a wallet and see all three addresses in the [wallet on our homepage](${home}) or in the [playground](${playground}).

This post covers how it works, how to add it to your app, and what each chain supports today.

## The problem: one app, three wallets

Apps that want to touch more than one chain usually end up asking users for more than one wallet. A user might need MetaMask for Base, Phantom for Solana, and a separate app for Bitcoin. Each is another download, another seed phrase, and another chance to give up. We've written before about [how much onboarding friction costs stablecoin products](${stablecoinOnboarding}).

The alternative has been to stitch together embedded wallet SDKs per chain, with most of them billing per monthly active user. Costs then grow with every user you onboard, on every chain you add.

1Shot Wallet takes a different approach: one passkey, one embedded wallet, three chain families, and no per-user fees.

## How one passkey becomes three wallets

All three addresses are created the moment the user creates their passkey. Nothing extra to set up, and no seed phrase to write down.

The passkey produces a WebAuthn PRF secret inside the signing layer. That secret becomes one secp256k1 key. The EVM address and the Bitcoin Native SegWit address both come from that key. Solana's ed25519 key is derived from the secp256k1 key with HKDF. The app receives addresses and signatures only.

It works through the WebAuthn PRF extension, a feature of passkeys that lets a passkey produce a secret only it can reproduce. The wallet expands that secret into one secp256k1 key:

- **EVM** (Ethereum, Base, Arbitrum, and other EVM networks) uses that secp256k1 key.
- **Bitcoin** uses the same secp256k1 key, encoded as a Native SegWit (\`bc1q…\`) address.
- **Solana** uses an ed25519 key derived from that secp256k1 key.

Signing runs in the wallet's isolated signing layer. Your app receives addresses and signatures, and the private keys stay in that layer. 1Shot can't access them either. [How the custody model works](${whoControls}).

**Recovery.** When passkeys sync through a service like iCloud Keychain or Google Password Manager, all three wallets come back on the user's new device.

**Leaving the wallet.** Export reveals the secp256k1 private key. Importing that key back into 1Shot Wallet restores all three addresses, because the Solana key is derived from it. The export screen shows that secp256k1 key. A Solana wallet that expects an ed25519 secret needs the derived seed.

## Add it to your app

There's no developer account and no API key. Install the provider and mount the wallet:

\`\`\`bash
npm install @1shotapi/ows-provider
\`\`\`

\`\`\`typescript
${CONFIGURE_SNIPPET}
\`\`\`

**Choose your chains.** \`features.allowedChains\` filters the network list. A Bitcoin-only savings app can pass \`["Bitcoin"]\`. A payments app can pass \`["0x2105", "solana:mainnet"]\` for Base and Solana. Omit the field, or pass \`[]\`, and every enabled network stays available. Ids are EVM hex (\`0x…\`), \`Bitcoin\` / \`BitcoinTestnet\`, and \`solana:mainnet\` / \`solana:devnet\`.

**EVM** works through the standard EIP-1193 provider, so viem and ethers work as usual:

\`\`\`typescript
${EVM_SNIPPET}
\`\`\`

**Solana** uses Wallet Standard on your page. Register the wallet, then connect to read the address:

\`\`\`typescript
${SOLANA_CONNECT_SNIPPET}
\`\`\`

Apps sign and send with \`solana:signAndSendTransaction\`. The wallet submits the transaction. The user needs a small amount of SOL for fees until Solana gas abstraction ships. Messages can be signed directly:

\`\`\`typescript
${SOLANA_SIGN_MESSAGE_SNIPPET}
\`\`\`

**Bitcoin.** Hosts read the Native SegWit address and the balance. Sends happen in the wallet UI, and the user pays the BTC network fee. Use \`"BitcoinTestnet"\` while you build.

\`\`\`typescript
${BITCOIN_SNIPPET}
\`\`\`

Coding agents can do the integration for you:

\`\`\`bash
npx skills add 1Shot-API/skills/1shot-wallet
\`\`\`

Full guide: [the 1Shot Wallet quickstart](${walletQuickstart}).

## What works on each chain today

EVM has the deepest feature set. Solana and Bitcoin cover holding, sending, and signing. Solana gas abstraction is coming next.

${featureTableMarkdown()}

Until Solana gas abstraction ships, users need a small amount of SOL to send transfers. Bitcoin support is on-chain only (no Lightning), and developers can build against Bitcoin testnet.

## Moving USDC onto and off Solana

Users can move USDC between Solana and 10 EVM networks, using native USDC through [Circle's CCTP](${cctp}). No wrapped tokens and no third-party bridge.

Supported networks: Arc, Ethereum, Optimism, Arbitrum, Base, Polygon, Linea, Monad, Sonic, Unichain, and Solana.

On an EVM source, the burn is gasless: the user pays the CCTP protocol fee, Circle's forwarding fee, and the relayer USDC fee, all from their source USDC. On a Solana source, the user pays SOL for the burn, and there is no relayer fee. Either way, Circle's Forwarding Service mints on the destination, so the user signs only on the source chain.

**New Solana wallets set themselves up.** On Solana, a wallet has to pay a small rent deposit before it can hold a token like USDC. The first time a user bridges USDC into a Solana wallet that has no USDC token account, that deposit is paid from the USDC transfer. Those first dollars arrive without a SOL balance.

Your app can open the bridge from code. \`amount\` is a human USDC string such as \`"25"\`. Pass \`speed\` together with the amount and destination to skip the setup screen. The recipient defaults to the session address.

\`\`\`typescript
${BRIDGE_SNIPPET}
\`\`\`

The reverse direction uses \`sourceChainId: "solana:mainnet"\` and \`destinationChainId: 8453\`.

More in the [USDC bridging docs](${usdcBridging}).

## Getting users into Bitcoin

The Bitcoin wallet holds and sends BTC on the Bitcoin network, fully self-custodial, under your brand.

How BTC gets into the wallet is up to your app. One path needs no exchange account:

1. The user buys USDC with a card or bank transfer through the built-in, zero-fee onramp (powered by Circle).
2. Your app converts that USDC to native BTC through a cross-chain service such as [LI.FI](${lifi}).
3. The BTC lands in the user's Bitcoin address inside your app.

The onramp step is free. The conversion service charges its own fees.

## Already live

[CoinOperated](https://coinoperated.finance), the automated crypto savings app built on 1Shot Wallet, already offers Bitcoin to its users and is adding Solana soon. Read the [CoinOperated announcement](${coinOperatedAnnouncement}).

You can try all three chains yourself right now: create a wallet in the [wallet on our homepage](${home}) or open the [playground](${playground}) to test signing, branding, and more.

## What's next

Gas abstraction is coming to Solana, so users won't need SOL to send transfers, just as EVM users don't need ETH today.

## What it costs: $0 on every chain

The wallet is free on EVM, Solana, and Bitcoin: no subscription, no monthly-active-user fees, no per-signature fees, and no API key. Adding a chain doesn't add a bill.

The only usage-based charge is the optional gas relayer on EVM, billed only when a transaction confirms. See [pricing](${pricing}).

## FAQ

${faqBlock}

Canonical: ${page}
`;
}
