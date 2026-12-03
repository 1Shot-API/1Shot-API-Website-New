import { absoluteUrl } from "../site";

export const ERC_7730_CLEAR_SIGNING_SLUG = "erc-7730-clear-signing";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "ERC-7730 Clear Signing in 1Shot Wallet: No More Blind Signing";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "ERC-7730 Clear Signing: How 1Shot Ends Blind Signing";

export const SEO_DESCRIPTION =
  "1Shot Wallet now supports ERC-7730 clear signing, plus a free registry API any wallet can call. Learn what blind signing is and how clear signing fixes it.";

export const SEO_CATEGORY = "Clear signing";

export const OG_IMAGE = "/images/blog/erc-7730-clear-signing.png";
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 537;
export const OG_IMAGE_ALT =
  "Clear signing in 1Shot Wallet: raw hex labeled blind signing beside a consent card that reads Swap 1,500.25 USDC for 0.42 ETH";

export const SEO_KEYWORDS = [
  "ERC-7730",
  "EIP-7730",
  "clear signing",
  "clear-signing registry",
  "embedded wallet",
  "EIP-712",
  "blind signing",
  "1Shot Wallet",
  "public relayer",
  "transaction consent",
] as const;

export const TRANSFER_DESCRIPTOR = `{
  "context": {
    "contract": { "deployments": [{ "chainId": 1, "address": "0xdAC17F958D2ee523a2206206994597C13D831ec7" }] }
  },
  "metadata": { "owner": "Example", "contractName": "Example Token" },
  "display": {
    "formats": {
      "transfer(address to,uint256 value)": {
        "intent": "Send",
        "interpolatedIntent": "Send {value} to {to}",
        "fields": [
          { "path": "value", "label": "Amount", "format": "tokenAmount", "params": { "tokenPath": "@.to" } },
          { "path": "to", "label": "To", "format": "addressName" }
        ]
      }
    }
  }
}`;

export const CALLDATA_CURL = `curl "https://relayer.1shotapi.com/clear-signing/calldata?chainId=8453&address=0x111111125421cA6dc452d289314280a0f8842A65&selector=0xd2d374e5"`;

/** Abbreviated hit for the 1inch clipperSwap example. Context, metadata, and most fields omitted. */
export const LOOKUP_RESULT = `{
  "found": true,
  "registrySha": "<40-hex registry commit>",
  "path": "registry/1inch/calldata-AggregationRouterV6.json",
  "descriptor": {
    "format": {
      "key": "clipperSwap(address clipperExchange, uint256 srcToken, address dstToken, uint256 inputAmount, uint256 outputAmount, uint256 goodUntil, bytes32 r, bytes32 vs)",
      "intent": "Swap"
    }
  }
}`;

export const BLOG_FAQ = [
  {
    question: "What is clear signing?",
    answer:
      "Clear signing means showing a user, in plain language, what a transaction or message will do before they sign it: which tokens, how much, and who receives them. It's the opposite of blind signing, where the user sees only raw hex.",
  },
  {
    question: "What is ERC-7730?",
    answer:
      "ERC-7730 is an Ethereum standard for JSON files, called descriptors, that tell wallets how to display a contract call or EIP-712 message. Descriptors are published in the public Ethereum clear-signing registry.",
  },
  {
    question: "Which prompts in 1Shot Wallet use clear signing?",
    answer:
      "Contract calls sent with eth_sendTransaction, and EIP-712 messages other than Sign-In with Ethereum, when the registry has a descriptor. Decoded ERC-20 transfers, Sign-In with Ethereum, and wallet_sendCalls batches keep their existing screens.",
  },
  {
    question: "What happens when there's no descriptor?",
    answer:
      'The lookup returns HTTP 200 with { "found": false }. The wallet shows its generic transaction or message view, and the user can still sign.',
  },
  {
    question: "Does my app need to do anything to get clear signing?",
    answer:
      "No. If you embed 1Shot Wallet, the wallet looks up descriptors itself when it asks a user to sign. Your app doesn't call the registry routes or supply an API key.",
  },
  {
    question: "Can other wallets use 1Shot's registry API?",
    answer:
      "Yes. GET /clear-signing/calldata and GET /clear-signing/eip712 are public on relayer.1shotapi.com and relayer.1shotapi.dev, with no API key.",
  },
  {
    question: "How quickly do new descriptors show up?",
    answer:
      "The relayer tracks the latest commit on the Ethereum registry's master branch and refreshes that mirror every hour. A descriptor merged into the registry appears on the next mirror, in every app already embedding 1Shot Wallet.",
  },
  {
    question: "Does clear signing make every transaction safe?",
    answer:
      "No. It makes transactions readable, which helps users catch something unexpected. Registry inclusion means a descriptor passed automated checks and basic review, not that the contract itself is audited or safe.",
  },
] as const;

const EIP_7730_URL = "https://eips.ethereum.org/EIPS/eip-7730";
const REGISTRY_URL =
  "https://github.com/ethereum/clear-signing-erc7730-registry";
const BYBIT_URL =
  "https://www.theblock.co/post/343530/lazarus-appears-to-compromise-safe-developer-machine-in-lead-up-to-1-5-billion-bybit-hack-report";
const CLEAR_SIGNING_ORG = "https://clearsigning.org";

export function buildErc7730ClearSigningMarkdown(): string {
  const page = absoluteUrl(`/blog/${ERC_7730_CLEAR_SIGNING_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const walletQuickstart = absoluteUrl("/docs/quickstarts/1shot-wallet");
  const clearSigningDocs = absoluteUrl(
    "/docs/relayer/get-started/clear-signing",
  );
  const whoControls = absoluteUrl(
    "/blog/who-actually-controls-an-embedded-wallet",
  );
  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: "${SEO_HEADLINE}"
description: "${SEO_DESCRIPTION}"
canonical: ${page}
---

# ${SEO_HEADLINE}

1Shot Wallet now supports ERC-7730 clear signing. When a user is asked to approve a contract call or a typed message, the wallet shows what it actually does ("Swap 1,500.25 USDC for 0.42 ETH") instead of raw hex, whenever the Ethereum clear-signing registry describes that contract.

We've also opened the registry lookups on our permissionless relayer to every wallet. Instead of bundling and updating the full ERC-7730 registry, any wallet can ask \`relayer.1shotapi.com\` how to display a request, with no API key.

This post explains blind signing, how ERC-7730 fixes it, what changes in 1Shot Wallet, and how other wallets and protocol teams can use it.

## What is blind signing?

Blind signing is approving a transaction or message without being able to read what it does. When a wallet doesn't understand a contract call, it shows the raw data: a function selector and a long hex string. An EIP-712 message shows up as a tree of field names, numbers and hashes. The user taps "Confirm" on trust.

That trust gets exploited. In February 2025, attackers stole about $1.5 billion from Bybit after a compromised interface showed signers a routine-looking transfer, while the transaction they actually signed handed control of the wallet to the attackers. The signers couldn't see the difference. [The Block](${BYBIT_URL})

For embedded wallets, there's another twist: the app that requests a signature doesn't draw the approval screen. The wallet does. So the wallet is the last place a user can see what they're agreeing to. [Who actually controls an embedded wallet?](${whoControls})

## What is ERC-7730 clear signing?

[ERC-7730](${EIP_7730_URL}), "Structured Data Clear Signing Format," (sometimes searched as EIP-7730) is an Ethereum standard for describing how a contract call or EIP-712 message should be displayed to the person signing it. It was proposed in February 2024 by a group of authors that includes engineers from Ledger, and it's still a draft standard.

The idea is simple: the team behind a contract publishes a JSON file, called a descriptor, that tells any wallet how to present each function. A descriptor says:

- **Which contract it applies to:** chain IDs and addresses, or an EIP-712 domain, so it can't be applied to an unrelated contract.
- **What the action is:** a plain intent like "Send" or "Swap," or a full sentence such as "Send {value} to {to}."
- **How to format each field:** token amounts scaled by decimals with a ticker, addresses shown by name, timestamps as dates.

Here's a minimal descriptor for an ERC-20 transfer:

\`\`\`json
${TRANSFER_DESCRIPTOR}
\`\`\`

Descriptors are collected in the public [Ethereum clear-signing registry](${REGISTRY_URL}) on GitHub, where protocol teams submit them by pull request. Learn more at [clearsigning.org](${CLEAR_SIGNING_ORG}).

## Before and after: what the user sees

Here's the same 1inch \`clipperSwap\` call on Base, shown two ways. The amounts come from a sample call rendered with the registry's descriptor, not a live price.

| | Without clear signing | With clear signing in 1Shot Wallet |
| --- | --- | --- |
| What the user reads | \`0xd2d374e5…\` sent to \`0x111111125421cA6dc452d289314280a0f8842A65\` | **Swap 1,500.25 USDC for 0.42 ETH** |
| Where it comes from | Raw calldata | The 1inch descriptor in the ERC-7730 registry |
| What the user knows | That some contract will run | Which tokens, how much, and what they get back |

The consent screen also notes that the display comes from the Ethereum clear-signing registry, so users can tell a described action from an undescribed one.

## How it works in 1Shot Wallet

Your app doesn't change anything. When it asks for a signature, the embedded wallet looks up a descriptor on the 1Shot Public Relayer and renders the intent on the consent screen.

- **Your app** sends the request as usual. It doesn't call the registry, run one or supply an API key. If you've followed the [1Shot Wallet quickstart](${walletQuickstart}), clear signing is already on.
- **The relayer** keeps a mirror of the [Ethereum clear-signing registry](${REGISTRY_URL}). It tracks the latest commit on the registry's \`master\` branch and refreshes that mirror every hour.
- **No wallet release needed.** A descriptor merged into the registry is live on the next mirror, in every app that already embeds [1Shot Wallet](${wallet}).

## Which prompts change

Clear signing applies when the registry has a descriptor for the request:

- **Contract calls** sent with \`eth_sendTransaction\`
- **EIP-712 typed messages**, except Sign-In with Ethereum

These keep the screens they already had:

- A decoded ERC-20 transfer
- Sign-In with Ethereum
- A \`wallet_sendCalls\` batch

When the registry has no descriptor, nothing breaks: the wallet shows its generic transaction or message view, and the user can still sign.

## For wallet developers: a public registry API

Supporting ERC-7730 usually means bundling the registry into your wallet and shipping a release every time it changes. The 1Shot Public Relayer gives you an alternative: two read-only lookups, open to any wallet, with no API key or account.

Registry files reference other files and shared field definitions. The lookup merges those in and returns one descriptor for the method you asked about, so you do not walk that tree yourself.

| Route | Use it for | Query parameters |
| --- | --- | --- |
| \`GET /clear-signing/calldata\` | A contract call | \`chainId\`, \`address\`, \`selector\` |
| \`GET /clear-signing/eip712\` | A typed message | \`chainId\`, \`verifyingContract\`, \`primaryType\`, \`encodeTypeHash\` |

Both routes are served on \`https://relayer.1shotapi.com\` (mainnet) and \`https://relayer.1shotapi.dev\` (testnet). For example:

\`\`\`bash
${CALLDATA_CURL}
\`\`\`

A hit for that 1inch \`clipperSwap\` lookup looks like this. Shared field references are already filled in on the real response. \`context\`, \`metadata\`, and most fields are omitted from this example:

\`\`\`json
${LOOKUP_RESULT}
\`\`\`

When there's no match, the route returns HTTP 200 with \`{ "found": false }\`, so a miss is never an error your wallet has to handle specially.

A lookup tells you how a request should be described; your wallet still decides whether to trust and show it. The ERC-7730 spec requires wallets to check that a descriptor's context (chain, address or EIP-712 domain) matches the request before applying it. Parameters, caching and the checks a caller should make before display are in the [clear signing docs](${clearSigningDocs}).

## For protocol teams: get your contract clear-signed

If users interact with your contracts through any wallet, a descriptor in the registry is the most direct way to make your transactions readable everywhere that supports ERC-7730, including 1Shot Wallet.

1. **Write a descriptor** for each contract or EIP-712 message, following the [ERC-7730 spec](${EIP_7730_URL}). Name files with a \`calldata-\` or \`eip712-\` prefix.
2. **Validate it** with the registry's \`erc7730\` Python tooling and add test cases; calldata descriptors need a test for every function they describe.
3. **Open a pull request** to the [Ethereum clear-signing registry](${REGISTRY_URL}), changing only your own project's folder. CI runs automated checks and maintainers review it.

Once it's merged, 1Shot's relayer picks it up within the hour, and every app embedding 1Shot Wallet starts showing it without a release.

## FAQ

${faqBlock}
`;
}
