import type { ChainSelectorOption } from "../components/ChainSelector";

export const RELAYER_URL_PROD = "https://relayer.1shotapi.com/relayers";
export const RELAYER_URL_DEV = "https://relayer.1shotapi.dev/relayers";
export const RELAYER_JWKS_PROD = "https://relayer.1shotapi.com/.well-known/jwks.json";
export const RELAYER_JWKS_DEV = "https://relayer.1shotapi.dev/.well-known/jwks.json";

export const TESTNET_CHAIN_IDS = new Set([
  "5042002",
  "11155111",
  "84532",
  "solana:devnet",
]);

export const RELAYER_CHAIN_OPTIONS: ChainSelectorOption[] = [
  { id: "5042", label: "Arc", logo: "/images/logos/networks/Arc_network.png" },
  { id: "1", label: "Ethereum", logo: "/images/logos/networks/ethereum-eth-logo.png" },
  { id: "59144", label: "Linea", logo: "/images/logos/networks/linea-logo.png" },
  { id: "42161", label: "Arbitrum", logo: "/images/logos/networks/arbitrum-logo.png" },
  { id: "10", label: "Optimism", logo: "/images/logos/networks/optimism-logo.png" },
  { id: "56", label: "BSC", logo: "/images/logos/networks/binance-logo.png" },
  { id: "8453", label: "Base", logo: "/images/logos/networks/coinbase-base-logo.png" },
  { id: "137", label: "Polygon", logo: "/images/logos/networks/polygon-logo.png" },
  { id: "146", label: "Sonic", logo: "/images/logos/networks/Sonic-logo.jpg" },
  { id: "143", label: "Monad", logo: "/images/logos/networks/monad-logo.png" },
  { id: "4663", label: "Robinhood", logo: "/images/logos/networks/robinhood-logo.png" },
  { id: "84532", label: "Base Sepolia", logo: "/images/logos/networks/coinbase-base-logo.png" },
  { id: "5042002", label: "Arc Testnet", logo: "/images/logos/networks/Arc_network.png" },
  { id: "11155111", label: "Sepolia", logo: "/images/logos/networks/ethereum-eth-logo.png" },
];

export function relayerUrlForChain(chainId: string): string {
  return TESTNET_CHAIN_IDS.has(chainId) ? RELAYER_URL_DEV : RELAYER_URL_PROD;
}

export function isTestnetChain(chainId: string): boolean {
  return TESTNET_CHAIN_IDS.has(chainId);
}

export function relayerJwksForChain(chainId: string): string {
  return TESTNET_CHAIN_IDS.has(chainId) ? RELAYER_JWKS_DEV : RELAYER_JWKS_PROD;
}

/** Example app-level secret for docs and sample scripts (10–1024 chars). Replace in production. */
export const RELAYER_DELEGATION_SECRET_EXAMPLE =
  "ChooseYourOwnSecretValueAndReuseItButDon'tRevealIt";
