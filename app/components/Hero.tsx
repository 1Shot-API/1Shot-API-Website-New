"use client";

import Link from "next/link";
import {
  HOME_HERO_HEADLINE,
  HOME_HERO_SUBCOPY,
} from "../lib/markdown/home-page-content";
import { openSolutionsMenu } from "../lib/solutions-menu";
import { EmbeddedWalletHero } from "../solutions/1shot-wallet/EmbeddedWalletHero";
import { WalletHeroStage } from "./WalletHeroStage";

const [heroLine1, heroLine2] = (() => {
  const commaIndex = HOME_HERO_HEADLINE.indexOf(", ");
  if (commaIndex === -1) {
    return [HOME_HERO_HEADLINE, ""];
  }
  return [
    `${HOME_HERO_HEADLINE.slice(0, commaIndex + 1)}`,
    HOME_HERO_HEADLINE.slice(commaIndex + 2),
  ];
})();

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden hero-gradient">
      <div className="relative min-h-[78vh] flex items-center px-5 sm:px-8 max-w-7xl mx-auto pb-10 md:pb-14">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="z-10">
            <h1 className="text-6xl md:text-7xl font-semibold leading-[1.05] text-slate-900 mb-8 font-headline">
              {heroLine1}
              {heroLine2 ? (
                <>
                  <br />
                  <span className="text-gradient">{heroLine2}</span>
                </>
              ) : null}
            </h1>
            <p className="text-lg text-slate-600 max-w-lg mb-12 leading-relaxed font-body">
              {HOME_HERO_SUBCOPY}
            </p>
            <div className="flex flex-wrap gap-5">
              <button
                type="button"
                onClick={openSolutionsMenu}
                className="bg-[#239aaa] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-slate-900/10 hover:bg-[#1d7f8d] hover:-translate-y-0.5 transition-all inline-block"
              >
                Get Started
              </button>
              <Link
                href="/docs"
                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all inline-block"
              >
                View Docs
              </Link>
            </div>
          </div>

          <div className="relative min-w-0 flex items-center justify-center">
            <WalletHeroStage>
              <EmbeddedWalletHero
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
