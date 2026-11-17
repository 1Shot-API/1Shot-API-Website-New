import type { TestActionSection } from "../components/WalletActions";

import {
  AAVE_USDC_VAULT_ADDRESS,
  AAVE_USDC_VAULT_ICON_URL,
  ARC_MAINNET_CHAIN_ID,
  ARC_USDC_ADDRESS,
} from "./aaveYield";
import type { SignMode } from "./signDemo";
import { FOCUS_USDC_ARC, SOLANA_USDC_MAINNET } from "./walletCatalog";

const DEMO_ADD_ASSET_ICON_URL =
  "https://raw.githubusercontent.com/1Shot-API/embedded-wallet/refs/heads/develop/src/assets/images/tokens/CircleUSDC.svg";

const SIGNING_SNIPPETS: Record<SignMode, string> = {
  message: `const [account] = await proxy.ethereum.request({
  method: "eth_requestAccounts",
});

const signature = await proxy.ethereum.request({
  method: "personal_sign",
  params: ["Hello from 1Shot Wallet", account],
});`,
  typedData: `const [account] = await proxy.ethereum.request({
  method: "eth_requestAccounts",
});

const signature = await proxy.ethereum.request({
  method: "eth_signTypedData_v4",
  params: [account, typedData], // { domain, types, primaryType, message }
});`,
  siwe: `const [account] = await proxy.ethereum.request({
  method: "eth_requestAccounts",
});

const signature = await proxy.ethereum.request({
  method: "personal_sign",
  params: [siweMessage, account],
});`,
};

const YIELD_SNIPPETS = {
  deposit: `await proxy.rpc("addAsset", {
  chainId: "${ARC_MAINNET_CHAIN_ID}",
  assetAddress: "${AAVE_USDC_VAULT_ADDRESS}",
  iconUrl: "${AAVE_USDC_VAULT_ICON_URL}",
});

await provider.request({
  method: "eth_sendTransaction",
  params: [
    {
      from: account,
      to: "${ARC_USDC_ADDRESS}",
      data: approveData, // USDC.approve(vault, amount)
      value: "0x0",
      chainId: "${ARC_MAINNET_CHAIN_ID}",
    },
  ],
});

const depositHash = await provider.request({
  method: "eth_sendTransaction",
  params: [
    {
      from: account,
      to: "${AAVE_USDC_VAULT_ADDRESS}",
      data: depositData, // vault.deposit(amount, account)
      value: "0x0",
      chainId: "${ARC_MAINNET_CHAIN_ID}",
    },
  ],
});`,
  withdraw: `const withdrawHash = await provider.request({
  method: "eth_sendTransaction",
  params: [
    {
      from: account,
      to: "${AAVE_USDC_VAULT_ADDRESS}",
      data: withdrawData, // vault.withdraw(amount, account, account)
      value: "0x0",
      chainId: "${ARC_MAINNET_CHAIN_ID}",
    },
  ],
});`,
} as const;

const SECTION_SNIPPETS: Record<
  Exclude<TestActionSection, "signing" | "yield">,
  string
> = {
  focus: `await proxy.rpc("focusWallet", {
  chainId: "${FOCUS_USDC_ARC.chainId}",
  assetAddress: "${FOCUS_USDC_ARC.assetAddress}",
});
proxy.showWallet();

await proxy.rpc("unfocusWallet");`,
  addAsset: `await proxy.rpc("addAsset", {
  chainId: "0x1",
  assetAddress: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
  iconUrl: "${DEMO_ADD_ASSET_ICON_URL}", // optional HTTPS icon
});

await proxy.rpc("addAsset", {
  chainId: "${SOLANA_USDC_MAINNET.chainId}",
  assetAddress: "${SOLANA_USDC_MAINNET.assetAddress}",
  iconUrl: "${DEMO_ADD_ASSET_ICON_URL}",
});`,
  onrampBridge: `await proxy.rpc("bridge", {
  amount: "10.50", // omit to let the user enter it
  sourceChainId: 8453, // decimal; omit → session chain
  destinationChainId: 42161, // decimal, or "${SOLANA_USDC_MAINNET.chainId}"
  speed: "fast", // "fast" | "slow"
});`,
  onramp: `await proxy.rpc("onramp", {
  chainId: 5042, // decimal EIP-155; omit to use the session chain
});`,
  transfers: `// A single transfer still uses eth_sendTransaction and returns a hash.
const sent = await proxy.ethereum.request({
  method: "wallet_sendCalls",
  params: [
    {
      version: "2.0.0",
      from: account,
      chainId, // active chain, 0x-prefixed, no leading zeros
      atomicRequired: false,
      calls: [
        { to: tokenAddress, data: transferData, value: "0x0" },
        { to: tokenAddress, data: secondTransferData, value: "0x0" },
      ],
    },
  ],
});

const status = await proxy.ethereum.request({
  method: "wallet_getCallsStatus",
  params: [sent.id],
});`,
  delegations: `const granted = await proxy.ethereum.request({
  method: "wallet_requestExecutionPermissions",
  params: [
    {
      chainId, // active EVM chain
      from: account,
      to: delegateAddress,
      permission: { type: "erc20-token-periodic", data: { /* … */ } },
    },
  ],
});

await proxy.rpc("requestCancelDelegations", {
  permissionContexts: [granted[0].context],
});`,
  swaps: `const hash = await provider.request({
  method: "eth_sendTransaction",
  params: [
    {
      from: account,
      to: quote.transactionRequest.to,
      data: quote.transactionRequest.data,
      value: quote.transactionRequest.value ?? "0x0",
      chainId,
    },
  ],
});`,
  x402: `const signature = await provider.request({
  method: "eth_signTypedData_v4",
  params: [account, { domain, types, primaryType, message }],
});`,
};

export function actionSnippetCode(
  section: TestActionSection,
  signMode: SignMode,
  yieldMode: "deposit" | "withdraw" = "deposit",
): string {
  if (section === "signing") {
    return SIGNING_SNIPPETS[signMode];
  }
  if (section === "yield") {
    return YIELD_SNIPPETS[yieldMode];
  }
  return SECTION_SNIPPETS[section];
}
