import type { Metadata } from "next";
import { Suspense } from "react";

import { Nav } from "../components/Nav";
import {
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "../lib/site";

import { WalletPlaygroundApp } from "./WalletPlaygroundApp";

const PATH = "/playground";
const TITLE = "Embedded Wallet Playground | 1Shot API";
const DESCRIPTION =
  "Interactive embedded wallet page for testing user flows, EIP-1193 compliant signature operations, verifiable credentials, and branding customization for the 1Shot Embedded Wallet.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    type: "website",
    images: [
      {
        url: absoluteUrl(SOCIAL_LINK_PREVIEW),
        width: SOCIAL_LINK_PREVIEW_WIDTH,
        height: SOCIAL_LINK_PREVIEW_HEIGHT,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: absoluteUrl(SOCIAL_LINK_PREVIEW), alt: TITLE }],
  },
};

export default function PlaygroundPage() {
  return (
    <>
      <Nav />
      <main className="site-main">
        <div className="min-h-[calc(100dvh-var(--site-header-height))]">
          <Suspense fallback={null}>
            <WalletPlaygroundApp />
          </Suspense>
        </div>
      </main>
    </>
  );
}
