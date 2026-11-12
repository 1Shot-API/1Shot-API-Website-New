import type { Metadata } from "next";

import { TWITTER_CARD_BASE, absoluteUrl } from "./site";

export type LegalRoute = {
  path: string;
  title: string;
  heading: string;
  description: string;
  footerLabel?: string;
};

export const LEGAL_ROUTES = {
  developerTerms: {
    path: "/legal/developer-terms",
    title: "1Shot Developer Terms of Service",
    heading: "1Shot Developer Terms of Service",
    description:
      "The terms that govern your access to and use of the 1Shot API developer platform.",
    footerLabel: "Developer Terms",
  },
  publicInfrastructureTerms: {
    path: "/legal/public-infrastructure-terms",
    title: "1Shot Public Infrastructure Terms",
    heading: "1Shot Public Infrastructure Terms",
    description:
      "The terms that govern use of 1Shot API public infrastructure services.",
    footerLabel: "Public Infrastructure Terms",
  },
  walletTerms: {
    path: "/legal/wallet-terms",
    title: "1Shot Wallet End User Terms of Service",
    heading: "1Shot Wallet End User Terms of Service",
    description:
      "The terms that govern creation and use of a non-custodial wallet through 1Shot-provided wallet interfaces.",
    footerLabel: "Wallet Terms",
  },
  acceptableUsePolicy: {
    path: "/legal/acceptable-use-policy",
    title: "1Shot Acceptable Use Policy",
    heading: "1Shot Acceptable Use Policy",
    description:
      "Rules and restrictions for acceptable use of 1Shot API services.",
    footerLabel: "Acceptable Use Policy",
  },
  privacyPolicy: {
    path: "/privacy-policy",
    title: "1Shot Privacy Policy",
    heading: "1Shot Privacy Policy",
    description:
      "Learn how 1Shot API collects, uses, and protects your personal information.",
    footerLabel: "Privacy Policy",
  },
} as const satisfies Record<string, LegalRoute>;

export function legalPageMetadata(route: LegalRoute): Metadata {
  return {
    title: route.title,
    description: route.description,
    alternates: { canonical: route.path },
    openGraph: {
      title: route.title,
      description: route.description,
      url: absoluteUrl(route.path),
      type: "website",
    },
    twitter: {
      ...TWITTER_CARD_BASE,
      title: route.title,
      description: route.description,
    },
  };
}

export const FOOTER_LEGAL_LINKS = [
  LEGAL_ROUTES.developerTerms,
  LEGAL_ROUTES.publicInfrastructureTerms,
  LEGAL_ROUTES.walletTerms,
  LEGAL_ROUTES.acceptableUsePolicy,
  LEGAL_ROUTES.privacyPolicy,
] as const;
