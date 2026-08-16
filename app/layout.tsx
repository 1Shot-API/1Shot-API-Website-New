import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "./components/Analytics";
import { JsonLd } from "./components/JsonLd";
import { WebMcp } from "./components/WebMcp";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  SOCIAL_LINKS,
} from "./lib/site";

const TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "1Shot API",
    "embedded wallet",
    "permissionless embedded wallet",
    "gas abstraction",
    "EIP-7702",
    "EIP-7710",
    "EIP-7715",
    "transaction relayer",
    "smart accounts",
    "web3 infrastructure",
    "passkey wallet",
    "WebAuthn PRF wallet",
    "institutional web3",
    "autonomous agents",
    "server wallet",
  ],
  authors: [{ name: "1Shot API", url: SITE_URL }],
  creator: "1Shot API",
  publisher: "1Shot API",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@1ShotAPI",
    creator: "@1ShotAPI",
    title: TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE, alt: DEFAULT_OG_IMAGE_ALT }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Fill these in once the properties are claimed in Search Console / Bing /
    // other tools and set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in env to
    // activate. Leaving undefined emits no tag.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#239aaa",
};

const ORGANIZATION_JSONLD = {
  "@type": "Organization",
  name: SITE_NAME,
  legalName: "1Shot API",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  description: SITE_DESCRIPTION,
  email: "info@1shotapi.com",
  sameAs: [
    SOCIAL_LINKS.x,
    SOCIAL_LINKS.github,
    SOCIAL_LINKS.linkedin,
    SOCIAL_LINKS.youtube,
  ],
};

const WEBSITE_JSONLD = {
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en-US",
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <head>
        {/* Favicon — vinext does not yet process `metadata.icons`, so emit
            the <link> explicitly. The SVG scales from 16px up to the full
            512px Apple touch icon; duplicating the href as `apple-touch-icon`
            lets iOS home-screen shortcuts use the same artwork. */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Inter:wght@400;500;600;700;800;900&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
        {/* Material Symbols icon font — use display=block (not swap) so ligature
            names like "expand_more" stay hidden until glyphs are ready. */}
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          media="all"
          data-font="material-symbols"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var r=document.documentElement;function markLoaded(){r.classList.add("material-symbols-loaded")}if(!("fonts"in document)||!document.fonts.load){markLoaded();return}var spec='400 24px "Material Symbols Outlined"';if(document.fonts.check(spec)){markLoaded();return}document.fonts.load(spec).then(markLoaded).catch(markLoaded);setTimeout(markLoaded,4e3)})();`,
          }}
        />
        <JsonLd data={[ORGANIZATION_JSONLD, WEBSITE_JSONLD]} />
        <Analytics ga4Id="G-EDEV8QK0H0" />
      </head>
      <body>
        <WebMcp />
        {children}
      </body>
    </html>
  );
}
