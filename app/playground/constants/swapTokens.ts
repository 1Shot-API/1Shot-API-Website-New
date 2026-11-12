import { LIFI_NATIVE_TOKEN } from "../lib/lifiQuote";

import {
  chainIdToNumber,
  findPlaygroundChain,
  swapMainnetChains,
  type IPlaygroundChain,
} from "./walletCatalog";

export { chainIdToNumber };

export interface ISwapChain {
  value: string;
  label: string;
  logo: string;
  usdc: string;
  usdcSymbol: string;
  usdcDecimals: number;
  usdt?: string;
  usdtDecimals?: number;
  nativeSymbol: string;
  blockExplorerUrl: string;
}

function toSwapChain(chain: IPlaygroundChain): ISwapChain {
  return {
    value: chain.value,
    label: chain.label,
    logo: chain.logo,
    usdc: chain.primaryStablecoin.address,
    usdcSymbol: chain.primaryStablecoin.symbol,
    usdcDecimals: chain.primaryStablecoin.decimals,
    usdt: chain.usdt?.address,
    usdtDecimals: chain.usdt?.decimals,
    nativeSymbol: chain.nativeSymbol,
    blockExplorerUrl: chain.blockExplorerUrl,
  };
}

/** Mainnet networks available in the Swaps tab settings. */
export const SWAP_MAINNET_CHAINS: readonly ISwapChain[] =
  swapMainnetChains().map(toSwapChain);

export const DEFAULT_SWAP_CHAIN_ID =
  SWAP_MAINNET_CHAINS.find((chain) => chain.label === "Base")?.value ??
  SWAP_MAINNET_CHAINS[0]?.value ??
  "0x2105";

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

export function findSwapChain(hexChainId: string): ISwapChain | undefined {
  return SWAP_MAINNET_CHAINS.find(
    (entry) => entry.value.toLowerCase() === hexChainId.toLowerCase(),
  );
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

function nativeTokenForChain(chain: ISwapChain): ISwapToken {
  return {
    symbol: chain.nativeSymbol,
    address: LIFI_NATIVE_TOKEN,
    decimals: 18,
    logoURI: chain.logo || ETH_LOGO_URI,
  };
}

export function getSwapTokensForChain(hexChainId: string): ISwapToken[] {
  const chain = findSwapChain(hexChainId);
  if (!chain) {
    return [];
  }

  const tokens: ISwapToken[] = [
    {
      symbol: chain.usdcSymbol,
      address: chain.usdc,
      decimals: chain.usdcDecimals,
      logoURI: chain.usdcSymbol === "USDC" ? USDC_LOGO_URI : chain.logo,
    },
  ];

  if (chain.usdt && chain.usdtDecimals !== undefined) {
    tokens.push({
      symbol: "USDT",
      address: chain.usdt,
      decimals: chain.usdtDecimals,
      logoURI: USDT_LOGO_URI,
    });
  }

  tokens.push(nativeTokenForChain(chain));
  return tokens;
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
  const chain = findSwapChain(hexChainId);
  if (!chain) return undefined;
  return getSwapTokensForChain(hexChainId).find(
    (token) => token.symbol === chain.usdcSymbol,
  );
}

export function defaultToToken(hexChainId: string): ISwapToken | undefined {
  const chain = findSwapChain(hexChainId);
  if (!chain) return undefined;
  return getSwapTokensForChain(hexChainId).find(
    (token) => token.symbol === chain.nativeSymbol,
  );
}

export function isNativeToken(address: string): boolean {
  return address.toLowerCase() === LIFI_NATIVE_TOKEN.toLowerCase();
}

export function swapChainLabel(hexChainId: string): string | undefined {
  return (
    findSwapChain(hexChainId)?.label ??
    findPlaygroundChain(hexChainId)?.label
  );
}

export function tokenDisplayLogo(
  token: ISwapToken | undefined,
  quoteLogoUri?: string,
): string | undefined {
  return quoteLogoUri ?? token?.logoURI;
}
