import type { Metadata } from "next";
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
const TITLE = "1Shot API | Wallet Host Playground";
const DESCRIPTION =
  "Interactive host layer for testing setStyle and EIP-1193 against the 1Shot Wallet branding iframe.";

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
      <main className="pt-[4.5rem] sm:pt-20">
        <div className="min-h-[calc(100dvh-4.5rem)] sm:min-h-[calc(100dvh-5rem)]">
          <WalletPlaygroundApp />
        </div>
      </main>
    </>
  );
}
