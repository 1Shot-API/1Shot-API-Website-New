"use client";

import { EWalletPresentationMode, OWSProxy } from "@1shotapi/ows-provider";
import { useCallback, useEffect, useRef, useState } from "react";

import { subscribeWalletAnalytics } from "../../lib/wallet-analytics";

import {
  EMBEDDED_WALLET_FRAME_CLASS,
  LOAD_TIMEOUT_MS,
  DEFAULT_TAGLINE,
  PRODUCT_NAME,
  WALLET_SIZE_X,
  WALLET_SIZE_Y,
  WALLET_URL,
  type EmbeddedWalletHeroProps,
} from "./wallet-hero-shared";
import { WalletShell } from "./WalletShell";

type LoadState = "loading" | "ready" | "error";

export function EmbeddedWalletHeroLive({
  analyticsSurface,
  tagline = DEFAULT_TAGLINE,
  radius,
}: EmbeddedWalletHeroProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const loadStateRef = useRef<LoadState>("loading");
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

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
        className={EMBEDDED_WALLET_FRAME_CLASS}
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
              <p className="sr-only">{errorMessage}</p>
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
