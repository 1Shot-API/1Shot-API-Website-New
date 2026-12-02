"use client";

import { useEffect, useId, useRef, useState } from "react";

import { appHost } from "./appName";
import { readWalletConnectLaunch } from "./link";
import {
  RequestClaims,
  type RequestLock,
  type WalletConnectTabMode,
} from "./requestClaims";
import type {
  ConsentProposal,
  ConsentRequest,
  ReturnTarget,
  SessionSummary,
  WalletConnectActions,
} from "./types";
import { verifyLabel } from "./verify";

type HostStatus = { message: string; isError: boolean };

export function WalletConnectHost() {
  const containerRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<WalletConnectActions | null>(null);
  const approveRef = useRef<HTMLButtonElement>(null);
  const dismissRef = useRef<HTMLButtonElement>(null);
  const [proposal, setProposal] = useState<ConsentProposal | null>(null);
  const [request, setRequest] = useState<ConsentRequest | null>(null);
  const [returnTarget, setReturnTarget] = useState<ReturnTarget | null>(null);
  const [status, setStatus] = useState<HostStatus | null>(null);
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [mode, setMode] = useState<WalletConnectTabMode | null>(null);
  const [waiting, setWaiting] = useState(0);
  const [busy, setBusy] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    let requestLock: RequestLock | null = null;

    void (async () => {
      try {
        // Claim before the heavy client chunk loads so the open tab leaves it to us.
        const launch = readWalletConnectLaunch(
          window.location.search,
          window.location.hash,
        );
        const claims = new RequestClaims();
        if (launch.kind === "request") {
          claims.markTopicOpensTabs(launch.sessionTopic);
          requestLock = await claims.tryHold(launch.requestId);
          if (!requestLock && !cancelled) {
            // A StrictMode remount can race the previous mount's release.
            await new Promise((resolve) => window.setTimeout(resolve, 250));
            requestLock = await claims.tryHold(launch.requestId);
          }
          if (cancelled) {
            requestLock?.release();
            return;
          }
          if (!requestLock) {
            setMode("request");
            setStatus({
              message: "This request is open in another 1Shot Wallet tab.",
              isError: false,
            });
            window.close();
            return;
          }
        }
        const { mountWalletConnectHost } = await import("./client");
        if (cancelled) return;
        const actions = await mountWalletConnectHost(
          container,
          { launch, claims, requestLock },
          {
            onProposal: (next) => {
              if (!cancelled) setProposal(next);
            },
            onRequest: (next) => {
              if (!cancelled) setRequest(next);
            },
            onSessions: (next) => {
              if (!cancelled) setSessions(next);
            },
            onStatus: (message, isError = false) => {
              if (!cancelled) setStatus(message ? { message, isError } : null);
            },
            onReturn: (target) => {
              if (!cancelled) setReturnTarget(target);
            },
            onWaiting: (count) => {
              if (!cancelled) setWaiting(count);
            },
          },
        );
        if (cancelled) {
          actions.stop();
          return;
        }
        actionsRef.current = actions;
        setMode(actions.mode);
        stop = () => actions.stop();
      } catch (error) {
        requestLock?.release();
        if (cancelled) return;
        console.warn(
          "[walletconnect] failed to start",
          error instanceof Error ? error.message : error,
        );
      }
    })();

    return () => {
      cancelled = true;
      stop?.();
      requestLock?.release();
      actionsRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (waiting === 0) return;
    const baseTitle = document.title;
    const flagged = `(${waiting}) Confirm request - 1Shot Wallet`;
    const sync = () => {
      document.title = document.hidden ? flagged : baseTitle;
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      document.title = baseTitle;
    };
  }, [waiting]);

  useEffect(() => {
    if (!proposal && !request) return;
    (proposal && proposal.verify !== "threat"
      ? approveRef
      : dismissRef
    ).current?.focus();
  }, [proposal, request]);

  useEffect(() => {
    if (!proposal && !request) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || busy) return;
      if (proposal) void actionsRef.current?.rejectProposal();
      else void actionsRef.current?.rejectRequest();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [proposal, request, busy]);

  const consent = proposal ?? request;
  const threat = consent?.verify === "threat";

  async function approve() {
    setBusy(true);
    try {
      await actionsRef.current?.approveProposal();
    } finally {
      setBusy(false);
    }
  }

  function returnToApp() {
    if (!returnTarget) return;
    const opener = window.opener as Window | null;
    if (opener && !opener.closed) {
      try {
        opener.focus();
      } catch {
        // Cross-origin focus can throw. Closing the tab is still the return path.
      }
    }
    window.close();
  }

  const showSessions = mode === "hub" && sessions.length > 0;
  // Closing is the only way back (AppKit opens us with noopener), so offer it
  // only when every connected app reopens 1Shot for its next request.
  const hubReturnName =
    showSessions && sessions.every((session) => session.opensOwnTabs)
      ? sessions.length === 1
        ? sessions[0].name
        : "your apps"
      : null;
  const needsOpenTab = showSessions
    ? sessions.filter((session) => !session.opensOwnTabs)
    : [];
  const keepOpenNames =
    needsOpenTab.length === 0
      ? null
      : needsOpenTab.length === 1
        ? needsOpenTab[0].name
        : "these apps";

  return (
    <div className="walletconnect-backdrop fixed inset-0 flex flex-col items-center justify-[safe_center] gap-3 overflow-y-auto p-4 text-[var(--color-text-primary)]">
      <div
        className="relative h-[min(600px,calc(100dvh-8rem))] w-[min(360px,calc(100vw-2rem))] shrink-0 overflow-hidden rounded-2xl shadow-[var(--panel-shadow)]"
      >
        <div ref={containerRef} className="absolute inset-0" />
      </div>

      {status || showSessions ? (
        <div className="w-[min(360px,calc(100vw-2rem))] space-y-2 text-sm">
          {status ? (
            <p
              aria-live="polite"
              className={`text-center text-xs ${
                status.isError
                  ? "text-red-700"
                  : "text-[var(--color-text-muted)]"
              }`}
              role={status.isError ? "alert" : "status"}
            >
              {status.message}
            </p>
          ) : null}
          {keepOpenNames ? (
            <p className="text-center text-xs text-[var(--color-text-muted)]">
              Keep this tab open while you use {keepOpenNames}.
            </p>
          ) : null}
          {showSessions ? (
            <ul className="max-h-40 space-y-1 overflow-y-auto overscroll-contain pr-1">
              {sessions.map((session) => (
                <li
                  className="flex items-center justify-between gap-3 rounded-xl bg-[var(--color-surface)] px-3 py-2"
                  key={session.topic}
                >
                  <span className="min-w-0 truncate">
                    <span className="font-medium">{session.name}</span>
                    <span className="ml-2 text-xs text-[var(--color-text-muted)]">
                      {appHost(session.url)}
                    </span>
                  </span>
                  <button
                    className="shrink-0 text-xs font-medium text-[var(--color-action)]"
                    onClick={() => void actionsRef.current?.disconnect(session.topic)}
                    type="button"
                  >
                    Disconnect
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          {hubReturnName && !consent ? (
            <div className="flex justify-center pt-1">
              <button
                className="max-w-full truncate rounded-full bg-[var(--color-action)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--panel-shadow)]"
                onClick={() => window.close()}
                type="button"
              >
                Return to {hubReturnName}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {returnTarget && mode === "request" ? (
        <button
          className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full bg-[var(--color-action)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--panel-shadow)]"
          onClick={returnToApp}
          type="button"
        >
          Return to {returnTarget.name || "app"}
        </button>
      ) : null}
      {consent && !busy ? (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-slate-950/45 p-4 sm:items-center">
          <div
            aria-labelledby={titleId}
            aria-modal="true"
            className="w-full max-w-md rounded-2xl bg-[var(--color-surface)] p-5 shadow-[var(--panel-shadow)]"
            role="dialog"
          >
            <p
              className={`text-xs font-semibold uppercase tracking-wide ${
                threat
                  ? "text-red-700"
                  : consent.verify === "mismatch"
                    ? "text-amber-700"
                    : "text-[var(--color-action)]"
              }`}
            >
              {verifyLabel(consent.verify)}
            </p>
            <h1
              className="mt-2 font-[family-name:var(--font-headline)] text-xl font-semibold"
              id={titleId}
            >
              {consent.name}
            </h1>
            <p className="mt-1 break-all text-sm text-[var(--color-text-muted)]">
              {consent.url}
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-body)]">
              {proposal
                ? threat
                  ? "This site is flagged as malicious. The connection is blocked."
                  : "This app wants to connect to your wallet."
                : "This request was blocked because the site is flagged as malicious."}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                className="rounded-full px-4 py-2 text-sm font-medium text-[var(--color-text-body)] disabled:opacity-50"
                disabled={busy}
                ref={dismissRef}
                onClick={() =>
                  void (proposal
                    ? actionsRef.current?.rejectProposal()
                    : actionsRef.current?.rejectRequest())
                }
                type="button"
              >
                {proposal ? "Reject" : "Close"}
              </button>
              {proposal && !threat ? (
                <button
                  className="rounded-full bg-[var(--color-action)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                  disabled={busy}
                  onClick={() => void approve()}
                  ref={approveRef}
                  type="button"
                >
                  {busy ? "Confirm in the wallet…" : "Connect"}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
