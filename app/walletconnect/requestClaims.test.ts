import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  ANSWERED_TTL_SECONDS,
  DEFERRED_CLAIM_MS,
  HUB_CLAIM_GRACE_MS,
  RequestClaims,
  claimDelayMs,
  isExpired,
  isOpensTabsKey,
  isQuietMethod,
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
    assert.equal(shouldHandle("hub", null, 1), true);
    assert.equal(shouldHandle("hub", null, 2), true);
  });

  it("limits a request tab to the request it was opened for", () => {
    assert.equal(shouldHandle("request", 42, 42), true);
    assert.equal(shouldHandle("request", 42, 43), false);
    assert.equal(shouldHandle("request", null, 42), false);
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
    assert.ok(DEFERRED_CLAIM_MS > HUB_CLAIM_GRACE_MS);
  });

  it("treats read-only lookups as quiet", () => {
    assert.equal(isQuietMethod("eth_chainId"), true);
    assert.equal(isQuietMethod("wallet_getCallsStatus"), true);
    assert.equal(isQuietMethod("eth_sendTransaction"), false);
    assert.equal(isQuietMethod("personal_sign"), false);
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
