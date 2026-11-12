import { EnableArcMainnet } from "../features";

export type PlaygroundNetworkType = "mainnet" | "testnet";

export interface IPlaygroundStablecoin {
  address: string;
  symbol: string;
  decimals: number;
}

export interface IPlaygroundChain {
  value: string;
  label: string;
  logo: string;
  blockExplorerUrl: string;
  networkType: PlaygroundNetworkType;
  enabled: boolean;
  primaryStablecoin: IPlaygroundStablecoin;
  /** USDT on this chain when listed in relayer known assets (swaps). */
  usdt?: IPlaygroundStablecoin;
  /** Same-chain LiFi swap output for delegation playground defaults. */
  lifiDemoOutput?: IPlaygroundStablecoin;
  /** Native gas token symbol for LI.FI same-chain swaps. */
  nativeSymbol: string;
  isCctpSource: boolean;
  isCctpDestination: boolean;
  /** Higher weight sorts above peers within the same network type. */
  weight?: number;
}

/** Legacy connection-bar / transfers shape. */
export interface IHostChainMeta {
  value: string;
  label: string;
  logo: string;
  usdc: string;
  tokenSymbol: string;
  stablecoinDecimals: number;
  blockExplorerUrl: string;
  isTestnet: boolean;
  weight: number;
}

type IChainSeed = IPlaygroundChain;

const ALL_CHAINS: readonly IChainSeed[] = [
  {
    value: "Bitcoin",
    label: "Bitcoin",
    logo: "/images/logos/networks/bitcoin-logo.svg",
    blockExplorerUrl: "https://mempool.space",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "",
      symbol: "",
      decimals: 8,
    },
    nativeSymbol: "BTC",
    isCctpSource: false,
    isCctpDestination: false,
    weight: 85,
  },
  {
    value: "BitcoinTestnet",
    label: "Bitcoin Testnet",
    logo: "/images/logos/networks/bitcoin-logo.svg",
    blockExplorerUrl: "https://mempool.space/testnet",
    networkType: "testnet",
    enabled: true,
    primaryStablecoin: {
      address: "",
      symbol: "",
      decimals: 8,
    },
    nativeSymbol: "tBTC",
    isCctpSource: false,
    isCctpDestination: false,
    weight: 75,
  },
  {
    value: "solana:mainnet",
    label: "Solana",
    logo: "/images/logos/networks/solana-logo.svg",
    blockExplorerUrl: "https://solscan.io",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "",
      symbol: "",
      decimals: 6,
    },
    nativeSymbol: "SOL",
    isCctpSource: false,
    isCctpDestination: false,
    weight: 88,
  },
  {
    value: "solana:devnet",
    label: "Solana Devnet",
    logo: "/images/logos/networks/solana-logo.svg",
    blockExplorerUrl: "https://solscan.io/?cluster=devnet",
    networkType: "testnet",
    enabled: true,
    primaryStablecoin: {
      address: "",
      symbol: "",
      decimals: 6,
    },
    nativeSymbol: "SOL",
    isCctpSource: false,
    isCctpDestination: false,
    weight: 88,
  },
  {
    value: "0x13b2",
    label: "Arc",
    logo: "/images/logos/networks/Arc_network.png",
    blockExplorerUrl: "https://explorer.arc.io",
    networkType: "mainnet",
    enabled: EnableArcMainnet,
    primaryStablecoin: {
      address: "0x3600000000000000000000000000000000000000",
      symbol: "USDC",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
    weight: 100,
  },
  {
    value: "0x4cef52",
    label: "Arc Testnet",
    logo: "/images/logos/networks/Arc_network.png",
    blockExplorerUrl: "https://testnet.arcscan.app",
    networkType: "testnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x3600000000000000000000000000000000000000",
      symbol: "USDC",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
    weight: 100,
  },
  {
    value: "0xaa36a7",
    label: "Sepolia",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    blockExplorerUrl: "https://sepolia.etherscan.io",
    networkType: "testnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
      symbol: "USDC",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
    weight: 80,
  },
  {
    value: "0x14a34",
    label: "Base Sepolia",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    blockExplorerUrl: "https://sepolia.basescan.org",
    networkType: "testnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
      symbol: "USDC",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
    weight: 90,
  },
  {
    value: "0x1",
    label: "Ethereum",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    blockExplorerUrl: "https://etherscan.io",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
      symbol: "USDT",
      decimals: 6,
    },
    lifiDemoOutput: {
      address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
      symbol: "WETH",
      decimals: 18,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
    weight: 80,
  },
  {
    value: "0xe708",
    label: "Linea",
    logo: "/images/logos/networks/linea-logo.png",
    blockExplorerUrl: "https://lineascan.build",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x176211869cA2b568f2A7D4EE941E073a821EE1ff",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0xA219439258ca9da29E9Cc4cE5596924745e12B93",
      symbol: "USDT",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
  },
  {
    value: "0xa4b1",
    label: "Arbitrum",
    logo: "/images/logos/networks/arbitrum-logo.png",
    blockExplorerUrl: "https://arbiscan.io",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
      symbol: "USDT",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
  },
  {
    value: "0xa",
    label: "Optimism",
    logo: "/images/logos/networks/optimism-logo.png",
    blockExplorerUrl: "https://optimistic.etherscan.io",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0x94b008aa00579c1307b0ef2c499ad98a8ce58e58",
      symbol: "USDT",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
  },
  {
    value: "0x38",
    label: "BSC",
    logo: "/images/logos/networks/binance-logo.png",
    blockExplorerUrl: "https://bscscan.com",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x8AC76a51cc950d9822D68b83fe1Ad97B32Cd580d",
      symbol: "USDC",
      decimals: 18,
    },
    usdt: {
      address: "0x55d398326f99059fF775485246999027B3197955",
      symbol: "USDT",
      decimals: 18,
    },
    nativeSymbol: "BNB",
    isCctpSource: false,
    isCctpDestination: false,
  },
  {
    value: "0x2105",
    label: "Base",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    blockExplorerUrl: "https://basescan.org",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0xfde4c96c8593536e31f229ea8f37b2ada2699bb2",
      symbol: "USDT",
      decimals: 6,
    },
    lifiDemoOutput: {
      address: "0x4200000000000000000000000000000000000006",
      symbol: "WETH",
      decimals: 18,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
    weight: 90,
  },
  {
    value: "0x89",
    label: "Polygon",
    logo: "/images/logos/networks/polygon-logo.png",
    blockExplorerUrl: "https://polygonscan.com",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0xc2132D05D31c914a87C6611C10748AeB04B58e8F",
      symbol: "USDT",
      decimals: 6,
    },
    nativeSymbol: "POL",
    isCctpSource: true,
    isCctpDestination: true,
  },
  {
    value: "0x92",
    label: "Sonic",
    logo: "/images/logos/networks/Sonic-logo.jpg",
    blockExplorerUrl: "https://sonicscan.org",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x29219dd400f2Bf60E5a23d13Be72B486D4038894",
      symbol: "USDC",
      decimals: 6,
    },
    nativeSymbol: "S",
    isCctpSource: true,
    isCctpDestination: true,
  },
  {
    value: "0x82",
    label: "Unichain",
    logo: "/images/logos/networks/unichain-logo.png",
    blockExplorerUrl: "https://uniscan.xyz",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x078D782b760474a361dDA0AF3839290b0EF57AD6",
      symbol: "USDC",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: true,
    isCctpDestination: true,
  },
  {
    value: "0x8f",
    label: "Monad",
    logo: "/images/logos/networks/monad-logo.png",
    blockExplorerUrl: "https://monadvision.com",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x754704Bc059F8C67012fEd69BC8A327a5aafb603",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0xe7cd86e13AC4309349F30B3435a9d337750fC82D",
      symbol: "USDT0",
      decimals: 6,
    },
    nativeSymbol: "MON",
    isCctpSource: true,
    isCctpDestination: true,
  },
  {
    value: "0xa4ec",
    label: "Celo",
    logo: "/images/logos/networks/celo-logo.png",
    blockExplorerUrl: "https://celoscan.io",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0xcebA9300f2b948710d2653dd7b07f33A8B32118C",
      symbol: "USDC",
      decimals: 6,
    },
    usdt: {
      address: "0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e",
      symbol: "USDT",
      decimals: 6,
    },
    nativeSymbol: "CELO",
    isCctpSource: false,
    isCctpDestination: false,
  },
  {
    value: "0x1237",
    label: "Robinhood",
    logo: "/images/logos/networks/robinhood-logo.png",
    blockExplorerUrl: "https://robinhoodchain.blockscout.com",
    networkType: "mainnet",
    enabled: true,
    primaryStablecoin: {
      address: "0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168",
      symbol: "USDG",
      decimals: 6,
    },
    nativeSymbol: "ETH",
    isCctpSource: false,
    isCctpDestination: false,
  },
];

export const PLAYGROUND_CHAINS: readonly IPlaygroundChain[] = (() => {
  const enabled = ALL_CHAINS.filter((chain) => chain.enabled);
  const compare = (a: IPlaygroundChain, b: IPlaygroundChain) => {
    const weightDiff = (b.weight ?? 0) - (a.weight ?? 0);
    if (weightDiff !== 0) return weightDiff;
    return a.label.localeCompare(b.label);
  };
  return [
    ...enabled.filter((c) => c.networkType === "mainnet").sort(compare),
    ...enabled.filter((c) => c.networkType === "testnet").sort(compare),
  ];
})();

function toHostChainMeta(chain: IPlaygroundChain): IHostChainMeta {
  return {
    value: chain.value,
    label: chain.label,
    logo: chain.logo,
    usdc: chain.primaryStablecoin.address,
    tokenSymbol: chain.primaryStablecoin.symbol,
    stablecoinDecimals: chain.primaryStablecoin.decimals,
    blockExplorerUrl: chain.blockExplorerUrl,
    isTestnet: chain.networkType === "testnet",
    weight: chain.weight ?? 0,
  };
}

export const HOST_CHAINS: readonly IHostChainMeta[] =
  PLAYGROUND_CHAINS.map(toHostChainMeta);

/** Default session chain (Arc mainnet when enabled, else Arc Testnet). */
export const DEFAULT_HOST_CHAIN_ID =
  (EnableArcMainnet
    ? HOST_CHAINS.find((chain) => chain.label === "Arc")?.value
    : undefined) ??
  HOST_CHAINS.find((chain) => chain.label === "Arc Testnet")?.value ??
  HOST_CHAINS.find((chain) => chain.isTestnet)?.value ??
  HOST_CHAINS[0]?.value ??
  "0x4cef52";

/** Focus demo: Arc USDC (mainnet when enabled, else testnet). */
export const FOCUS_USDC_ARC = EnableArcMainnet
  ? ({
      chainId: "0x13b2",
      assetAddress: "0x3600000000000000000000000000000000000000",
      label: "USDC (Arc)",
    } as const)
  : ({
      chainId: "0x4cef52",
      assetAddress: "0x3600000000000000000000000000000000000000",
      label: "USDC (Arc)",
    } as const);

export const CATALOG_CHAIN_OPTIONS: ReadonlyArray<{
  chainId: string;
  label: string;
}> = PLAYGROUND_CHAINS.map((chain) => ({
  chainId: chain.value,
  label: chain.label,
}));

/** Decimal EIP-155 chain ids for EVM playground chains only (excludes Bitcoin and Solana). */
export const PLAYGROUND_CHAIN_IDS: readonly number[] = PLAYGROUND_CHAINS.filter(
  (chain) => chain.value.startsWith("0x"),
).map((chain) => Number.parseInt(chain.value, 16));

export function findPlaygroundChain(
  chainId: string,
): IPlaygroundChain | undefined {
  const key = chainId.toLowerCase();
  return PLAYGROUND_CHAINS.find(
    (chain) => chain.value.toLowerCase() === key,
  );
}

const SOLANA_LOGO = "/images/logos/networks/solana-logo.svg";

/** Circle native USDC for playground Add Asset and Bridge. */
export const SOLANA_USDC_MAINNET = {
  chainId: "solana:mainnet",
  assetAddress: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  label: "Solana",
  networkType: "mainnet",
  logo: SOLANA_LOGO,
  weight: 88,
} as const;

/** Circle devnet USDC for playground Add Asset and Bridge. */
export const SOLANA_USDC_DEVNET = {
  chainId: "solana:devnet",
  assetAddress: "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU",
  label: "Solana Devnet",
  networkType: "testnet",
  logo: SOLANA_LOGO,
  weight: 88,
} as const;

const SOLANA_ADD_ASSET_CHAINS = [
  SOLANA_USDC_MAINNET,
  SOLANA_USDC_DEVNET,
] as const;

export function isSolanaAddAssetChain(chainId: string): boolean {
  return SOLANA_ADD_ASSET_CHAINS.some((chain) => chain.chainId === chainId);
}

export interface IAddAssetChainOption {
  value: string;
  label: string;
  logo: string;
  weight: number;
  networkType: PlaygroundNetworkType;
}

/** Session catalog. Solana rows already listed there are not repeated. */
export function addAssetChainOptions(): readonly IAddAssetChainOption[] {
  const sessionIds = new Set(HOST_CHAINS.map((chain) => chain.value));
  return [
    ...HOST_CHAINS.map((chain) => ({
      value: chain.value,
      label: chain.label,
      logo: chain.logo,
      weight: chain.weight,
      networkType: (chain.isTestnet
        ? "testnet"
        : "mainnet") as PlaygroundNetworkType,
    })),
    ...SOLANA_ADD_ASSET_CHAINS.filter(
      (chain) => !sessionIds.has(chain.chainId),
    ).map((chain) => ({
      value: chain.chainId,
      label: chain.label,
      logo: chain.logo,
      weight: chain.weight,
      networkType: chain.networkType,
    })),
  ];
}

export function usdcAddressForChain(chainId: string): string {
  const solana = SOLANA_ADD_ASSET_CHAINS.find(
    (chain) => chain.chainId === chainId,
  );
  if (solana) return solana.assetAddress;
  const chain = findPlaygroundChain(chainId);
  if (!chain || chain.primaryStablecoin.symbol !== "USDC") return "";
  return chain.primaryStablecoin.address;
}

export function hostChainMeta(chainId: string): IHostChainMeta | null {
  const chain = findPlaygroundChain(chainId);
  return chain ? toHostChainMeta(chain) : null;
}

/** Base mainnet LiFi Diamond (common production address). */
export const DEMO_LIFI_DIAMOND_BASE =
  "0x1231DEB6f5749EF6cE6943a275A1D3E7486F4EaE" as const;

/** Base WETH — same-chain LiFi swap output fixture. */
export const DEMO_WETH_BASE =
  "0x4200000000000000000000000000000000000006" as const;

/** Demo quote signer for LiFi playground grants. */
export const DEMO_LIFI_QUOTE_SIGNER =
  "0x2222222222222222222222222222222222222222" as const;

export function cctpSourceChains(): readonly IPlaygroundChain[] {
  return PLAYGROUND_CHAINS.filter((chain) => chain.isCctpSource);
}

export function cctpDestinationsForSource(
  sourceHex: string,
): readonly IPlaygroundChain[] {
  const source = findPlaygroundChain(sourceHex);
  if (!source || !source.isCctpSource) {
    return [];
  }
  return PLAYGROUND_CHAINS.filter(
    (chain) =>
      chain.isCctpDestination &&
      chain.networkType === source.networkType &&
      chain.value.toLowerCase() !== sourceHex.toLowerCase(),
  );
}

export function swapMainnetChains(): readonly IPlaygroundChain[] {
  return PLAYGROUND_CHAINS.filter(
    (chain) => chain.networkType === "mainnet" && chain.value.startsWith("0x"),
  );
}

export function chainIdToNumber(hexChainId: string): number {
  return Number.parseInt(hexChainId, 16);
}
