import { LIFI_NATIVE_TOKEN } from "../lib/lifiQuote";

export interface ISwapChain {
  value: string;
  label: string;
  logo: string;
  usdc: string;
  usdt: string;
  blockExplorerUrl: string;
}

/** Mainnet networks available in the Swaps tab settings. */
export const SWAP_MAINNET_CHAINS = [
  {
    value: "0x1",
    label: "Ethereum",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    usdt: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    blockExplorerUrl: "https://etherscan.io",
  },
  {
    value: "0x2105",
    label: "Base",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    usdt: "0xfde4c96c8593536e31f229ea8f37b2ada2699bb2",
    blockExplorerUrl: "https://basescan.org",
  },
] as const satisfies readonly ISwapChain[];

export const DEFAULT_SWAP_CHAIN_ID = SWAP_MAINNET_CHAINS[1].value;

export interface ISwapToken {
  symbol: string;
  address: string;
  decimals: number;
  logoURI: string;
}

const ETH_LOGO_URI =
  "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png";

const USDC_LOGO_URI =
  "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48/logo.png";

const USDT_LOGO_URI =
  "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png";

const NATIVE_ETH: ISwapToken = {
  symbol: "ETH",
  address: LIFI_NATIVE_TOKEN,
  decimals: 18,
  logoURI: ETH_LOGO_URI,
};

const USDC_DECIMALS = 6;
const USDT_DECIMALS = 6;

export function findSwapChain(hexChainId: string): ISwapChain | undefined {
  return SWAP_MAINNET_CHAINS.find((entry) => entry.value === hexChainId);
}

export function resolveSwapChainId(hexChainId: string): string {
  return findSwapChain(hexChainId)?.value ?? DEFAULT_SWAP_CHAIN_ID;
}

export function isWalletOnSwapChain(hexChainId: string): boolean {
  return findSwapChain(hexChainId) != null;
}

export function walletMatchesSelectedSwapChain(
  walletChainId: string,
  selectedChainId: string,
): boolean {
  return walletChainId.toLowerCase() === selectedChainId.toLowerCase();
}

export function getSwapTokensForChain(hexChainId: string): ISwapToken[] {
  const chain = findSwapChain(hexChainId);
  if (!chain) {
    return [];
  }

  return [
    {
      symbol: "USDC",
      address: chain.usdc,
      decimals: USDC_DECIMALS,
      logoURI: USDC_LOGO_URI,
    },
    {
      symbol: "USDT",
      address: chain.usdt,
      decimals: USDT_DECIMALS,
      logoURI: USDT_LOGO_URI,
    },
    NATIVE_ETH,
  ];
}

export function getChainLogo(hexChainId: string): string | undefined {
  return findSwapChain(hexChainId)?.logo;
}

export function findSwapToken(
  hexChainId: string,
  address: string,
): ISwapToken | undefined {
  return getSwapTokensForChain(hexChainId).find(
    (token) => token.address.toLowerCase() === address.toLowerCase(),
  );
}

export function defaultFromToken(hexChainId: string): ISwapToken | undefined {
  return getSwapTokensForChain(hexChainId).find((token) => token.symbol === "USDC");
}

export function defaultToToken(hexChainId: string): ISwapToken | undefined {
  return getSwapTokensForChain(hexChainId).find((token) => token.symbol === "ETH");
}

export function isNativeToken(address: string): boolean {
  return address.toLowerCase() === LIFI_NATIVE_TOKEN.toLowerCase();
}

export function chainIdToNumber(hexChainId: string): number {
  return Number.parseInt(hexChainId, 16);
}

export function tokenDisplayLogo(
  token: ISwapToken | undefined,
  quoteLogoUri?: string,
): string | undefined {
  return quoteLogoUri ?? token?.logoURI;
}
