export type ChainInfo = {
  name: string;
  logo: string;
  explorer: string;
  isTestnet?: boolean;
};

export const CHAIN_INFO: Record<number, ChainInfo> = {
  1: {
    name: "Ethereum",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    explorer: "https://etherscan.io/address/",
  },
  11155111: {
    name: "Sepolia",
    logo: "/images/logos/networks/ethereum-eth-logo.png",
    explorer: "https://sepolia.etherscan.io/address/",
    isTestnet: true,
  },
  137: {
    name: "Polygon",
    logo: "/images/logos/networks/polygon-logo.png",
    explorer: "https://polygonscan.com/address/",
  },
  80002: {
    name: "Amoy",
    logo: "/images/logos/networks/polygon-logo.png",
    explorer: "https://amoy.polygonscan.com/address/",
    isTestnet: true,
  },
  43114: {
    name: "Avalanche",
    logo: "/images/logos/networks/avalanche-avax-logo.png",
    explorer: "https://snowtrace.io/address/",
  },
  43113: {
    name: "Fuji",
    logo: "/images/logos/networks/avalanche-avax-logo.png",
    explorer: "https://testnet.snowtrace.io/address/",
    isTestnet: true,
  },
  56: {
    name: "Binance",
    logo: "/images/logos/networks/binance-logo.png",
    explorer: "https://bscscan.com/address/",
  },
  97: {
    name: "BSC Testnet",
    logo: "/images/logos/networks/binance-testnet-logo.png",
    explorer: "https://testnet.bscscan.com/address/",
    isTestnet: true,
  },
  42161: {
    name: "Arbitrum",
    logo: "/images/logos/networks/arbitrum-logo.png",
    explorer: "https://arbiscan.io/address/",
  },
  10: {
    name: "Optimism",
    logo: "/images/logos/networks/optimism-logo.png",
    explorer: "https://optimistic.etherscan.io/address/",
  },
  8453: {
    name: "Base",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    explorer: "https://basescan.org/address/",
  },
  84532: {
    name: "Base Sepolia",
    logo: "/images/logos/networks/coinbase-base-logo.png",
    explorer: "https://sepolia.basescan.org/address/",
    isTestnet: true,
  },
  59144: {
    name: "Linea",
    logo: "/images/logos/networks/linea-logo.png",
    explorer: "https://lineascan.build/address/",
  },
  324: {
    name: "zkSync Era",
    logo: "/images/logos/networks/zkSync-logo.png",
    explorer: "https://explorer.zksync.io/address/",
  },
  130: {
    name: "Unichain",
    logo: "/images/logos/networks/unichain-logo.png",
    explorer: "https://uniscan.xyz/address/",
  },
  480: {
    name: "Worldchain",
    logo: "/images/logos/networks/worldcoin-logo.png",
    explorer: "https://worldscan.org/address/",
  },
  81457: {
    name: "Blast",
    logo: "/images/logos/networks/blast-logo.png",
    explorer: "https://blastscan.io/address/",
  },
  196: {
    name: "XLayer",
    logo: "/images/logos/networks/xlayer-logo.jpeg",
    explorer: "https://www.oklink.com/x-layer/address/",
  },
  195: {
    name: "XLayer Testnet",
    logo: "/images/logos/networks/xlayer-logo.jpeg",
    explorer: "https://www.oklink.com/x-layer-testnet/address/",
    isTestnet: true,
  },
  10143: {
    name: "Monad Testnet",
    logo: "/images/logos/networks/monad-logo.png",
    explorer: "https://testnet.monadexplorer.com/address/",
    isTestnet: true,
  },
  747: {
    name: "Flow",
    logo: "/images/logos/networks/flow-logo.png",
    explorer: "https://www.flowscan.io/evm/address/",
  },
  88888: {
    name: "Chiliz",
    logo: "/images/logos/networks/chiliz-logo.png",
    explorer: "https://scan.chiliz.com/address/",
  },
  42220: {
    name: "Celo",
    logo: "/images/logos/networks/celo-logo.png",
    explorer: "https://celoscan.io/address/",
  },
  100: {
    name: "Gnosis",
    logo: "/images/logos/networks/gnosis-gno-gno-logo.png",
    explorer: "https://gnosisscan.io/address/",
  },
  1284: {
    name: "Moonbeam",
    logo: "/images/logos/networks/moonbeam-glmr-logo.png",
    explorer: "https://moonscan.io/address/",
  },
  11297108109: {
    name: "Palm",
    logo: "/images/logos/networks/palm-logo.png",
    explorer: "https://www.ondora.xyz/network/palm/address/",
  },
  324705682: {
    name: "SKALE Base Testnet",
    logo: "/images/logos/networks/skale-base-testnet-logo.png",
    explorer: "https://base-sepolia-testnet-explorer.skalenodes.com/address/",
    isTestnet: true,
  },
  935: {
    name: "SKALE FAIR Testnet",
    logo: "/images/logos/networks/skale-fair-testnet-logo.png",
    explorer: "https://testnet-explorer.fair.cloud/address/",
    isTestnet: true,
  },
  592: {
    name: "Astar",
    logo: "/images/logos/networks/astar.png",
    explorer: "https://astar.subscan.io/address/",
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
