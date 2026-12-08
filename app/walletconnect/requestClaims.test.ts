import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  ANSWERED_TTL_SECONDS,
  DEFERRED_CLAIM_MS,
  HUB_CLAIM_GRACE_MS,
  RequestClaims,
  claimDelayMs,
  CALLS_FOLLOW_MS,
  REQUEST_FOLLOW_MS,
  awaitsCallsConfirmation,
  followDelayMs,
  isExpired,
  isOpensTabsKey,
  isQuietMethod,
  isTerminalCallsStatus,
  keepsRequestTabOpen,
  trackCallsPending,
  originOf,
  shouldHandle,
  tabModeForLaunch,
  type ClaimStorage,
} from "./requestClaims";

describe("WalletConnect request claims", () => {
  it("treats only a dApp request link as a request tab", () => {
    assert.equal(
      tabModeForLaunch({ kind: "request", requestId: 7, sessionTopic: "t" }),
      "request",
    );
    assert.equal(tabModeForLaunch({ kind: "pair", uri: "wc:x@2?symKey=k" }), "hub");
    assert.equal(tabModeForLaunch({ kind: "none" }), "hub");
    assert.equal(tabModeForLaunch({ kind: "invalid", message: "bad" }), "hub");
  });

  it("lets the hub handle every request", () => {
    const launch = { requestId: null, sessionTopic: null };
    assert.equal(shouldHandle("hub", launch, { id: 1, topic: "a" }), true);
    assert.equal(shouldHandle("hub", launch, { id: 2, topic: "b" }), true);
  });

  it("keeps a request tab for later requests on the same session", () => {
    const launch = { requestId: 42, sessionTopic: "topic-a" };
    assert.equal(shouldHandle("request", launch, { id: 42, topic: "topic-a" }), true);
    assert.equal(shouldHandle("request", launch, { id: 99, topic: "topic-a" }), true);
    assert.equal(shouldHandle("request", launch, { id: 99, topic: "topic-b" }), false);
    assert.equal(
      shouldHandle("request", { requestId: null, sessionTopic: null }, { id: 42, topic: "topic-a" }),
      false,
    );
  });

  it("flags requests whose expiry has passed", () => {
    assert.equal(isExpired(100, 99), false);
    assert.equal(isExpired(100, 100), true);
    assert.equal(isExpired(100, 101), true);
  });

  it("keeps requests without a usable expiry", () => {
    assert.equal(isExpired(undefined, 1_000), false);
    assert.equal(isExpired(Number.NaN, 1_000), false);
  });

  it("waits longer before claiming for apps that open their own tabs", () => {
    assert.equal(claimDelayMs(true), DEFERRED_CLAIM_MS);
    assert.equal(claimDelayMs(false), HUB_CLAIM_GRACE_MS);
    assert.equal(claimDelayMs(true, "wallet_sendCalls"), DEFERRED_CLAIM_MS);
    assert.equal(claimDelayMs(true, "wallet_getCallsStatus"), HUB_CLAIM_GRACE_MS);
    assert.equal(claimDelayMs(true, "eth_chainId"), HUB_CLAIM_GRACE_MS);
    assert.equal(claimDelayMs(false, "wallet_getCallsStatus"), HUB_CLAIM_GRACE_MS);
    assert.ok(DEFERRED_CLAIM_MS > HUB_CLAIM_GRACE_MS);
  });

  it("treats read-only lookups as quiet", () => {
    assert.equal(isQuietMethod("eth_chainId"), true);
    assert.equal(isQuietMethod("wallet_getCallsStatus"), true);
    assert.equal(isQuietMethod("eth_sendTransaction"), false);
    assert.equal(isQuietMethod("personal_sign"), false);
    assert.equal(isQuietMethod("wallet_switchEthereumChain"), false);
  });

  it("keeps a dApp tab open after a chain switch", () => {
    assert.equal(keepsRequestTabOpen("eth_chainId"), true);
    assert.equal(keepsRequestTabOpen("wallet_switchEthereumChain"), true);
    assert.equal(keepsRequestTabOpen("wallet_sendCalls"), true);
    assert.equal(keepsRequestTabOpen("eth_sendTransaction"), false);
    assert.equal(keepsRequestTabOpen("personal_sign"), false);
  });

  it("stays for an in-flight batch and returns on a finished status", () => {
    assert.equal(isTerminalCallsStatus({ status: 100 }), false);
    assert.equal(isTerminalCallsStatus({ status: 200 }), true);
    assert.equal(isTerminalCallsStatus({ status: 400 }), true);
    assert.equal(isTerminalCallsStatus({ status: 500 }), true);
    assert.equal(isTerminalCallsStatus({}), false);
    assert.equal(isTerminalCallsStatus(null), false);
    assert.equal(awaitsCallsConfirmation("wallet_sendCalls", { id: "0x1" }), true);
    assert.equal(awaitsCallsConfirmation("wallet_getCallsStatus", { status: 100 }), true);
    assert.equal(awaitsCallsConfirmation("wallet_getCallsStatus", {}), true);
    assert.equal(awaitsCallsConfirmation("wallet_getCallsStatus", { status: 200 }), false);
    assert.equal(awaitsCallsConfirmation("wallet_getCallsStatus", { status: 400 }), false);
    assert.equal(awaitsCallsConfirmation("wallet_getCallsStatus", { status: 500 }), false);
    assert.equal(awaitsCallsConfirmation("eth_sendTransaction", "0xabc"), false);
  });

  it("keeps the long idle until a terminal calls status", () => {
    let pending = trackCallsPending(false, "wallet_sendCalls", "answered", { id: "0x1" });
    assert.equal(pending, true);
    pending = trackCallsPending(pending, "wallet_getCallsStatus", "answered", { status: 100 });
    assert.equal(pending, true);
    pending = trackCallsPending(pending, "wallet_getCallsStatus", "failed", undefined);
    assert.equal(pending, true);
    pending = trackCallsPending(pending, "eth_chainId", "answered", "0x1");
    assert.equal(pending, true);
    assert.equal(followDelayMs(pending), CALLS_FOLLOW_MS);
    assert.equal(
      trackCallsPending(false, "wallet_sendCalls", "declined", undefined),
      false,
    );
    assert.equal(
      trackCallsPending(false, "wallet_sendCalls", "failed", undefined),
      false,
    );
    for (const status of [200, 400, 500]) {
      assert.equal(
        trackCallsPending(true, "wallet_getCallsStatus", "answered", { status }),
        false,
      );
    }
    assert.equal(followDelayMs(false), REQUEST_FOLLOW_MS);
  });

  it("recognizes only opens-tabs storage keys", () => {
    assert.equal(isOpensTabsKey("1shot-wc-opens-tabs-topic:abc"), true);
    assert.equal(isOpensTabsKey("1shot-wc-opens-tabs-origin:https://a.xyz"), true);
    assert.equal(isOpensTabsKey("1shot-wc-answered:1"), false);
    assert.equal(isOpensTabsKey(null), false);
  });

  it("reduces a metadata url to its origin", () => {
    assert.equal(originOf("https://www.peach.ag/arc/swap"), "https://www.peach.ag");
    assert.equal(originOf("not a url"), null);
    assert.equal(originOf(undefined), null);
  });
});

describe("WalletConnect request claim storage", () => {
  it("shares answered markers between tabs", () => {
    const storage = memoryStorage();
    const now = () => 1_000_000;
    const answering = new RequestClaims(storage, now);
    const other = new RequestClaims(storage, now);
    assert.equal(other.wasAnswered(5), false);
    answering.markAnswered(5);
    assert.equal(other.wasAnswered(5), true);
    assert.equal(other.wasAnswered(6), false);
  });

  it("removes answered markers older than a day", () => {
    const storage = memoryStorage();
    let now = 1_000_000;
    const claims = new RequestClaims(storage, () => now);
    claims.markAnswered(1);
    now += ANSWERED_TTL_SECONDS - 1;
    claims.markAnswered(2);
    storage.setItem("unrelated", "keep");
    now += 2;
    const later = new RequestClaims(storage, () => now);
    assert.equal(later.wasAnswered(1), false);
    assert.equal(later.wasAnswered(2), true);
    assert.equal(storage.getItem("unrelated"), "keep");
  });

  it("remembers apps that open their own tabs by topic or origin", () => {
    const storage = memoryStorage();
    const claims = new RequestClaims(storage);
    assert.equal(claims.opensOwnTabs({ topic: "t1", origin: "https://a.xyz" }), false);

    claims.markTopicOpensTabs("t1");
    assert.equal(claims.opensOwnTabs({ topic: "t1", origin: null }), true);
    assert.equal(claims.opensOwnTabs({ topic: "t2", origin: null }), false);

    claims.markOriginOpensTabs("https://a.xyz");
    assert.equal(claims.opensOwnTabs({ topic: "t2", origin: "https://a.xyz" }), true);
    assert.equal(claims.opensOwnTabs({ topic: "t2", origin: "https://b.xyz" }), false);
  });

  it("lets only a session's own tab make it safe to close the open tab", () => {
    const storage = memoryStorage();
    const claims = new RequestClaims(storage);
    claims.markOriginOpensTabs("https://a.xyz");
    assert.equal(claims.topicOpensTabs("t1"), false);
    claims.markTopicOpensTabs("t1");
    assert.equal(claims.topicOpensTabs("t1"), true);
    assert.equal(claims.topicOpensTabs("t2"), false);
  });

  it("works without storage", () => {
    const claims = new RequestClaims(null);
    claims.markAnswered(1);
    assert.equal(claims.wasAnswered(1), false);
    assert.equal(claims.opensOwnTabs({ topic: "t", origin: null }), false);
  });
});

function memoryStorage(): ClaimStorage {
  const items = new Map<string, string>();
  return {
    get length() {
      return items.size;
    },
    key: (index) => [...items.keys()][index] ?? null,
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => {
      items.set(key, String(value));
    },
    removeItem: (key) => {
      items.delete(key);
    },
  };
}
