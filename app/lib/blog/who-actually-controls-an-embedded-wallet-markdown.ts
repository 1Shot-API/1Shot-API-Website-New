import { absoluteUrl } from "../site";

export const WHO_CONTROLS_EMBEDDED_WALLET_SLUG =
  "who-actually-controls-an-embedded-wallet";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE = "Who Actually Controls an Embedded Wallet?";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG = "Embedded Wallet Control: Provider Dependency";

export const SEO_DESCRIPTION =
  "Enterprises should evaluate embedded wallets across three connected dimensions: genuine self-custody, access that survives the provider, and economics that support growth rather than tax it.";

export const BLOG_FAQ = [
  {
    question: "How do you test whether an embedded wallet is genuinely non-custodial?",
    answer:
      "Ask who holds the key, who can move assets, and who approves transactions—and then trace the signing path. MPC labels alone are not enough. A wallet can be described as self-custodial while still requiring a provider to reconstruct credentials, coordinate signatures, or approve access.",
  },
  {
    question:
      "Will users retain access if the embedded wallet provider disappears?",
    answer:
      "Only if the architecture survives the provider. Users should keep the same address, assets, and usable signing path through an outage, ownership change, or shutdown. Export and recovery features help only when users can exercise them without provider cooperation and restore signing before termination.",
  },
  {
    question:
      "Are embedded wallet provider economics aligned with enterprise growth?",
    answer:
      "Not always. Fees tied to wallet creation, active-user tiers, or signatures can tax growth without adding value. Usage caps can block new signups during a surge while existing users keep working—creating a commercial dependency that looks like a product outage.",
  },
  {
    question:
      "What should enterprises require before selecting an embedded wallet?",
    answer:
      "Convert the three tests into concrete requirements: portability across applications, independence of the signing path, outage and termination behavior, pricing impact on existing users and new signups, SLA and remedy, recovery-data control, and demonstrated export or migration in a test environment—not only through support.",
  },
  {
    question: "How does 1Shot answer the three evaluation tests?",
    answer:
      "1Shot separates the end-user wallet from the service provider. Keys are derived locally through the WebAuthn PRF extension inside the browser, the wallet stays portable across compatible applications, and developers can integrate without MAU fees, signing fees, or user limits.",
  },
] as const;

export function buildWhoControlsEmbeddedWalletMarkdown(): string {
  const page = absoluteUrl(`/blog/${WHO_CONTROLS_EMBEDDED_WALLET_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const embeddedWallets = absoluteUrl("/blog/what-are-embedded-wallets");
  const ripEmbedded = absoluteUrl("/blog/rip-embedded-wallets-stop-paying-privy");
  const stablecoinOnboarding = absoluteUrl(
    "/blog/stablecoin-onboarding-conversion",
  );
  const webauthnPrf =
    "https://github.com/w3c/webauthn/blob/main/explainers/prf-extension.md";

  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: ${SEO_TITLE_TAG}
description: ${SEO_DESCRIPTION}
---

# ${SEO_HEADLINE}

> ${SEO_DESCRIPTION}

## Convenience is not the same as control

If an embedded wallet disappears with its provider, it was never truly the user's wallet. Before choosing a provider, enterprises should ask whether the wallet is genuinely non-custodial, whether users will retain access if the provider becomes unavailable, and whether the service's economics align with the business.

[Embedded-wallet overview](${embeddedWallets}) explains the category and its high-level tradeoffs; this article goes deeper on operational continuity—what must remain available for users to keep signing and accessing assets if the original provider is no longer in the loop.

Some provider-managed embedded wallets rely on proprietary, [cloud-hosted cryptographic infrastructure](https://docs.privy.io/security/wallet-infrastructure/architecture) to authorize transactions. The user may be described as controlling the account, but continued access still depends on the provider's servers, policies, pricing, and continued operation.

## Is the wallet genuinely non-custodial?

A wallet is genuinely non-custodial only when the user controls transaction approval and the provider cannot move assets independently. Enterprises should begin by asking who holds the key, who can move assets, and who approves transactions.

MPC is not itself the source of lock-in. The mechanical question is where the signing participants live and whether the user can satisfy the quorum independently. Web3Auth describes a [self-custodial MPC model](https://web3auth.io/mpc.html), while [server-only MPC](https://blog.web3auth.io/mpc-embedded-wallet-comparison/) executes signing across provider-hosted nodes. Privy documents a [2-of-2 key-share architecture](https://docs.privy.io/security/wallet-infrastructure/architecture); Turnkey uses a [secure-enclave model](https://docs.turnkey.com/security/non-custodial-key-mgmt).

## Will users retain access if the provider disappears?

**Diagram:** Provider-dependent access routes every signature through proprietary cloud-hosted authorization. User-controlled access keeps signing on the user's device and uses the blockchain directly.

Durability is the practical test of user control. Users should retain the same address, assets, and usable signing path if the provider suffers an outage, changes ownership, or shuts down.

Some architectures provide meaningful escape hatches. [Privy documents private-key export](https://docs.privy.io/wallets/wallets/export), as [does Turnkey](https://docs.turnkey.com/api-reference/activities/export-private-key), while Privy also offers [cloud recovery](https://docs.privy.io/wallets/advanced-topics/new-devices/cloud-recovery) for some on-device configurations.

Ownership changes are not hypothetical. Web3Auth's 2025 [change-of-ownership notice](https://web3auth.io/docs/change-of-ownership) moved the service under Consensys, and Stripe now identifies [Privy as a Stripe company](https://stripe.com/en-br/newsroom/news/aws-stripe-agentcore-privy).

Together, these dependencies create four risks: service continuity, switching costs, commercial exposure, and user trust.

**First**, the provider becomes part of the application's critical path. **Second**, switching costs increase over time.

## Are the provider's economics aligned with the business?

Economic alignment means the provider gets paid for the value it adds without turning wallet creation, user growth, or routine signing into recurring tolls.

### A failure mode teams miss

Consider a hypothetical DeFi strategy curator platform called Hypothiq. After widespread earned media coverage, Hypothiq experiences a surge of new signups—but forgot to upgrade its embedded wallet provider account. New users hit the provider's account limit and cannot create wallets.

**Finally**, users may reasonably question whether "self-custody" means anything if access still depends on a single company's infrastructure.

## What enterprises should require

Enterprises should convert these three principles into concrete, testable requirements before selecting a provider:

- Can users access the same address and assets without the original application?
- Does every signature depend on the provider's infrastructure?
- What happens during an outage or service termination?
- Do changes in provider pricing affect users who already hold assets or the business's ability to allow new signups?
- Is the wallet compatible with other applications and interfaces?
- What SLA and remedy apply if the signing path fails?
- Who controls recovery data, logs, subprocessors, incident notice, and retention?
- Can the provider demonstrate export, recovery, and migration in a test environment rather than only through a support process?

Keys should remain under the user's control. Authentication should rely on established web standards and device security rather than a proprietary signing environment. The wallet should be portable and retain the same address and assets across compatible applications.

## How 1Shot answers the three tests

[1Shot separates the end-user wallet](${wallet}) from the service provider through the [WebAuthn PRF extension](${webauthnPrf}). Users retain control of their keys, addresses, and assets through browser-native infrastructure rather than a proprietary, cloud-hosted signing platform.

Developers can integrate without a business account, API key, MAU fee, signing fee, or user limit.

## Related reading

- [What are embedded wallets?](${embeddedWallets})
- [RIP Embedded Wallets: Stop Paying Privy](${ripEmbedded})
- [Stablecoin onboarding conversion](${stablecoinOnboarding})

## Frequently asked questions

${faqBlock}

---
Canonical: ${page}
`;
}
