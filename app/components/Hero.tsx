"use client";

import Link from "next/link";
import {
  HOME_HERO_EYEBROW,
  HOME_HERO_HEADLINE_LINES,
  HOME_HERO_SUBCOPY,
  HOME_ROUTES,
} from "../lib/markdown/home-page-content";
import { trackHomeCta } from "../lib/home-analytics";
import { EmbeddedWalletHero } from "../solutions/1shot-wallet/EmbeddedWalletHero";
import { AccentHeading, SectionEyebrow } from "./home/HomePrimitives";
import { WalletHeroStage } from "./WalletHeroStage";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-page)]">
      <div className="home-container px-5 sm:px-8">
        <div className="grid items-center gap-8 pt-10 pb-0 md:pt-14 lg:min-h-[calc(100vh-var(--site-header-height))] lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:items-stretch lg:gap-8 lg:py-0 xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)]">
          <div className="relative z-10 flex min-w-0 flex-col justify-center lg:pr-6 lg:py-16">
            <SectionEyebrow>{HOME_HERO_EYEBROW}</SectionEyebrow>
            <AccentHeading
              as="h1"
              before={HOME_HERO_HEADLINE_LINES[0]}
              accent={HOME_HERO_HEADLINE_LINES[1].replace(".", "")}
              after="."
              lineBreakBeforeAccent
              className="mb-6 max-w-xl text-[2.5rem] leading-[1.05] sm:text-[3rem] lg:text-[3.25rem] xl:text-[3.5rem]"
            />
            <p className="mb-7 max-w-lg text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg sm:leading-[1.6]">
              {HOME_HERO_SUBCOPY}
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href={HOME_ROUTES.playground}
                className="btn-primary w-full sm:w-auto"
                onClick={() => trackHomeCta("see_wallet_click", "hero")}
              >
                See the Wallet
              </Link>
              <a
                href={HOME_ROUTES.contact}
                className="btn-secondary w-full sm:w-auto"
                onClick={() => trackHomeCta("talk_to_us_click", "hero")}
              >
                Talk to Us
              </a>
            </div>
            <p className="mt-4">
              <Link
                href={HOME_ROUTES.quickstart}
                className="btn-text"
                onClick={() => trackHomeCta("quickstart_click", "hero")}
              >
                Developers: Read the quickstart →
              </Link>
            </p>
          </div>

          <div className="hero-product-bleed relative min-w-0">
            <WalletHeroStage>
              <EmbeddedWalletHero
                analyticsSurface="homepage"
                tagline="The ultimate embedded wallet."
                radius="2rem"
              />
            </WalletHeroStage>
          </div>
        </div>
      </div>
    </section>
  );
}
