"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EWalletPresentationMode, OWSProxy } from "@1shotapi/ows-provider";

const WALLET_URL = "https://wallet.1shotapi.com/";
const WALLET_SIZE_X = 360;
const WALLET_SIZE_Y = 600;

type LoadState = "loading" | "ready" | "error";

type EmbeddedWalletHeroProps = {
  tagline?: string;
  radius?: string;
};

export function EmbeddedWalletHero({
  tagline = "Permissionless Embedded Wallet",
  radius,
}: EmbeddedWalletHeroProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  const setStyleOptions = {
    copy: {
      productName: "1Shot Wallet",
      tagline,
    },
    theme: {
      primary: "#239aaa",
      ...(radius ? { radius } : {}),
    },
  };

  const retry = useCallback(() => {
    setLoadState("loading");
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

    void (async () => {
      container.replaceChildren();
      setLoadState("loading");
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

        await proxy.rpc("setStyle", setStyleOptions);

        if (cancelled) {
          proxy.destroy();
          return;
        }

        setLoadState("ready");
      } catch (error) {
        if (cancelled) {
          return;
        }
        setLoadState("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Failed to connect to wallet",
        );
      }
    })();

    return () => {
      cancelled = true;
      proxy?.destroy();
      container.replaceChildren();
    };
  }, [sessionKey, tagline, radius]);

  return (
    <div className="relative flex w-full min-w-0 max-w-full items-center justify-center">
      <div
        className="relative h-[600px] w-[360px] shrink-0 overflow-hidden rounded-2xl border-2 border-[#239aaa] shadow-2xl shadow-slate-900/10"
        aria-label="1Shot Wallet live preview"
      >
        <div ref={mountRef} className="absolute inset-0" />

        {loadState === "loading" ? (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-white/90 px-6 text-center shadow-2xl shadow-slate-900/10">
            <p className="text-sm font-medium text-slate-600">
              Connecting to wallet…
            </p>
          </div>
        ) : null}

        {loadState === "error" ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-2xl bg-white px-6 text-center shadow-2xl shadow-slate-900/10">
            <p className="text-sm font-medium text-slate-700">
              Could not load the wallet preview.
            </p>
            {errorMessage ? (
              <p className="text-xs text-slate-500 [overflow-wrap:anywhere]">
                {errorMessage}
              </p>
            ) : null}
            <button
              type="button"
              onClick={retry}
              className="rounded-lg bg-[#239aaa] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1d7f8d]"
            >
              Retry
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
