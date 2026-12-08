import type { WalletConnectLaunch } from "./link";

/**
 * `hub`: the open tab. Opened to pair or by hand, it stays open and answers
 * every session, because apps on plain wagmi WalletConnect never reopen the
 * wallet. `request`: a tab an AppKit app (e.g. Peach) opens for one
 * `requestId`; it answers that request and returns to the app.
 *
 * Every open wallet tab receives every request. One Web Lock per request id
 * decides which tab drives the wallet; `localStorage` markers record answered
 * requests (written before the lock is released, so the order is guaranteed)
 * and the apps known to open their own request tabs, which the hub leaves to
 * those tabs.
 */
export type WalletConnectTabMode = "hub" | "request";

/** Time a request tab has to load and claim its request before the hub takes it. */
export const HUB_CLAIM_GRACE_MS = 1500;
/** Wait for apps known to open their own tab, before the hub falls back. */
export const DEFERRED_CLAIM_MS = 8000;

export const ANSWERED_TTL_SECONDS = 24 * 60 * 60;

const ANSWERED_PREFIX = "1shot-wc-answered:";
const TOPIC_PREFIX = "1shot-wc-opens-tabs-topic:";
const ORIGIN_PREFIX = "1shot-wc-opens-tabs-origin:";
const LOCK_PREFIX = "1shot-wc-request-";

/** Read-only requests that never prompt; they answer silently. */
const QUIET_METHODS: ReadonlySet<string> = new Set([
  "eth_chainId",
  "eth_accounts",
  "wallet_getCapabilities",
  "wallet_getCallsStatus",
  "getAccountAddresses",
]);

export type RequestLock = { release: () => void };

export type ClaimStorage = Pick<
  Storage,
  "getItem" | "setItem" | "removeItem" | "key" | "length"
>;

export function tabModeForLaunch(
  launch: WalletConnectLaunch,
): WalletConnectTabMode {
  return launch.kind === "request" ? "request" : "hub";
}

/**
 * A dApp tab stays for the whole session it was opened for. The first request
 * is often a silent lookup; the signature arrives afterwards with a new id.
 */
export function shouldHandle(
  mode: WalletConnectTabMode,
  launch: { requestId: number | null; sessionTopic: string | null },
  request: { id: number; topic: string },
): boolean {
  if (mode === "hub") return true;
  return launch.sessionTopic !== null && request.topic === launch.sessionTopic;
}

/** `expiryTimestamp` is WalletConnect's request expiry in unix seconds. */
export function isExpired(
  expiryTimestamp: number | undefined,
  nowSeconds: number,
): boolean {
  if (typeof expiryTimestamp !== "number" || !Number.isFinite(expiryTimestamp)) {
    return false;
  }
  return expiryTimestamp <= nowSeconds;
}

/**
 * Quiet polls (`wallet_getCallsStatus`, `eth_chainId`, …) use the short grace
 * even when the app opens its own tab, so a live hub can answer them. A
 * prompt such as `wallet_sendCalls` still waits out {@link DEFERRED_CLAIM_MS}
 * so the request tab can take it first.
 */
export function claimDelayMs(opensOwnTabs: boolean, method?: string): number {
  if (method !== undefined && isQuietMethod(method)) return HUB_CLAIM_GRACE_MS;
  return opensOwnTabs ? DEFERRED_CLAIM_MS : HUB_CLAIM_GRACE_MS;
}

export function isQuietMethod(method: string): boolean {
  return QUIET_METHODS.has(method);
}

/**
 * A dApp tab should wait for a later request. Includes silent lookups, a chain
 * switch (often just before the transaction), and `wallet_sendCalls`, whose
 * confirmation arrives as later `wallet_getCallsStatus` polls. A chain switch
 * can still show a confirmation, so it is not a quiet method.
 */
export function keepsRequestTabOpen(method: string): boolean {
  return (
    isQuietMethod(method) ||
    method === "wallet_switchEthereumChain" ||
    method === "wallet_sendCalls"
  );
}

/** EIP-5792 `wallet_getCallsStatus` code, when the result carries one. */
export function callsStatusCode(result: unknown): number | null {
  if (!result || typeof result !== "object" || !("status" in result)) return null;
  const status = (result as { status: unknown }).status;
  return typeof status === "number" && Number.isFinite(status) ? status : null;
}

/**
 * `200` confirmed, `400` rejected, `500` reverted. `100` and a missing code
 * are still in flight, so the tab stays to answer the next poll.
 */
export function isTerminalCallsStatus(result: unknown): boolean {
  const status = callsStatusCode(result);
  return status === 200 || status === 400 || status === 500;
}

/**
 * The batch id is already with the dApp, and confirmation is a later poll.
 * A terminal status poll is the last request, so it does not count.
 */
export function awaitsCallsConfirmation(method: string, result: unknown): boolean {
  if (method === "wallet_sendCalls") return true;
  if (method === "wallet_getCallsStatus") return !isTerminalCallsStatus(result);
  return false;
}

/** How long a dApp tab waits for a signature after a silent lookup. */
export const REQUEST_FOLLOW_MS = 10_000;
/**
 * How long a dApp tab keeps answering `wallet_getCallsStatus` after a batch
 * submit. Each poll resets it, so a slow confirmation can run longer.
 */
export const CALLS_FOLLOW_MS = 180_000;

export type CallsPendingOutcome = "answered" | "declined" | "failed";

/**
 * A batch stays pending across later quiet calls and failed status polls.
 * Only a terminal `wallet_getCallsStatus` clears it. A declined or failed
 * `wallet_sendCalls` does not start it.
 */
export function trackCallsPending(
  pending: boolean,
  method: string,
  outcome: CallsPendingOutcome,
  result: unknown,
): boolean {
  if (
    method === "wallet_getCallsStatus" &&
    outcome === "answered" &&
    isTerminalCallsStatus(result)
  ) {
    return false;
  }
  if (outcome === "answered" && awaitsCallsConfirmation(method, result)) {
    return true;
  }
  return pending;
}

export function followDelayMs(callsPending: boolean): number {
  return callsPending ? CALLS_FOLLOW_MS : REQUEST_FOLLOW_MS;
}

export function originOf(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

/** Keys whose change means a session's `opensOwnTabs` may have changed. */
export function isOpensTabsKey(key: string | null): boolean {
  return (
    key !== null && (key.startsWith(TOPIC_PREFIX) || key.startsWith(ORIGIN_PREFIX))
  );
}

function browserStorage(): ClaimStorage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

function unixNow(): number {
  return Math.floor(Date.now() / 1000);
}

export class RequestClaims {
  private readonly storage: ClaimStorage | null;
  private readonly now: () => number;

  constructor(
    storage: ClaimStorage | null = browserStorage(),
    now: () => number = unixNow,
  ) {
    this.storage = storage;
    this.now = now;
    this.pruneAnswered();
  }

  /** Hold the request, or null when another tab holds it. */
  tryHold(requestId: number): Promise<RequestLock | null> {
    return this.acquire(requestId, true);
  }

  /** Wait until no other tab holds the request, then hold it. */
  async hold(requestId: number): Promise<RequestLock> {
    const lock = await this.acquire(requestId, false);
    return lock ?? { release: () => {} };
  }

  markAnswered(requestId: number): void {
    this.write(`${ANSWERED_PREFIX}${requestId}`, String(this.now()));
  }

  wasAnswered(requestId: number): boolean {
    return this.read(`${ANSWERED_PREFIX}${requestId}`) !== null;
  }

  markTopicOpensTabs(topic: string): void {
    this.write(`${TOPIC_PREFIX}${topic}`, "1");
  }

  markOriginOpensTabs(origin: string): void {
    this.write(`${ORIGIN_PREFIX}${origin}`, "1");
  }

  /** This session has opened its own 1Shot tab, so closing the open tab is safe. */
  topicOpensTabs(topic: string): boolean {
    return this.read(`${TOPIC_PREFIX}${topic}`) !== null;
  }

  /**
   * Topic or origin. The origin only says the app opened a tab for some earlier
   * session, so use this for the claim delay, never to decide the tab can close.
   */
  opensOwnTabs(peer: { topic: string; origin: string | null }): boolean {
    if (this.topicOpensTabs(peer.topic)) return true;
    return (
      peer.origin !== null &&
      this.read(`${ORIGIN_PREFIX}${peer.origin}`) !== null
    );
  }

  private pruneAnswered(): void {
    const storage = this.storage;
    if (!storage) return;
    const cutoff = this.now() - ANSWERED_TTL_SECONDS;
    const stale: string[] = [];
    try {
      for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index);
        if (!key?.startsWith(ANSWERED_PREFIX)) continue;
        const at = Number(storage.getItem(key));
        if (!Number.isFinite(at) || at < cutoff) stale.push(key);
      }
      for (const key of stale) storage.removeItem(key);
    } catch {
      // Storage unavailable; markers simply are not pruned.
    }
  }

  private read(key: string): string | null {
    try {
      return this.storage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  private write(key: string, value: string): void {
    try {
      this.storage?.setItem(key, value);
    } catch {
      // Storage full or blocked; the lock still serializes tabs.
    }
  }

  private acquire(
    requestId: number,
    ifAvailable: boolean,
  ): Promise<RequestLock | null> {
    const locks =
      typeof navigator === "undefined" ? undefined : navigator.locks;
    if (!locks) return Promise.resolve({ release: () => {} });
    return new Promise((resolve) => {
      void locks.request(
        `${LOCK_PREFIX}${requestId}`,
        { ifAvailable },
        (lock) => {
          if (!lock) {
            resolve(null);
            return undefined;
          }
          return new Promise<void>((release) => {
            resolve({ release: () => release() });
          });
        },
      );
    });
  }
}
