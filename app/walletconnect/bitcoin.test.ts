import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  proposalNamespaceRequest,
  supportedBitcoinNamespace,
  walletBitcoinChain,
} from "./bitcoin";

const MAINNET = "bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4";
const TESTNET = "tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx";

describe("WalletConnect Bitcoin", () => {
  it("maps WalletConnect chain ids onto the wallet networks", () => {
    assert.equal(
      walletBitcoinChain("bip122:000000000019d6689c085ae165831e93"),
      "Bitcoin",
    );
    assert.equal(
      walletBitcoinChain("bip122:000000000933ea01ad0ee984209779ba"),
      "BitcoinTestnet",
    );
    assert.equal(walletBitcoinChain("bip122:signet"), null);
  });

  it("advertises mainnet and testnet accounts including sendTransfer", () => {
    const namespace = supportedBitcoinNamespace({
      mainnet: MAINNET,
      testnet: TESTNET,
    });
    assert.deepEqual(namespace.accounts, [
      `bip122:000000000019d6689c085ae165831e93:${MAINNET}`,
      `bip122:000000000933ea01ad0ee984209779ba:${TESTNET}`,
    ]);
    assert.deepEqual(namespace.methods, [
      "getAccountAddresses",
      "signPsbt",
      "signMessage",
      "sendTransfer",
    ]);
  });

  it("advertises mainnet alone when testnet is missing", () => {
    const namespace = supportedBitcoinNamespace({ mainnet: MAINNET });
    assert.deepEqual(namespace.chains, [
      "bip122:000000000019d6689c085ae165831e93",
    ]);
    assert.deepEqual(namespace.accounts, [
      `bip122:000000000019d6689c085ae165831e93:${MAINNET}`,
    ]);
  });

  it("treats bip122 as required, optional, or absent", () => {
    assert.equal(
      proposalNamespaceRequest(
        { requiredNamespaces: { bip122: {} } },
        "bip122",
      ),
      "required",
    );
    assert.equal(
      proposalNamespaceRequest(
        { optionalNamespaces: { bip122: {} } },
        "bip122",
      ),
      "optional",
    );
    assert.equal(proposalNamespaceRequest({}, "bip122"), "none");
  });
});
