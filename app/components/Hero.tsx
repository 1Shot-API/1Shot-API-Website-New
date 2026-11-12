"use client";

import Link from "next/link";

import { trackHomeCta } from "../lib/home-analytics";
import {
  HOME_HERO_EYEBROW,
  HOME_HERO_HEADLINE_LINES,
  HOME_HERO_SUBCOPY,
  HOME_ROUTES,
} from "../lib/markdown/home-page-content";
import { EmbeddedWalletHero } from "../solutions/1shot-wallet/EmbeddedWalletHero";
import { MARKETING_LIVE_WALLET_TAGLINE } from "../solutions/1shot-wallet/wallet-hero-shared";

import { AccentHeading, SectionEyebrow } from "./home/HomePrimitives";
import { Icon } from "./Icon";
import { WalletHeroStage } from "./WalletHeroStage";

function TelegramLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.464.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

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
            <p className="mb-3 max-w-lg text-base leading-relaxed text-[var(--color-text-body)] sm:text-lg sm:leading-[1.6]">
              {HOME_HERO_SUBCOPY}
            </p>
            <a
              href="https://partners.circle.com/partner/1shot-api"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Circle Alliance Partner"
              className="mb-6 inline-flex w-fit items-center gap-1.5 self-start font-[family-name:var(--font-headline)] text-base font-semibold tracking-[-0.01em] text-[#3d3652]"
            >
              <img
                src="/images/logos/platforms/circle-logo-2021.svg"
                alt=""
                className="h-[22px] w-auto"
              />
              Alliance Partner
            </a>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-end sm:gap-4">
              <Link
                href={HOME_ROUTES.playground}
                className="btn-primary w-full sm:w-auto"
                onClick={() => trackHomeCta("see_wallet_click", "hero")}
              >
                Start Building
              </Link>
              <div className="flex w-full flex-col items-center gap-1.5 sm:w-auto">
                <SectionEyebrow className="mb-0 text-center">
                  Contact
                </SectionEyebrow>
                <div className="flex w-full gap-3">
                  <a
                    href={HOME_ROUTES.contact}
                    className="btn-secondary h-11 flex-1 min-w-[6.25rem] px-7 sm:w-auto sm:flex-none"
                    aria-label="Email us"
                    onClick={() => trackHomeCta("talk_to_us_click", "hero")}
                  >
                    <Icon name="mail" className="text-[1.35rem]" />
                  </a>
                  <a
                    href={HOME_ROUTES.telegram}
                    className="btn-secondary h-11 flex-1 min-w-[6.25rem] px-7 sm:w-auto sm:flex-none"
                    aria-label="Talk on Telegram"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackHomeCta("telegram_click", "hero")}
                  >
                    <TelegramLogo className="size-[1.35rem]" />
                  </a>
                </div>
              </div>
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
                tagline={MARKETING_LIVE_WALLET_TAGLINE}
                radius="2rem"
              />
            </WalletHeroStage>
          </div>
        </div>
      </div>
    </section>
  );
}
