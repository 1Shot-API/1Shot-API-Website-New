import { base58, base64 } from "@scure/base";
import type { SignatureBytes } from "@solana/keys";
import {
  address,
  getTransactionDecoder,
  getTransactionEncoder,
  type Address,
} from "@solana/kit";

/** WalletConnect CAIP-2 ids. The wallet uses `solana:mainnet` and `solana:devnet`. */
export const SOLANA_MAINNET_CHAIN = "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp";
export const SOLANA_DEVNET_CHAIN = "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1";

export const SOLANA_METHODS = [
  "solana_signMessage",
  "solana_signTransaction",
  "solana_signAllTransactions",
  "solana_signAndSendTransaction",
] as const;

const WALLET_CHAIN_BY_CAIP = {
  [SOLANA_MAINNET_CHAIN]: "solana:mainnet",
  [SOLANA_DEVNET_CHAIN]: "solana:devnet",
} as const;

export type WalletSolanaChain =
  (typeof WALLET_CHAIN_BY_CAIP)[keyof typeof WALLET_CHAIN_BY_CAIP];

export function walletSolanaChain(chainId: string): WalletSolanaChain | null {
  if (chainId in WALLET_CHAIN_BY_CAIP) {
    return WALLET_CHAIN_BY_CAIP[chainId as keyof typeof WALLET_CHAIN_BY_CAIP];
  }
  return null;
}

export function supportedSolanaNamespace(account: string): {
  chains: string[];
  methods: string[];
  events: string[];
  accounts: string[];
} {
  const chains = [SOLANA_MAINNET_CHAIN, SOLANA_DEVNET_CHAIN];
  return {
    chains,
    methods: [...SOLANA_METHODS],
    events: [],
    accounts: chains.map((chain) => `${chain}:${account}`),
  };
}

/** WalletConnect `solana_signMessage.message` is base58. The wallet wants base64. */
export function walletMessageFromBase58(message: string): string {
  return base64.encode(base58.decode(message));
}

/**
 * WalletConnect `transaction` is a base64 serialized transaction.
 * The wallet signs the compiled message bytes, not the signature-prefixed wire form.
 */
export function walletTransactionMessage(transaction: string): string {
  const decoded = getTransactionDecoder().decode(base64.decode(transaction));
  return base64.encode(new Uint8Array(decoded.messageBytes));
}

/** Put the wallet's base58 signature back onto the serialized transaction. */
export function signedTransactionBase64(args: {
  transaction: string;
  signer: string;
  signature: string;
}): string {
  const decoded = getTransactionDecoder().decode(base64.decode(args.transaction));
  const key = address(args.signer) as Address;
  const encoded = getTransactionEncoder().encode({
    messageBytes: decoded.messageBytes,
    signatures: {
      ...decoded.signatures,
      [key]: base58.decode(args.signature) as SignatureBytes,
    },
  });
  return base64.encode(new Uint8Array(encoded));
}

export function solanaRequestBody(params: unknown): Record<string, unknown> {
  const value = Array.isArray(params) ? params[0] : params;
  if (!value || typeof value !== "object") {
    throw new Error("Invalid Solana request params");
  }
  return value as Record<string, unknown>;
}

export function requiredString(
  body: Record<string, unknown>,
  key: string,
): string {
  const value = body[key];
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`Solana request is missing ${key}`);
  }
  return value;
}

export function requiredStringArray(
  body: Record<string, unknown>,
  key: string,
): string[] {
  const value = body[key];
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`Solana request is missing ${key}`);
  }
  if (!value.every((item) => typeof item === "string" && item.length > 0)) {
    throw new Error(`Solana request ${key} must be strings`);
  }
  return value;
}
