import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "./components/Analytics";
import { JsonLd } from "./components/JsonLd";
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

// Fonts — `next/font/google` eliminates the render-blocking stylesheet link
// we used to ship in <head>, and emits proper preload hints so the fonts
// swap in quickly without layout shift. `display: "swap"` avoids invisible
// text during the swap period.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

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
    "gas abstraction",
    "EIP-7702",
    "EIP-7710",
    "EIP-7715",
    "transaction relayer",
    "smart wallet",
    "web3 infrastructure",
    "passkey wallet",
    "WebAuthn PRF",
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
  const fontClasses = [
    inter.variable,
    manrope.variable,
    spaceGrotesk.variable,
    "light",
  ].join(" ");

  return (
    <html lang="en" className={fontClasses}>
      <head>
        {/* Favicon — vinext does not yet process `metadata.icons`, so emit
            the <link> explicitly. The SVG scales from 16px up to the full
            512px Apple touch icon; duplicating the href as `apple-touch-icon`
            lets iOS home-screen shortcuts use the same artwork. */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        {/* Material Symbols is used only for UI icons (no LCP impact). Load
            it non-render-blocking via the print-media swap trick: the
            stylesheet is fetched during idle but only applied once JS
            rewrites `media` to "all". A <noscript> fallback covers users
            without JS. The bootstrap string below intentionally uses
            dangerouslySetInnerHTML because React does not accept the
            string-form `onload` attribute that this pattern relies on. */}
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          media="print"
          data-font="material-symbols"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          />
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var l=document.querySelector('link[data-font=\"material-symbols\"]');if(l){l.addEventListener('load',function(){l.media='all';});if(l.sheet){l.media='all';}}",
          }}
        />
        <JsonLd data={[ORGANIZATION_JSONLD, WEBSITE_JSONLD]} />
        <Analytics ga4Id="G-EDEV8QK0H0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
