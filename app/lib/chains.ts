export type ChainInfo = {
  name: string;
  logo: string;
  explorer: string;
  isTestnet?: boolean;
};

// Source of truth for chain IDs supported by 1Shot API. Mirrors the upstream
// EChain enum on the business API.
export enum EChain {
  EthereumMainnet = 1,
  Sepolia = 11155111,
  Polygon = 137,
  DevTest = 31337,
  Avalanche = 43114,
  Fuji = 43113,
  Amoy = 80002,
  Solana = -1,
  SolanaTestnet = -2,
  Gnosis = 100,
  Binance = 56,
  Moonbeam = 1284,
  Arbitrum = 42161,
  Optimism = 10,
  Linea = 59144,
  Astar = 592,
  Shibuya = 81,
  BinanceTestnet = 97,
  Sui = 101,
  ZkSyncEra = 324,
  Base = 8453,
  BaseSepolia = 84532,
  Chiliz = 88888,
  Palm = 11297108109,
  Celo = 42220,
  Unichain = 130,
  Worldchain = 480,
  Blast = 81457,
  XLayer = 196,
  XLayerTestnet = 195,
  MonadTestnet = 10143,
  Flow = 747,
  SKALEBaseTestnet = 324705682,
  SKALEFAIRTestnet = 935,
  Sonic = 146,
  Conflux = 1030,
  Scroll = 534352,
  Monad = 143,
  ApeChain = 33139,
}

const LOGOS_DIR = "/images/logos/networks";

export const CHAIN_INFO: Record<number, ChainInfo> = {
  [EChain.EthereumMainnet]: {
    name: "Ethereum",
    logo: `${LOGOS_DIR}/ethereum-eth-logo.png`,
    explorer: "https://etherscan.io/address/",
  },
  [EChain.Sepolia]: {
    name: "Sepolia",
    logo: `${LOGOS_DIR}/ethereum-eth-logo.png`,
    explorer: "https://sepolia.etherscan.io/address/",
    isTestnet: true,
  },
  [EChain.Polygon]: {
    name: "Polygon",
    logo: `${LOGOS_DIR}/polygon-logo.png`,
    explorer: "https://polygonscan.com/address/",
  },
  [EChain.Amoy]: {
    name: "Amoy",
    logo: `${LOGOS_DIR}/polygon-logo.png`,
    explorer: "https://amoy.polygonscan.com/address/",
    isTestnet: true,
  },
  [EChain.Avalanche]: {
    name: "Avalanche",
    logo: `${LOGOS_DIR}/avalanche-avax-logo.png`,
    explorer: "https://snowtrace.io/address/",
  },
  [EChain.Fuji]: {
    name: "Fuji",
    logo: `${LOGOS_DIR}/avalanche-avax-logo.png`,
    explorer: "https://testnet.snowtrace.io/address/",
    isTestnet: true,
  },
  [EChain.Gnosis]: {
    name: "Gnosis",
    logo: `${LOGOS_DIR}/gnosis-gno-gno-logo.png`,
    explorer: "https://gnosisscan.io/address/",
  },
  [EChain.Binance]: {
    name: "BNB Smart Chain",
    logo: `${LOGOS_DIR}/binance-logo.png`,
    explorer: "https://bscscan.com/address/",
  },
  [EChain.BinanceTestnet]: {
    name: "BSC Testnet",
    logo: `${LOGOS_DIR}/binance-testnet-logo.png`,
    explorer: "https://testnet.bscscan.com/address/",
    isTestnet: true,
  },
  [EChain.Moonbeam]: {
    name: "Moonbeam",
    logo: `${LOGOS_DIR}/moonbeam-glmr-logo.png`,
    explorer: "https://moonscan.io/address/",
  },
  [EChain.Arbitrum]: {
    name: "Arbitrum",
    logo: `${LOGOS_DIR}/arbitrum-logo.png`,
    explorer: "https://arbiscan.io/address/",
  },
  [EChain.Optimism]: {
    name: "Optimism",
    logo: `${LOGOS_DIR}/optimism-logo.png`,
    explorer: "https://optimistic.etherscan.io/address/",
  },
  [EChain.Linea]: {
    name: "Linea",
    logo: `${LOGOS_DIR}/linea-logo.png`,
    explorer: "https://lineascan.build/address/",
  },
  [EChain.Astar]: {
    name: "Astar",
    logo: `${LOGOS_DIR}/astar.png`,
    explorer: "https://astar.subscan.io/address/",
  },
  [EChain.Shibuya]: {
    name: "Shibuya",
    logo: `${LOGOS_DIR}/astar.png`,
    explorer: "https://shibuya.subscan.io/address/",
    isTestnet: true,
  },
  [EChain.ZkSyncEra]: {
    name: "zkSync Era",
    logo: `${LOGOS_DIR}/zkSync-logo.png`,
    explorer: "https://explorer.zksync.io/address/",
  },
  [EChain.Base]: {
    name: "Base",
    logo: `${LOGOS_DIR}/coinbase-base-logo.png`,
    explorer: "https://basescan.org/address/",
  },
  [EChain.BaseSepolia]: {
    name: "Base Sepolia",
    logo: `${LOGOS_DIR}/coinbase-base-logo.png`,
    explorer: "https://sepolia.basescan.org/address/",
    isTestnet: true,
  },
  [EChain.Chiliz]: {
    name: "Chiliz",
    logo: `${LOGOS_DIR}/chiliz-logo.png`,
    explorer: "https://scan.chiliz.com/address/",
  },
  [EChain.Palm]: {
    name: "Palm",
    logo: `${LOGOS_DIR}/palm-logo.png`,
    explorer: "https://www.ondora.xyz/network/palm/address/",
  },
  [EChain.Celo]: {
    name: "Celo",
    logo: `${LOGOS_DIR}/celo-logo.png`,
    explorer: "https://celoscan.io/address/",
  },
  [EChain.Unichain]: {
    name: "Unichain",
    logo: `${LOGOS_DIR}/unichain-logo.png`,
    explorer: "https://uniscan.xyz/address/",
  },
  [EChain.Worldchain]: {
    name: "Worldchain",
    logo: `${LOGOS_DIR}/worldcoin-logo.png`,
    explorer: "https://worldscan.org/address/",
  },
  [EChain.Blast]: {
    name: "Blast",
    logo: `${LOGOS_DIR}/blast-logo.png`,
    explorer: "https://blastscan.io/address/",
  },
  [EChain.XLayer]: {
    name: "XLayer",
    logo: `${LOGOS_DIR}/xlayer-logo.jpeg`,
    explorer: "https://www.oklink.com/x-layer/address/",
  },
  [EChain.XLayerTestnet]: {
    name: "XLayer Testnet",
    logo: `${LOGOS_DIR}/xlayer-logo.jpeg`,
    explorer: "https://www.oklink.com/x-layer-testnet/address/",
    isTestnet: true,
  },
  [EChain.Monad]: {
    name: "Monad",
    logo: `${LOGOS_DIR}/monad-logo.png`,
    explorer: "https://monadexplorer.com/address/",
  },
  [EChain.MonadTestnet]: {
    name: "Monad Testnet",
    logo: `${LOGOS_DIR}/monad-logo.png`,
    explorer: "https://testnet.monadexplorer.com/address/",
    isTestnet: true,
  },
  [EChain.Flow]: {
    name: "Flow",
    logo: `${LOGOS_DIR}/flow-logo.png`,
    explorer: "https://www.flowscan.io/evm/address/",
  },
  [EChain.SKALEBaseTestnet]: {
    name: "SKALE Base Testnet",
    logo: `${LOGOS_DIR}/skale-base-testnet-logo.png`,
    explorer: "https://base-sepolia-testnet-explorer.skalenodes.com/address/",
    isTestnet: true,
  },
  [EChain.SKALEFAIRTestnet]: {
    name: "SKALE FAIR Testnet",
    logo: `${LOGOS_DIR}/skale-fair-testnet-logo.png`,
    explorer: "https://testnet-explorer.fair.cloud/address/",
    isTestnet: true,
  },
  [EChain.Sonic]: {
    name: "Sonic",
    logo: `${LOGOS_DIR}/Sonic-logo.jpg`,
    explorer: "https://sonicscan.org/address/",
  },
  [EChain.Conflux]: {
    name: "Conflux",
    logo: `${LOGOS_DIR}/Conflux-logo.png`,
    explorer: "https://evm.confluxscan.io/address/",
  },
  [EChain.Scroll]: {
    name: "Scroll",
    logo: `${LOGOS_DIR}/Scroll-logo.png`,
    explorer: "https://scrollscan.com/address/",
  },
  [EChain.ApeChain]: {
    name: "ApeChain",
    logo: `${LOGOS_DIR}/ape-chain-logo.jpg`,
    explorer: "https://apescan.io/address/",
  },
};

export function getChainInfo(chainId: number | undefined | null): ChainInfo {
  if (chainId != null && CHAIN_INFO[chainId]) return CHAIN_INFO[chainId];
  return {
    name: chainId ? `Chain ${chainId}` : "Unknown",
    logo: "",
    explorer: "",
  };
}

export function maskAddress(address: string | undefined | null): string {
  if (!address || address.length < 12) return address || "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
