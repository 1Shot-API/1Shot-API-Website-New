import type { Metadata } from "next";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { HomePlatformStats } from "./components/HomePlatformStats";
import { OKXCustomerSpotlight } from "./components/OKXCustomerSpotlight";
import { ProblemSolution } from "./components/ProblemSolution";
import { FeatureGrid } from "./components/FeatureGrid";
import { SdkPreview } from "./components/SdkPreview";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { JsonLd } from "./components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "./lib/site";

const HOME_TITLE = "1Shot API — Web3 Infrastructure for Wallets and Agents";
const HOME_DESCRIPTION =
  "Ship embedded wallet experiences and gas abstraction with no API keys, no MAU fees and no per-user op metering.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    type: "website",
    images: [
      {
        url: absoluteUrl(SOCIAL_LINK_PREVIEW),
        width: SOCIAL_LINK_PREVIEW_WIDTH,
        height: SOCIAL_LINK_PREVIEW_HEIGHT,
        alt: HOME_TITLE,
      },
    ],
  },
  twitter: {
    ...TWITTER_CARD_BASE,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: absoluteUrl(SOCIAL_LINK_PREVIEW), alt: HOME_TITLE }],
  },
};

const HOMEPAGE_JSONLD = {
  "@type": "WebPage",
  name: HOME_TITLE,
  description: HOME_DESCRIPTION,
  url: SITE_URL,
  isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: absoluteUrl(SOCIAL_LINK_PREVIEW),
    width: SOCIAL_LINK_PREVIEW_WIDTH,
    height: SOCIAL_LINK_PREVIEW_HEIGHT,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={HOMEPAGE_JSONLD} />
      <Nav />
      <main className="pt-20">
        <Hero />
        <HomePlatformStats />
        <OKXCustomerSpotlight />
        <FeatureGrid />
        <ProblemSolution />
        <SdkPreview />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
