"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ComponentType,
} from "react";

import { trackHomeCta } from "../../lib/home-analytics";

import {
  DEFAULT_TAGLINE,
  DESKTOP_AUTO_LOAD_MIN_WIDTH,
  EMBEDDED_WALLET_FRAME_CLASS,
  PRODUCT_NAME,
  type EmbeddedWalletHeroProps,
} from "./wallet-hero-shared";
import { WalletShell } from "./WalletShell";

export type { EmbeddedWalletHeroProps } from "./wallet-hero-shared";
export { WalletShell } from "./WalletShell";

type LiveHeroComponent = ComponentType<EmbeddedWalletHeroProps>;

export function EmbeddedWalletHero(props: EmbeddedWalletHeroProps) {
  const tagline = props.tagline ?? DEFAULT_TAGLINE;
  const [LiveHero, setLiveHero] = useState<LiveHeroComponent | null>(null);
  const [activating, setActivating] = useState(false);

  const loadLive = useCallback(() => {
    if (LiveHero) {
      return;
    }

    setActivating(true);
    void import("./EmbeddedWalletHeroLive")
      .then((mod) => {
        setLiveHero(() => mod.EmbeddedWalletHeroLive);
      })
      .finally(() => {
        setActivating(false);
      });
  }, [LiveHero]);

  const handleActivate = useCallback(() => {
    const category =
      props.analyticsSurface === "wallet_page" ? "wallet_page" : "homepage";
    trackHomeCta("try_live_wallet_click", props.analyticsSurface, category);
    loadLive();
  }, [loadLive, props.analyticsSurface]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(min-width: ${DESKTOP_AUTO_LOAD_MIN_WIDTH}px)`,
    );
    if (mediaQuery.matches) {
      loadLive();
    }
  }, [loadLive]);

  if (LiveHero) {
    return <LiveHero {...props} tagline={tagline} />;
  }

  const showGateButton = !activating;

  return (
    <div className="embedded-wallet-host relative flex w-full min-w-0 max-w-full justify-center">
      <section
        className={EMBEDDED_WALLET_FRAME_CLASS}
        aria-label="1Shot Wallet preview — tap Try live wallet to load interactive demo"
      >
        <WalletShell productName={PRODUCT_NAME} tagline={tagline} />

        <div className="absolute inset-0 z-20 flex items-center justify-center px-6">
          {showGateButton ? (
            <button
              type="button"
              onClick={handleActivate}
              className="btn-primary min-h-11 px-5 py-2.5 text-sm"
              aria-label="Load live 1Shot Wallet preview"
            >
              Try live wallet
            </button>
          ) : (
            <p
              className="text-sm font-medium text-slate-500"
              aria-live="polite"
            >
              Connecting to wallet…
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
