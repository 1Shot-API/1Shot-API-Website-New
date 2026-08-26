"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EWalletPresentationMode, OWSProxy } from "@1shotapi/ows-provider";
import {
  subscribeWalletAnalytics,
  type WalletAnalyticsSurface,
} from "../../lib/wallet-analytics";

const WALLET_URL = "https://wallet.1shotapi.com/";
const WALLET_SIZE_X = 360;
const WALLET_SIZE_Y = 600;
const LOAD_TIMEOUT_MS = 7000;
const PRODUCT_NAME = "1Shot Wallet";

type LoadState = "loading" | "ready" | "error";

type EmbeddedWalletHeroProps = {
  analyticsSurface: WalletAnalyticsSurface;
  tagline?: string;
  radius?: string;
};

/**
 * Static shell matching the live wallet's layout so the iframe can swap in
 * without a structural jump. Chrome that is known ahead of time (product name,
 * tagline) renders as real text; dynamic regions render as sized surfaces.
 */
function WalletShell({
  productName,
  tagline,
}: {
  productName: string;
  tagline: string;
}) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col bg-[var(--color-page)] px-6 pb-7 pt-8"
    >
      <div className="mb-8 flex items-center gap-3">
        <div className="size-10 shrink-0 rounded-xl bg-[var(--color-surface-brand-strong)]" />
        <div className="min-w-0">
          <p className="truncate font-headline text-sm font-semibold text-[var(--color-text-primary)]">
            {productName}
          </p>
          <p className="truncate text-xs text-[var(--color-text-muted)]">
            {tagline}
          </p>
        </div>
      </div>
      <div className="mb-3 h-3 w-20 rounded-full bg-[var(--color-surface-brand-strong)]" />
      <div className="mb-8 h-10 w-40 rounded-xl bg-[var(--color-surface-neutral)]" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-24 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-brand)]" />
        <div className="h-24 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-neutral)]" />
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-14 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]" />
        <div className="h-14 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]" />
        <div className="h-14 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]" />
      </div>
      <div className="mt-auto h-12 rounded-xl bg-[var(--color-surface-brand-strong)]" />
    </div>
  );
}

export function EmbeddedWalletHero({
  analyticsSurface,
  tagline = "Permissionless Embedded Wallet",
  radius,
}: EmbeddedWalletHeroProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const loadStateRef = useRef<LoadState>("loading");
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  const configureOptions = {
    copy: {
      productName: PRODUCT_NAME,
      tagline,
    },
    theme: {
      primary: "#239aaa",
      ...(radius ? { radius } : {}),
    },
  };

  const retry = useCallback(() => {
    setLoadState("loading");
    loadStateRef.current = "loading";
    setErrorMessage(null);
    setSessionKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) {
      return;
    }

    let cancelled = false;
    let proxy: OWSProxy | null = null;
    let unsubscribeAnalytics: (() => void) | null = null;
    const timeoutId = window.setTimeout(() => {
      if (!cancelled && loadStateRef.current === "loading") {
        setLoadState("error");
        loadStateRef.current = "error";
        setErrorMessage("Live preview is taking longer than expected.");
      }
    }, LOAD_TIMEOUT_MS);

    void (async () => {
      container.replaceChildren();
      setLoadState("loading");
      loadStateRef.current = "loading";
      setErrorMessage(null);

      try {
        proxy = await OWSProxy.create(container, WALLET_URL, {
          walletSizeX: WALLET_SIZE_X,
          walletSizeY: WALLET_SIZE_Y,
          presentationMode: EWalletPresentationMode.Inline,
        });

        if (cancelled) {
          proxy.destroy();
          return;
        }

        await proxy.rpc("configure", configureOptions);

        if (cancelled) {
          proxy.destroy();
          return;
        }

        unsubscribeAnalytics = subscribeWalletAnalytics(proxy, analyticsSurface);

        if (cancelled) {
          unsubscribeAnalytics();
          unsubscribeAnalytics = null;
          proxy.destroy();
          return;
        }

        setLoadState("ready");
        loadStateRef.current = "ready";
      } catch (error) {
        if (cancelled) {
          return;
        }
        setLoadState("error");
        loadStateRef.current = "error";
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Failed to connect to wallet",
        );
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      unsubscribeAnalytics?.();
      unsubscribeAnalytics = null;
      proxy?.destroy();
      container.replaceChildren();
    };
  }, [analyticsSurface, sessionKey, tagline, radius]);

  return (
    <div className="embedded-wallet-host relative flex w-full min-w-0 max-w-full justify-center">
      <section
        className="embedded-wallet-frame relative h-[600px] w-[360px] shrink-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-page)] shadow-[var(--panel-shadow)]"
        aria-label="1Shot Wallet live preview"
      >
        <div
          ref={mountRef}
          className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${
            loadState === "ready" ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute inset-0 z-10 transition-opacity duration-300 motion-reduce:transition-none ${
            loadState === "ready"
              ? "pointer-events-none opacity-0"
              : "opacity-100"
          }`}
        >
          <WalletShell productName={PRODUCT_NAME} tagline={tagline} />
          <div
            className="absolute inset-x-0 bottom-8 text-center"
            aria-live="polite"
          >
            {loadState === "loading" ? (
              <p className="text-sm font-medium text-slate-500">
                Connecting to wallet…
              </p>
            ) : null}
          </div>
        </div>

        {loadState === "error" ? (
          <div className="absolute inset-x-6 bottom-8 z-20 flex flex-col items-center justify-center gap-3 rounded-xl border border-[var(--color-border)] bg-white px-5 py-4 text-center shadow-[var(--panel-shadow)]">
            <p className="text-sm font-medium text-slate-700">
              Could not load the wallet preview.
            </p>
            {errorMessage ? (
              <p className="sr-only">
                {errorMessage}
              </p>
            ) : null}
            <button
              type="button"
              onClick={retry}
              className="btn-secondary min-h-10 px-4 py-2 text-sm"
            >
              Retry
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
