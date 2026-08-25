import { absoluteUrl } from "../site";

export const EMBEDDED_WALLETS_SESSION_KEYS_SLUG =
  "embedded-wallets-session-keys";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE = "Embedded Wallets: What Are Session Keys?";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG = "Session Keys for Embedded Wallets";

export const SEO_DESCRIPTION =
  "Session keys let embedded wallets act without repeated user approval—but their value is bounded, revocable authority, not fewer prompts alone. Learn how delegations, ERC-7710, and ERC-7715 scope that authority.";

export const SEO_CATEGORY = "Embedded wallets";

export const OG_IMAGE = "/images/blog/Session-Keys.png";
export const OG_IMAGE_WIDTH = 1400;
export const OG_IMAGE_HEIGHT = 800;
export const OG_IMAGE_ALT =
  "Session keys and delegation boundaries for embedded wallets";

export const SEO_KEYWORDS = [
  "session keys",
  "embedded wallet session keys",
  "embedded wallet delegation",
  "ERC-7710",
  "ERC-7715",
  "EIP-7702",
  "execution permissions",
  "gas abstraction",
  "agentic finance",
  "MetaMask Advanced Permissions",
  "delegation manager",
  "embedded wallet permissions",
  "smart account session keys",
  "enterprise wallet evaluation",
  "1Shot Wallet",
] as const;

export const BLOG_FAQ = [
  {
    question: "What is a session key in an embedded wallet?",
    answer:
      "A session key is a temporary key or account that can act for a user's wallet within defined limits. It lets an application approve later transactions without exposing the wallet's primary key or interrupting the user for every action. A useful session defines both how long the authority lasts and what the delegated key can do.",
  },
  {
    question: "Are session keys the same as delegations?",
    answer:
      "No—they describe different layers of the same pattern. Session keys are the broader concept of temporary or scoped authority. Delegation frameworks such as ERC-7710 and MetaMask Advanced Permissions are one way to request, grant, and redeem that authority with enforceable onchain or wallet-level boundaries.",
  },
  {
    question:
      "What is the difference between session keys and gas abstraction?",
    answer:
      "Session keys address authorization—who may act and within what limits. Gas abstraction addresses execution—how transactions get submitted without the user holding native gas tokens or returning to the wallet for every action. Relayers and paymasters handle the transaction path without expanding the session's authority.",
  },
  {
    question:
      "What should enterprises evaluate before granting session authority?",
    answer:
      "Ask whether authority can be limited by asset, destination, amount, frequency, chain, and time; whether the user can inspect, revoke, or allow the session to expire; whether the user retains custody; whether gas can be sponsored without broadening the permission; and whether each action can be proven to have stayed within policy.",
  },
  {
    question: "How does 1Shot support constrained session delegation?",
    answer:
      "1Shot supports constrained account delegation using draft ERC-7710 and ERC-7715 with EIP-7702-compatible account capabilities, so applications and agents can act inside a policy the user understands and the infrastructure can enforce—without taking custody or receiving the user's root authority.",
  },
] as const;

export function buildEmbeddedWalletsSessionKeysMarkdown(): string {
  const page = absoluteUrl(`/blog/${EMBEDDED_WALLETS_SESSION_KEYS_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const gasQuickstart = absoluteUrl("/docs/quickstarts/gas-sponsorship-eip7710");
  const embeddedWallets = absoluteUrl("/blog/what-are-embedded-wallets");
  const whoControls = absoluteUrl(
    "/blog/who-actually-controls-an-embedded-wallet",
  );

  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: ${SEO_TITLE_TAG}
description: ${SEO_DESCRIPTION}
---

# ${SEO_HEADLINE}

Session keys let embedded wallets act without asking the user to approve every transaction. Their value, however, is not merely fewer prompts.

A well-designed session key gives an application less authority than the user's primary wallet and makes that boundary enforceable.

Session keys and delegations are therefore not competing approaches. Session keys describe the broader pattern of temporary or scoped authority, while delegation frameworks are one way to request, grant, and redeem that authority.

## What is a session key?

A session key is a temporary key or account that can act for a user's wallet within defined limits. It lets an application approve later transactions without exposing the wallet's primary key or interrupting the user for every action.

Session keys are a design pattern rather than one settled Ethereum standard, so implementations vary. A useful session should define both how long the authority lasts and what the delegated key can do.

## How delegations scope session-key authority

Delegation frameworks can express those limits as enforceable permissions. In MetaMask's Advanced Permissions model, for example, a user grants a session account authority that can be redeemed through a Delegation Manager. Useful boundaries include:

- approved assets;
- approved counterparties and contract targets;
- per-transaction and aggregate spending limits;
- permitted frequency;
- expiration and revocation;
- permitted calls, chains, or outcomes.

These controls turn a session from a temporary credential into bounded authority. An application, service, or AI agent can act inside the policy without taking custody or receiving the user's root authority.

## Why embedded wallets and AI agents need both permission and execution layers

Session keys address authorization, while gas abstraction addresses execution. Removing repeated approval prompts does not help if every automated action still depends on the user holding a native gas token or returning to the wallet. Relayers, paymasters, and similar infrastructure can handle that transaction path without expanding the session's authority.

For agentic finance, the permission must also describe the intended result. An agent authorized to "sign for the next hour" has a clock, not a financial policy. An agent authorized to pay one vendor up to $500 per week in USDC for 30 days has an instruction the user can understand, the infrastructure can enforce, and the enterprise can review.

Draft [ERC-7715](https://eips.ethereum.org/EIPS/eip-7715) defines wallet methods for requesting, inspecting, and revoking execution permissions. Draft [ERC-7710](https://eips.ethereum.org/EIPS/eip-7710) defines an onchain interface for redeeming them, and [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) can give an existing Externally Owned Account (EOA) smart-account capabilities without changing its address. EIP-7702 does not standardize sessions by itself, so applications still need to evaluate which permissions and wallet interfaces are actually supported.

## What enterprises should evaluate

1Shot supports constrained account delegation using draft ERC-7710 and ERC-7715 with EIP-7702-compatible account capabilities. Before giving software recurring authority over an embedded wallet, enterprises should ask:

1. Can authority be limited by asset, destination, amount, frequency, chain, and time?
2. Can the user inspect, revoke, or allow the session to expire?
3. Does the user retain custody of the wallet and funds?
4. Can the application sponsor or abstract gas without broadening the permission?
5. Can the application prove that each action stayed within policy and recover cleanly when a permission becomes invalid?

The best session-key architecture does more than hide wallet prompts. It turns one informed approval into limited, revocable, and verifiable authority that remains tied to the user's intended outcome.

## Learn more about 1Shot Wallet

[Explore the 1Shot Wallet](${wallet}) — a permissionless embedded wallet with programmable permissions for assets, counterparties, amounts, frequency, and duration.

## Frequently asked questions

${faqBlock}

## Sources

- [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702)
- [ERC-7710](https://eips.ethereum.org/EIPS/eip-7710)
- [ERC-7715](https://eips.ethereum.org/EIPS/eip-7715)
- [ERC-4337 Session Keys & Delegation](https://docs.erc4337.io/smart-accounts/session-keys-and-delegation.html)
- [MetaMask Advanced Permissions](https://docs.metamask.io/smart-accounts-kit/guides/advanced-permissions/execute-on-metamask-users-behalf/)
- [Joe Pegler, EIP-7702 Did Its Job. Portable Sessions Are Still Waiting](https://peglerweb.services/blog/eip-7702-dapp-interoperability/)

## Related reading

- [What are embedded wallets?](${embeddedWallets})
- [Who actually controls an embedded wallet?](${whoControls})
- [Gas abstraction quickstart (EIP-7710)](${gasQuickstart})
- [Gas abstraction relayer solution](${gasRelayer})

---
Canonical: ${page}
`;
}
