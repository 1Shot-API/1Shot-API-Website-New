"use client";

import { useEffect, useId, useRef, useState } from "react";

import type {
  ConsentProposal,
  ConsentRequest,
  ReturnTarget,
  SessionSummary,
  WalletConnectActions,
} from "./types";
import { verifyLabel } from "./verify";

type Status = { message: string; isError: boolean };

export function WalletConnectHost() {
  const containerRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<WalletConnectActions | null>(null);
  const approveRef = useRef<HTMLButtonElement>(null);
  const dismissRef = useRef<HTMLButtonElement>(null);
  const [proposal, setProposal] = useState<ConsentProposal | null>(null);
  const [request, setRequest] = useState<ConsentRequest | null>(null);
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [sessionsOpen, setSessionsOpen] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);
  const [returnTarget, setReturnTarget] = useState<ReturnTarget | null>(null);
  const [busy, setBusy] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let stop: (() => void) | undefined;

    void (async () => {
      try {
        const { mountWalletConnectHost } = await import("./client");
        if (cancelled) return;
        const actions = await mountWalletConnectHost(container, {
          onProposal: (next) => {
            if (!cancelled) setProposal(next);
          },
          onRequest: (next) => {
            if (!cancelled) setRequest(next);
          },
          onSessions: (next) => {
            if (!cancelled) setSessions(next);
          },
          onStatus: (message, isError) => {
            if (cancelled) return;
            setStatus(message ? { message, isError: Boolean(isError) } : null);
          },
          onReturn: (target) => {
            if (!cancelled) setReturnTarget(target);
          },
        });
        if (cancelled) {
          actions.stop();
          return;
        }
        actionsRef.current = actions;
        stop = () => actions.stop();
      } catch (error) {
        if (cancelled) return;
        setStatus({
          message:
            error instanceof Error ? error.message : "WalletConnect failed to start",
          isError: true,
        });
      }
    })();

    return () => {
      cancelled = true;
      stop?.();
      actionsRef.current = null;
    };
  }, []);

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

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[var(--color-page)] p-4 text-[var(--color-text-primary)]">
      <div
        className="relative h-[min(600px,calc(100dvh-2rem))] w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl shadow-[var(--panel-shadow)]"
      >
        <div ref={containerRef} className="absolute inset-0" />
      </div>

      {status ? (
        <p
          className={`fixed left-4 top-4 z-20 max-w-[min(24rem,calc(100%-8rem))] rounded-xl px-3 py-2 text-sm shadow-[var(--panel-shadow)] ${
            status.isError
              ? "bg-red-50 text-red-800"
              : "bg-[var(--color-surface)] text-[var(--color-text-body)]"
          }`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}

      {sessions.length > 0 ? (
        <div className="fixed right-4 top-4 z-20">
          <button
            className="rounded-full bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-[var(--color-text-primary)] shadow-[var(--panel-shadow)]"
            onClick={() => setSessionsOpen((open) => !open)}
            type="button"
          >
            Sessions ({sessions.length})
          </button>
          {sessionsOpen ? (
            <ul className="mt-2 w-72 overflow-hidden rounded-2xl bg-[var(--color-surface)] shadow-[var(--panel-shadow)]">
              {sessions.map((session) => (
                <li
                  className="flex items-center gap-3 border-b border-[var(--color-border)] px-3 py-3 last:border-b-0"
                  key={session.topic}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {session.name}
                    </span>
                    <span className="block truncate text-xs text-[var(--color-text-muted)]">
                      {session.url}
                    </span>
                  </span>
                  <button
                    className="shrink-0 text-sm font-medium text-[var(--color-action)]"
                    onClick={() => void actionsRef.current?.disconnect(session.topic)}
                    type="button"
                  >
                    Disconnect
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {returnTarget ? (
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
