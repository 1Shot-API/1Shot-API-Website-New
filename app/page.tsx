import type { Metadata } from "next";

import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HomeEnterpriseBenefits } from "./components/HomeEnterpriseBenefits";
import { HomeProductJourney } from "./components/HomeProductJourney";
import { HomeTechnicalSection } from "./components/HomeTechnicalSection";
import { HomeUseCases } from "./components/HomeUseCases";
import { JsonLd } from "./components/JsonLd";
import { Nav } from "./components/Nav";
import { OKXCustomerSpotlight } from "./components/OKXCustomerSpotlight";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
} from "./lib/markdown/home-page-content";
import {
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINK_PREVIEW,
  SOCIAL_LINK_PREVIEW_HEIGHT,
  SOCIAL_LINK_PREVIEW_WIDTH,
  TWITTER_CARD_BASE,
  absoluteUrl,
} from "./lib/site";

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
      <main className="site-main">
        <Hero />
        <HomeProductJourney />
        <HomeEnterpriseBenefits />
        <OKXCustomerSpotlight />
        <HomeUseCases />
        <HomeTechnicalSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
