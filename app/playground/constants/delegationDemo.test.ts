import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  buildErc20PeriodicRequest,
  buildErc20StreamingRequest,
  buildErc20TransferAmountRequest,
  buildFunctionCallRequest,
  buildNativePeriodTransferRequest,
  buildNativeStreamingRequest,
  buildErc721TransferRequest,
  buildOwnershipTransferRequest,
  buildPermissionLifetimeRules,
  DEFAULT_LIFETIME_SECONDS,
  defaultErc20StreamingValues,
  defaultErc20TransferAmountValues,
  defaultLiFiSwapPeriodicValues,
  delegationTokensForChain,
  demoLiFiOutputTokenAddress,
  ERC20_STREAMING,
  ERC20_TOKEN_PERIODIC,
  ERC20_TRANSFER_AMOUNT,
  ERC721_TRANSFER,
  FUNCTION_CALL,
  isErc20StreamingFormValid,
  isFunctionCallFormValid,
  isLiFiSwapPeriodicFormValid,
  NATIVE_PERIOD_TRANSFER,
  NATIVE_STREAMING,
  OWNERSHIP_TRANSFER,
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

describe("delegationTokensForChain", () => {
  it("includes USDG on Robinhood", () => {
    const tokens = delegationTokensForChain("0x1237");
    assert.equal(tokens.length, 1);
    assert.equal(tokens[0]?.symbol, "USDG");
  });

  it("does not duplicate primary stablecoin as USDT on Arc", () => {
    const chain = findPlaygroundChain("0x13b2");
    assert.ok(chain);
    const tokens = delegationTokensForChain("0x13b2");
    const primaryLower = chain.primaryStablecoin.address.toLowerCase();
    const matchingPrimary = tokens.filter(
      (token) => token.address.toLowerCase() === primaryLower,
    );
    assert.equal(matchingPrimary.length, 1);
  });
});

describe("kit scope form validation", () => {
  it("isErc20StreamingFormValid rejects empty initialAmount", () => {
    const chainId = "0x13b2";
    const tokens = delegationTokensForChain(chainId);
    const values = defaultErc20StreamingValues(chainId);
    assert.equal(
      isErc20StreamingFormValid({
        tokens,
        tokenAddress: values.tokenAddress,
        initialAmount: "",
        maxAmount: values.maxAmount,
        amountPerSecond: values.amountPerSecond,
        startDateSeconds: values.startDateSeconds,
        lifetimeSeconds: values.lifetimeSeconds,
      }),
      false,
    );
  });

  it("isFunctionCallFormValid rejects empty maxValue and accepts zero", () => {
    const base = {
      targets: ["0x1111111111111111111111111111111111111111"],
      selectors: ["0xa9059cbb"],
      calldataMode: "none" as const,
      allowedCalldata: [
        {
          startIndex: 4,
          value:
            "0x0000000000000000000000000000000000000000000000000000000000000000",
        },
      ],
      exactCalldata: "0x",
      lifetimeSeconds: DEFAULT_LIFETIME_SECONDS,
    };
    assert.equal(
      isFunctionCallFormValid({ ...base, maxValue: "" }),
      false,
    );
    assert.equal(
      isFunctionCallFormValid({ ...base, maxValue: "0" }),
      true,
    );
  });
});

describe("kit scope permission builders", () => {
  const chainId = "0x13b2";
  const delegate = "0x2222222222222222222222222222222222222222";
  const startDateSeconds = 1_700_000_000;
  const lifetimeSeconds = DEFAULT_LIFETIME_SECONDS;

  it("buildErc20TransferAmountRequest sets permission data and timestamp lifetime rules", () => {
    const tokens = delegationTokensForChain(chainId);
    const values = defaultErc20TransferAmountValues(chainId);
    const token = tokens[0]!;
    const request = buildErc20TransferAmountRequest({
      chainId,
      delegateAddress: delegate,
      tokenAddress: token.address,
      tokenDecimals: token.decimals,
      maxAmount: values.maxAmount,
      startDateSeconds,
      lifetimeSeconds,
    });
    assert.equal(request.permission.type, ERC20_TRANSFER_AMOUNT);
    assert.ok(request.permission.data.maxAmount);
    assert.deepEqual(
      request.rules,
      buildPermissionLifetimeRules(startDateSeconds, lifetimeSeconds),
    );
  });

  it("buildErc20StreamingRequest includes startTime", () => {
    const tokens = delegationTokensForChain(chainId);
    const values = defaultErc20StreamingValues(chainId);
    const token = tokens[0]!;
    const request = buildErc20StreamingRequest({
      chainId,
      delegateAddress: delegate,
      tokenAddress: token.address,
      tokenDecimals: token.decimals,
      initialAmount: values.initialAmount,
      maxAmount: values.maxAmount,
      amountPerSecond: values.amountPerSecond,
      startDateSeconds,
      lifetimeSeconds,
    });
    assert.equal(request.permission.type, ERC20_STREAMING);
    assert.equal(request.permission.data.startTime, startDateSeconds);
    assert.deepEqual(
      request.rules,
      buildPermissionLifetimeRules(startDateSeconds, lifetimeSeconds),
    );
  });

  it("buildErc20PeriodicRequest uses timestamp lifetime rules", () => {
    const tokens = delegationTokensForChain(chainId);
    const token = tokens[0]!;
    const request = buildErc20PeriodicRequest({
      chainId,
      delegateAddress: delegate,
      tokenAddress: token.address,
      tokenDecimals: token.decimals,
      amountPerPeriod: "1",
      periodIntervalSeconds: 86_400,
      startDateSeconds,
      lifetimeSeconds,
    });
    assert.equal(request.permission.type, ERC20_TOKEN_PERIODIC);
    assert.deepEqual(
      request.rules,
      buildPermissionLifetimeRules(startDateSeconds, lifetimeSeconds),
    );
  });

  it("buildNativeStreamingRequest omits rules when lifetime is zero", () => {
    const request = buildNativeStreamingRequest({
      chainId,
      delegateAddress: delegate,
      initialAmount: "0",
      maxAmount: "1",
      amountPerSecond: "0.001",
      startDateSeconds,
      lifetimeSeconds: 0,
    });
    assert.equal(request.permission.type, NATIVE_STREAMING);
    assert.equal(request.rules, undefined);
  });

  it("buildNativePeriodTransferRequest uses startDate in data", () => {
    const request = buildNativePeriodTransferRequest({
      chainId,
      delegateAddress: delegate,
      periodAmount: "1",
      periodDuration: 86_400,
      startDateSeconds,
      lifetimeSeconds,
    });
    assert.equal(request.permission.type, NATIVE_PERIOD_TRANSFER);
    assert.equal(request.permission.data.startDate, startDateSeconds);
  });

  it("buildErc721TransferRequest and buildOwnershipTransferRequest", () => {
    const nft = buildErc721TransferRequest({
      chainId,
      delegateAddress: delegate,
      tokenAddress: "0x3333333333333333333333333333333333333333",
      tokenId: "42",
      startDateSeconds,
      lifetimeSeconds,
    });
    assert.equal(nft.permission.type, ERC721_TRANSFER);
    assert.equal(nft.permission.data.tokenId, "0x2a");

    const ownership = buildOwnershipTransferRequest({
      chainId,
      delegateAddress: delegate,
      contractAddress: "0x4444444444444444444444444444444444444444",
      newOwner: delegate,
      startDateSeconds,
      lifetimeSeconds,
    });
    assert.equal(ownership.permission.type, OWNERSHIP_TRANSFER);
    assert.ok(ownership.permission.data.contractAddress);
  });

  it("buildFunctionCallRequest calldata modes", () => {
    const common = {
      chainId,
      delegateAddress: delegate,
      targets: ["0x5555555555555555555555555555555555555555"],
      selectors: ["0xa9059cbb"],
      maxValue: "0",
      startDateSeconds,
      lifetimeSeconds,
    };
    const none = buildFunctionCallRequest({
      ...common,
      calldataMode: "none",
      allowedCalldata: [{ startIndex: 4, value: "0x" + "00".repeat(32) }],
      exactCalldata: "",
    });
    assert.equal(none.permission.type, FUNCTION_CALL);
    assert.equal(none.permission.data.allowedCalldata, undefined);
    assert.equal(none.permission.data.exactCalldata, undefined);

    const allowed = buildFunctionCallRequest({
      ...common,
      calldataMode: "allowed",
      allowedCalldata: [
        {
          startIndex: 4,
          value: "0x" + "ab".repeat(32),
        },
      ],
      exactCalldata: "",
    });
    assert.ok(Array.isArray(allowed.permission.data.allowedCalldata));

    const exact = buildFunctionCallRequest({
      ...common,
      calldataMode: "exact",
      allowedCalldata: [{ startIndex: 4, value: "0x" + "00".repeat(32) }],
      exactCalldata: "0xdeadbeef",
    });
    assert.equal(exact.permission.data.exactCalldata, "0xdeadbeef");
  });
});
