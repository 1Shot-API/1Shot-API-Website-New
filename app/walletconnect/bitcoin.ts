import {
  BITCOIN_CAIP2,
  BITCOIN_MAINNET_CHAIN_ID,
  BITCOIN_TESTNET_CHAIN_ID,
} from "@1shotapi/ows-types";

/** WalletConnect BIP-122 chain ids. The wallet uses `Bitcoin` and `BitcoinTestnet`. */
export const BITCOIN_MAINNET_CHAIN = BITCOIN_CAIP2.MAINNET;
export const BITCOIN_TESTNET_CHAIN = BITCOIN_CAIP2.TESTNET;

export const BITCOIN_METHODS = [
  "getAccountAddresses",
  "signPsbt",
  "signMessage",
  "sendTransfer",
] as const;

const WALLET_CHAIN_BY_CAIP = {
  [BITCOIN_MAINNET_CHAIN]: BITCOIN_MAINNET_CHAIN_ID,
  [BITCOIN_TESTNET_CHAIN]: BITCOIN_TESTNET_CHAIN_ID,
} as const;

export type WalletBitcoinChain =
  (typeof WALLET_CHAIN_BY_CAIP)[keyof typeof WALLET_CHAIN_BY_CAIP];

export function walletBitcoinChain(chainId: string): WalletBitcoinChain | null {
  if (chainId in WALLET_CHAIN_BY_CAIP) {
    return WALLET_CHAIN_BY_CAIP[chainId as keyof typeof WALLET_CHAIN_BY_CAIP];
  }
  return null;
}

export function supportedBitcoinNamespace(addresses: {
  mainnet?: string;
  testnet?: string;
}): {
  chains: string[];
  methods: string[];
  events: string[];
  accounts: string[];
} {
  const chains: string[] = [];
  const accounts: string[] = [];
  if (addresses.mainnet) {
    chains.push(BITCOIN_MAINNET_CHAIN);
    accounts.push(`${BITCOIN_MAINNET_CHAIN}:${addresses.mainnet}`);
  }
  if (addresses.testnet) {
    chains.push(BITCOIN_TESTNET_CHAIN);
    accounts.push(`${BITCOIN_TESTNET_CHAIN}:${addresses.testnet}`);
  }
  return {
    chains,
    methods: [...BITCOIN_METHODS],
    events: [],
    accounts,
  };
}

export function proposalNamespaceRequest(
  params: {
    requiredNamespaces?: object;
    optionalNamespaces?: object;
  },
  namespace: string,
): "required" | "optional" | "none" {
  if (params.requiredNamespaces && namespace in params.requiredNamespaces) {
    return "required";
  }
  if (params.optionalNamespaces && namespace in params.optionalNamespaces) {
    return "optional";
  }
  return "none";
}
