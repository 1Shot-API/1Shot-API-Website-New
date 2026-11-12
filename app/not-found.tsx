import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { TWITTER_CARD_BASE } from "./lib/site";

const TITLE = "Page not found";
const DESCRIPTION =
  "The page you're looking for doesn't exist on 1Shot API.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  twitter: { ...TWITTER_CARD_BASE, title: TITLE, description: DESCRIPTION },
};

const recoveryLinks = [
  { label: "Documentation", href: "/docs" },
  { label: "Blog", href: "/blog" },
  { label: "1Shot Wallet", href: "/solutions/1shot-wallet" },
];

export default function NotFoundPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 md:py-24 text-center">
          <div className="text-xs font-label font-bold uppercase tracking-[0.3em] text-[#239aaa] mb-3">
            404
          </div>
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 mb-4">
            Page not found
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed mb-10">
            This page doesn&apos;t exist or may have moved.
          </p>
          <Link
            href="/"
            className="inline-block bg-[#239aaa] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-slate-900/10 hover:bg-[#1d7f8d] hover:-translate-y-0.5 transition-all mb-10"
          >
            Back to home
          </Link>
          <nav
            aria-label="Helpful links"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {recoveryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#239aaa] font-semibold hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
