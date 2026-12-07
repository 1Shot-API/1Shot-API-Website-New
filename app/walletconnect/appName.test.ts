import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { appDisplayName, appHost } from "./appName";

describe("WalletConnect app names", () => {
  it("keeps the part of a page title before the tagline", () => {
    assert.equal(
      appDisplayName("Jumper | Smart App for the Universal Market", "https://jumper.xyz"),
      "Jumper",
    );
    assert.equal(appDisplayName("Uniswap - Swap tokens", undefined), "Uniswap");
    assert.equal(appDisplayName("Peach — Arc swaps", undefined), "Peach");
    assert.equal(appDisplayName("Aave: Lending", undefined), "Aave");
  });

  it("keeps short names as they are", () => {
    assert.equal(appDisplayName("Peach Protocol", "https://www.peach.ag"), "Peach Protocol");
    assert.equal(appDisplayName("  AppKit  ", undefined), "AppKit");
  });

  it("falls back to the host, then to App", () => {
    assert.equal(appDisplayName("", "https://app.uniswap.org/swap"), "app.uniswap.org");
    assert.equal(appDisplayName(" | tagline", "https://a.xyz"), "a.xyz");
    assert.equal(appDisplayName(undefined, "not a url"), "App");
  });

  it("reduces a url to its host", () => {
    assert.equal(appHost("https://www.peach.ag/arc/swap"), "www.peach.ag");
    assert.equal(appHost("not a url"), "");
    assert.equal(appHost(undefined), "");
  });
});
