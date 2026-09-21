import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  defaultLiFiSwapPeriodicValues,
  delegationTokensForChain,
  demoLiFiOutputTokenAddress,
  isLiFiSwapPeriodicFormValid,
} from "./delegationDemo.ts";
import { findPlaygroundChain } from "./walletCatalog.ts";

const DEMO_ACCOUNT = "0x1111111111111111111111111111111111111111";

describe("demoLiFiOutputTokenAddress", () => {
  it("prefers lifiDemoOutput on Base", () => {
    const chain = findPlaygroundChain("0x2105");
    assert.equal(
      demoLiFiOutputTokenAddress(chain)?.toLowerCase(),
      "0x4200000000000000000000000000000000000006",
    );
  });

  it("falls back to primary stablecoin on Arc", () => {
    const chain = findPlaygroundChain("0x13b2");
    assert.equal(
      demoLiFiOutputTokenAddress(chain)?.toLowerCase(),
      "0x3600000000000000000000000000000000000000",
    );
  });
});

describe("defaultLiFiSwapPeriodicValues", () => {
  it("fills outputAssetId and quoteSigner on Arc", () => {
    const values = defaultLiFiSwapPeriodicValues("0x13b2", DEMO_ACCOUNT);
    assert.equal((values.outputAssetId.length - 2) / 2, 32);
    assert.match(values.quoteSigner, /^0x[a-fA-F0-9]{40}$/);
    assert.equal(values.lifiDiamond.length, 42);
    assert.equal(values.destinationChainId, "5042");
  });
});

describe("isLiFiSwapPeriodicFormValid", () => {
  it("accepts Arc defaults with connected account", () => {
    const chainId = "0x13b2";
    const tokens = delegationTokensForChain(chainId);
    const values = defaultLiFiSwapPeriodicValues(chainId, DEMO_ACCOUNT);
    assert.equal(
      isLiFiSwapPeriodicFormValid({
        tokens,
        lifiDiamond: values.lifiDiamond,
        inputToken: values.inputToken,
        outputAssetId: values.outputAssetId,
        outputRecipient: values.outputRecipient,
        destinationChainId: values.destinationChainId,
        quoteSigner: values.quoteSigner,
        periodAmount: values.periodAmount,
        periodDuration: values.periodDuration,
        startDateSeconds: values.startDateSeconds,
        slippageBps: values.slippageBps,
      }),
      true,
    );
  });

  it("accepts Base defaults using WETH demo output", () => {
    const chainId = "0x2105";
    const tokens = delegationTokensForChain(chainId);
    const values = defaultLiFiSwapPeriodicValues(chainId, DEMO_ACCOUNT);
    assert.equal(
      demoLiFiOutputTokenAddress(findPlaygroundChain(chainId))?.toLowerCase(),
      "0x4200000000000000000000000000000000000006",
    );
    assert.equal(
      isLiFiSwapPeriodicFormValid({
        tokens,
        lifiDiamond: values.lifiDiamond,
        inputToken: values.inputToken,
        outputAssetId: values.outputAssetId,
        outputRecipient: values.outputRecipient,
        destinationChainId: values.destinationChainId,
        quoteSigner: values.quoteSigner,
        periodAmount: values.periodAmount,
        periodDuration: values.periodDuration,
        startDateSeconds: values.startDateSeconds,
        slippageBps: values.slippageBps,
      }),
      true,
    );
  });
});
