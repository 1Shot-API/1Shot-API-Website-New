/**
 * EIP-155 chains and methods this host advertises to WalletConnect.
 * Keep in sync with `SUPPORTED_EIP155_CHAIN_IDS` and `EIP155_METHODS` in
 * embedded-wallet `mobile/namespaces.ts`.
 */
export const SUPPORTED_EIP155_CHAIN_IDS: readonly number[] = [
  0x13b2, // Arc
  0x4cef52, // Arc Testnet
  0xaa36a7, // Sepolia
  0x14a34, // Base Sepolia
  0x1, // Ethereum
  0xe708, // Linea
  0xa4b1, // Arbitrum
  0xa, // Optimism
  0x38, // BSC
  0x2105, // Base
  0x89, // Polygon
  0x92, // Sonic
  0x82, // Unichain
  0x8f, // Monad
  0xa4ec, // Celo
  0x1237, // Robinhood
];

export const EIP155_METHODS = [
  "eth_accounts",
  "eth_requestAccounts",
  "eth_chainId",
  "eth_sendTransaction",
  "eth_signTransaction",
  "eth_sign",
  "personal_sign",
  "eth_signTypedData",
  "eth_signTypedData_v3",
  "eth_signTypedData_v4",
  "wallet_switchEthereumChain",
  "wallet_getCapabilities",
  "wallet_sendCalls",
  "wallet_getCallsStatus",
  "wallet_showCallsStatus",
] as const;

export const EIP155_EVENTS = ["accountsChanged", "chainChanged"] as const;

export function supportedEip155Namespace(address: string): {
  chains: string[];
  methods: string[];
  events: string[];
  accounts: string[];
} {
  const chains = SUPPORTED_EIP155_CHAIN_IDS.map((id) => `eip155:${id}`);
  return {
    chains,
    methods: [...EIP155_METHODS],
    events: [...EIP155_EVENTS],
    accounts: chains.map((chain) => `${chain}:${address}`),
  };
}

export { supportedSolanaNamespace } from "./solana";
export { supportedBitcoinNamespace } from "./bitcoin";
