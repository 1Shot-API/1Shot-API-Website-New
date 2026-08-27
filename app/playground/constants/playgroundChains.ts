/** Numeric chain IDs allowed in the wallet playground (matches HOST_CHAINS). */
export const PLAYGROUND_CHAIN_IDS = [
  Number.parseInt("0x4cef52", 16), // Arc Testnet
  Number.parseInt("0xaa36a7", 16), // Sepolia
  Number.parseInt("0x14a34", 16), // Base Sepolia
  Number.parseInt("0x2105", 16), // Base
  Number.parseInt("0x1", 16), // Ethereum
  Number.parseInt("0x1237", 16), // Robinhood
] as const;
