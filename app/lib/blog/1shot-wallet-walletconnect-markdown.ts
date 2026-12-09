import { absoluteUrl } from "../site";

export const ONE_SHOT_WALLET_WALLETCONNECT_SLUG = "1shot-wallet-walletconnect";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "Use Your 1Shot Wallet on Any WalletConnect dApp, No Extension Required";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG = "1Shot Wallet Now Works With WalletConnect";

export const SEO_DESCRIPTION =
  'Search "1Shot" in any WalletConnect modal to connect your passkey wallet to thousands of dApps. You don\'t need a browser extension, a mobile app or a seed phrase.';

export const SEO_CATEGORY = "Wallets";

export const OG_IMAGE = "/images/blog/WalletConect OG.png";
export const OG_IMAGE_WIDTH = 1280;
export const OG_IMAGE_HEIGHT = 720;
export const OG_IMAGE_ALT =
  "A WalletConnect modal with 1Shot Wallet selected in the wallet search tab";

export const SEO_KEYWORDS = [
  "WalletConnect",
  "Reown AppKit",
  "WalletConnect wallet",
  "passkey wallet",
  "web wallet",
  "no browser extension",
  "1Shot Wallet",
  "self-custodial wallet",
  "embedded wallet",
  "dApp wallet",
] as const;

/** Display names for `SUPPORTED_EIP155_CHAIN_IDS` in app/walletconnect/chains.ts. */
export const SUPPORTED_EVM_MAINNETS = [
  "Ethereum",
  "Base",
  "Arbitrum",
  "Optimism",
  "Polygon",
  "BNB Chain",
  "Linea",
  "Sonic",
  "Unichain",
  "Monad",
  "Celo",
  "Robinhood Chain",
  "Arc",
] as const;

export const SUPPORTED_EVM_TESTNETS = [
  "Sepolia",
  "Base Sepolia",
  "Arc Testnet",
] as const;

export const SUPPORTED_EVM_METHODS = [
  "eth_sendTransaction",
  "personal_sign",
  "eth_signTypedData_v4",
  "wallet_switchEthereumChain",
  "wallet_sendCalls",
] as const;

export const BLOG_FAQ = [
  {
    question: "Do I need to install anything to use 1Shot Wallet with WalletConnect?",
    answer:
      "No. 1Shot Wallet runs in your browser and uses your device's passkey (Face ID, Touch ID, Windows Hello or a security key). There's no browser extension or mobile app to download.",
  },
  {
    question: "Which dApps work with 1Shot Wallet?",
    answer:
      'Any dApp that offers WalletConnect in its connect modal, including apps built with Reown AppKit, Web3Modal and RainbowKit. Search "1Shot" in the wallet search tab.',
  },
  {
    question: "Where do I approve transactions?",
    answer:
      "In a 1Shot Wallet browser tab that opens when the dApp sends a request. The wallet shows what you're signing, and you confirm with your passkey.",
  },
  {
    question: "Is it the same account I use in apps built on 1Shot?",
    answer:
      "Yes. The same passkey unlocks the same addresses, whether you're inside an app that embeds 1Shot Wallet or connecting over WalletConnect.",
  },
  {
    question: "Can 1Shot or the dApp move my funds?",
    answer:
      "No. 1Shot Wallet is self-custodial. Keys are derived from your passkey inside an isolated signing layer and never leave it. Every transaction needs your approval.",
  },
] as const;

export const WALLETCONNECT_URL = "https://walletconnect.network";
export const REOWN_APPKIT_URL = "https://reown.com/appkit";

export function buildOneShotWalletWalletConnectMarkdown(): string {
  const page = absoluteUrl(`/blog/${ONE_SHOT_WALLET_WALLETCONNECT_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const walletQuickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const relayerDocs = absoluteUrl("/docs/relayer/get-started/overview");
  const clearSigning = absoluteUrl("/blog/erc-7730-clear-signing");
  const onePasskey = absoluteUrl(
    "/blog/one-passkey-evm-solana-bitcoin-embedded-wallet",
  );
  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");
  const methods = SUPPORTED_EVM_METHODS.map((m) => `\`${m}\``).join(", ");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION.replace(/"/g, '\\"')}"
canonical: ${page}
---

# ${SEO_HEADLINE}

Until now, your 1Shot Wallet lived inside the apps that embedded it. If a team built on 1Shot, you could sign in with a passkey and go. If you wanted to use the same account somewhere else, such as a DEX, an NFT marketplace or a governance portal, you were out of luck.

Starting today, **1Shot Wallet is a [WalletConnect](${WALLETCONNECT_URL}) wallet.** Any dApp that shows the WalletConnect modal can now connect to your 1Shot account. You don't install an extension, download a mobile app or write down a seed phrase. You only need your passkey.

## How it works

1. **Open the dApp's connect screen.** Click "Connect Wallet" on any site that uses WalletConnect ([Reown AppKit](${REOWN_APPKIT_URL}), Web3Modal, RainbowKit and other WalletConnect-powered modals).
2. **Search for "1Shot".** In the wallet search tab, type *1Shot* and pick **1Shot Wallet**.
3. **Approve with your passkey.** 1Shot Wallet opens in a new browser tab, shows you which app is asking to connect, and asks you to confirm. Use Face ID, Touch ID, Windows Hello or your security key.
4. **Use it like any other wallet.** Swaps, mints, approvals and message signatures all come back to your 1Shot Wallet for review. You approve each one with your passkey, and the dApp gets the result.

That's the whole setup. Because your wallet runs in the browser, it works the same on a laptop, a borrowed computer or your phone.

## Why this matters

- **No extension, no app store.** Browser-extension wallets ask you to trust a piece of software with broad access to every page you visit. Mobile wallets ask you to switch devices in the middle of a flow. 1Shot Wallet is a web wallet secured by a passkey, so the only thing you carry around is a credential your device already protects.
- **One account everywhere.** The account you created inside a 1Shot-powered app is the same account you can now bring to the wider ecosystem, with the same address and balances.
- **Self-custodial by design.** Your keys are derived from your passkey inside an isolated signing layer. Neither 1Shot nor the dApp you're connecting to ever holds them.
- **You can read what you sign.** Transaction prompts use [ERC-7730 clear signing](${clearSigning}) when a descriptor exists, so you see "Swap 1,500 USDC for 0.42 ETH" instead of a wall of hex. WalletConnect's Verify API also runs on every connection, and 1Shot Wallet blocks sites flagged as malicious before you can approve them.

## What's supported

- **EVM networks:** ${SUPPORTED_EVM_MAINNETS.join(", ")}, plus the ${SUPPORTED_EVM_TESTNETS.join(", ")} testnets.
- **Beyond EVM:** dApps that request Solana or Bitcoin sessions over WalletConnect can connect to your 1Shot account's Solana and Bitcoin addresses too, using [the same passkey](${onePasskey}).
- **Standard wallet methods:** account and chain requests, ${methods} and the rest of the methods dApps already rely on. dApps that already work with WalletConnect don't need any changes.

## For builders

If your dApp already uses WalletConnect, you're done: 1Shot Wallet shows up in your modal's search results automatically.

If you'd rather give users a passkey wallet inside your own app, with your branding, gasless transactions through the [1Shot public relayer](${relayerDocs}) and a fiat onramp, [embed 1Shot Wallet directly](${walletQuickstart}). Either way, your users get the same account. Learn more about [1Shot Wallet](${wallet}).

## Try it now

Open your favorite dApp, click **Connect Wallet**, search for **1Shot**, and approve with your passkey.

## FAQ

${faqBlock}
`;
}
