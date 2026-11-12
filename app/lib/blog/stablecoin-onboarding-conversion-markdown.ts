import { absoluteUrl } from "../site";

export const STABLECOIN_ONBOARDING_CONVERSION_SLUG =
  "stablecoin-onboarding-conversion";

/** Full editorial headline — used for the H1 and JSON-LD `headline`. */
export const SEO_HEADLINE =
  "Why Stablecoin Onboarding Loses Most Users Before the First Transaction";

/** Shorter, keyword-front-loaded variant that survives SERP truncation. */
export const SEO_TITLE_TAG =
  "Stablecoin Onboarding Conversion: Why Users Drop Off";

export const SEO_DESCRIPTION =
  "Only about 1 in 3 fiat onramp attempts succeed end to end. Where stablecoin onboarding breaks — and the 6 metrics to track before your next wallet feature.";

export const BLOG_FAQ = [
  {
    question: "What percentage of crypto onramp attempts succeed?",
    answer:
      "Roughly one in three. Across the global mix of providers, payment methods, and geographies measured in Onramper client data, about 1 in 3 fiat onramp attempts succeeds end to end. That is a global average rather than a per-product benchmark — completion rates vary widely by region and by the routing behind the flow.",
  },
  {
    question: "Why do users abandon stablecoin onboarding?",
    answer:
      "Failure is spread across the journey rather than concentrated in one step. A user may hit an unsupported payment method, a failed identity check, a rejected card, an unfamiliar network selector, or a manual wallet transfer. Each step may be defensible in isolation, but together they create a funnel few mainstream users will tolerate.",
  },
  {
    question: "Why can't users transact after funding their wallet?",
    answer:
      "Funding and transacting are separate problems. A wallet can hold stablecoins and still be unable to move them if it lacks the native token needed to pay gas. Gas abstraction removes that final blocker so the asset the user already holds is enough to complete the transaction.",
  },
  {
    question: "How much can better identity verification improve conversion?",
    answer:
      "Enough to change the shape of the funnel. Sumsub reports that one customer reduced onboarding time by 63%, cut drop-off by 56%, and increased completed verifications by 165% after redesigning the process. That is a provider-specific example rather than a universal benchmark, but it shows how much leverage sits in the flow itself.",
  },
  {
    question: "What onboarding metrics should product teams track?",
    answer:
      "Measure the complete path from signup to first successful transaction: wallet creation rate, identity completion rate, funding attempt and success rate, time to funded wallet, first-transaction completion rate, and the failure reason at every handoff. Optimizing wallet creation alone can hide the real problem.",
  },
] as const;

export function buildStablecoinOnboardingConversionMarkdown(): string {
  const page = absoluteUrl(`/blog/${STABLECOIN_ONBOARDING_CONVERSION_SLUG}`);
  const wallet = absoluteUrl("/solutions/1shot-wallet");
  const embeddedWallets = absoluteUrl("/blog/what-are-embedded-wallets");
  const gasRelayer = absoluteUrl("/solutions/gas-relayer");
  const vsCoinbase = absoluteUrl("/blog/1shot-vs-coinbase-cdp");
  const onramperData =
    "https://www.linkedin.com/pulse/onramper-round-up-data-edition-onramper-t2gae";
  const onramperCheckout =
    "https://onramper.com/blog/why-use-a-fiat-to-crypto-onramp-aggregator";
  const sumsubCase = "https://sumsub.com/customers/noah/";

  const faqBlock = BLOG_FAQ.map(
    (item) => `### ${item.question}\n\n${item.answer}`,
  ).join("\n\n");

  return `---
title: ${SEO_TITLE_TAG}
description: ${SEO_DESCRIPTION}
---

# ${SEO_HEADLINE}

**Global average (Onramper client data):** roughly 1 in 3 fiat onramp attempts succeeds end to end. Each step along the way has its own failure mode — payment method (unsupported method or rejected card), identity (verification fails or is abandoned), network (unfamiliar chain selector), transfer (manual wallet transfer required), and gas (funded, but no native token to transact). Success requires every step; failure requires only one.

Roughly one in three fiat onramp attempts succeeds end to end across the global provider, payment-method, and geography mix measured in [Onramper client data](${onramperData}).

That does not mean every product converts at 33%. It means the category has a structural conversion problem before a user makes the first useful transaction.

## Where onboarding fails: payment, KYC, network, transfer, and gas

A user may encounter an unsupported payment method, a failed identity check, a rejected card, an unfamiliar network selector, or a manual wallet transfer. Even after funding succeeds, the user may be blocked because the wallet lacks the native token needed for gas.

Each step may be defensible in isolation. Together, they create a funnel few mainstream users will tolerate.

Onramper's earlier checkout analysis estimated that abandonment can reach 90% in broken or confusing flows. Identity improvements can also materially change outcomes: [Sumsub reports](${sumsubCase}) that one customer reduced onboarding time by 63%, cut drop-off by 56%, and increased completed verifications by 165% after redesigning the process. These are provider-specific examples, not universal benchmarks, but they show how much leverage exists in the flow itself.

## Why more onramp and wallet vendors make conversion worse

Teams often respond to each failure with another vendor: one for keys, one for identity, one for fiat funding, one for gas, one for routing, and another for execution. The enterprise then owns the seams between them.

The user experiences those seams as redirects, repeated prompts, unfamiliar terms, and errors that no single provider can explain.

## What a continuous stablecoin onboarding flow looks like

A production stablecoin experience should let a user:

- create a self-custodial account inside the application;
- complete identity requirements once;
- fund the account without leaving the product;
- transact using the asset already held;
- move across chains when the product requires it;
- withdraw to traditional financial rails.

The chain of actions can remain sophisticated. The interface should not require the user to become sophisticated first.

## Onboarding metrics to measure, from signup to first transaction

Before adding another wallet feature, measure the complete path from signup to first successful transaction:

1. Wallet creation rate
2. Identity completion rate
3. Funding attempt and success rate
4. Time to funded wallet
5. First-transaction completion rate
6. Failure reason at every handoff

Optimizing wallet creation alone can hide the real problem. The relevant outcome is a funded, usable account that completes the action the customer came to perform.

Over the next month, we will break down the architecture behind that experience: [embedded self-custody](${embeddedWallets}), constrained delegation, [gas abstraction](${gasRelayer}), and the complete enterprise wallet stack.

The future of stablecoin onboarding will not be won by the product that creates a wallet fastest. It will be won by the product that loses the fewest users before value moves.

## Frequently Asked Questions

${faqBlock}

## Explore 1Shot Wallet

[Explore the 1Shot Wallet](${wallet}) — embedded self-custody, passkey-native keys, and gas abstraction for enterprise stablecoin products.

## Related

- [Explore the 1Shot Wallet](${wallet})
- [What are embedded wallets?](${embeddedWallets})
- [Gas abstraction relayer](${gasRelayer})
- [1Shot vs Coinbase CDP](${vsCoinbase})

## Sources

- [Onramper client data](${onramperData})
- [Onramper checkout analysis](${onramperCheckout})
- [Sumsub customer case study (Noah)](${sumsubCase})

Canonical: ${page}
`;
}
