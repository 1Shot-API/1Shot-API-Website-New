import { absoluteUrl } from "../site";

export const WHO_CONTROLS_EMBEDDED_WALLET_SLUG =
  "who-actually-controls-an-embedded-wallet";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE = "Who Actually Controls an Embedded Wallet?";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG = "Embedded Wallet Control: Provider Dependency";

export const SEO_DESCRIPTION =
  "Some embedded wallets leave continued access dependent on a proprietary provider. A durable self-custodial wallet remains accessible across applications and blockchain infrastructure if the original provider becomes unavailable.";

export const BLOG_FAQ = [
  {
    question: "Who actually controls an embedded wallet?",
    answer:
      "It depends on the architecture. Many provider-managed embedded wallets describe users as controlling their accounts, but every signature still passes through proprietary, cloud-hosted signing infrastructure. A durable embedded wallet keeps keys under the user's control and does not require the original provider to reconstruct credentials or approve access.",
  },
  {
    question:
      "What is the difference between custody and continued access for embedded wallets?",
    answer:
      "Custody asks who holds the key and who can move assets. Continued access asks whether users can still sign transactions if the wallet provider becomes unavailable. A wallet can be labeled self-custodial while still requiring a particular provider to coordinate signatures, recover credentials, or approve access.",
  },
  {
    question: "What happens if an embedded wallet provider shuts down?",
    answer:
      "With provider-dependent wallets, users may still own assets onchain but lose the practical ability to access or recover them. With a durable architecture, the wallet separates from the service provider: keys remain on the user's device, the address stays the same, and users can access the account through another compatible interface.",
  },
  {
    question:
      "What should enterprises evaluate when choosing an embedded wallet?",
    answer:
      "Look beyond integration time and login UX. Evaluate who controls the wallet after creation, whether every signature depends on the provider's infrastructure, whether users can access the same address outside the original application, what happens during an outage or service termination, and whether pricing changes affect users who already hold assets.",
  },
  {
    question:
      "Can a self-custodial embedded wallet work without the original provider?",
    answer:
      "Yes, when keys are derived locally through standards such as the WebAuthn PRF extension rather than stored in a proprietary signing platform. The wallet should remain portable across compatible applications and retain the same address and assets without requiring the vendor that created it.",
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

${SEO_DESCRIPTION}

If an embedded wallet disappears with its provider, it was never truly the user's wallet. One of the most important questions enterprises should ask is what happens when the provider becomes unavailable.

[Embedded wallets](${embeddedWallets}) have made blockchain applications substantially easier to use. A user can create an account inside an application without installing a separate wallet, recording a seed phrase, or learning how public and private keys work.

But a simple interface does not necessarily mean the underlying wallet is independent of the provider that created it.

Many provider-managed embedded wallets rely on proprietary, cloud-hosted cryptographic infrastructure to authorize transactions. The user may be described as controlling the account, but continued access still depends on the provider's servers, policies, pricing, and continued operation.

That distinction matters because nominal ownership means little without continued access.

## Custody and continued access are different questions

Enterprises often begin their wallet evaluation with custody. Who holds the key? Can the provider move the user's assets? Does the user control transaction approval?

Those are necessary questions, but they do not fully address operational control.

A wallet can be described as self-custodial while still requiring a particular provider to reconstruct credentials, coordinate signatures, or approve access. If that service becomes unavailable, the user may still own the assets onchain while losing the practical ability to access or recover them.

Enterprises should therefore ask a second set of questions:

- Can users access the same address and assets without the original application?
- Does every signature depend on the provider's infrastructure?
- What happens during an outage or service termination?
- Can the enterprise migrate without asking users to create new wallets?
- Do changes in provider pricing affect users who already hold assets or the business's ability to allow new signups?
- Is the wallet compatible with other applications and interfaces?

The answers determine whether the wallet is truly part of the user's digital identity or simply an account inside one company's system.

## Vendor dependency becomes product risk

A wallet can outlast the application that created it. It may hold money, credentials, permissions, and transaction history long after the user leaves the product.

Replacing an analytics tool may disrupt reporting, but replacing a wallet provider can affect access to assets users already own. For enterprises, this dependency creates several distinct risks: the provider becomes part of the critical path; switching costs increase over time; provider economics can shape margins; and users may question whether self-custody means anything if access still depends on one company's infrastructure.

## Self-custody should survive the service provider

A durable embedded wallet separates the wallet from the service used to create or access it. Keys should remain under the user's control. Authentication should rely on established web standards and device security rather than a proprietary signing environment. The wallet should be portable and retain the same address and assets across compatible applications.

## What enterprises should evaluate

An embedded wallet decision should extend beyond integration time and login options. The better question is: who owns and controls the wallet after it is created?

## 1Shot is built for durable user control

1Shot separates the end-user wallet from the service provider through the [WebAuthn PRF extension](${webauthnPrf}). Users retain control of their keys, addresses, and assets through browser-native infrastructure rather than a proprietary, cloud-hosted signing platform.

Learn more: [1Shot Wallet](${wallet})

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
