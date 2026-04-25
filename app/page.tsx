import type { Metadata } from "next";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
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
  absoluteUrl,
} from "./lib/site";

const HOME_TITLE = "1Shot API — Web3 Infrastructure for Autonomous Agents";
const HOME_DESCRIPTION =
  "Ship gas-abstracted transactions, smart-wallet infrastructure, and institutional-grade server wallets in a single shot. 1Shot API is the high-performance execution layer for modern Web3 products.";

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
        <OKXCustomerSpotlight />
        <ProblemSolution />
        <FeatureGrid />
        <SdkPreview />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
