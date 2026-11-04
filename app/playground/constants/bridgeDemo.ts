import {
  PLAYGROUND_CHAINS,
  SOLANA_USDC_DEVNET,
  SOLANA_USDC_MAINNET,
  cctpDestinationsForSource as catalogCctpDestinationsForSource,
  cctpSourceChains,
  findPlaygroundChain,
  type IPlaygroundChain,
} from "./walletCatalog";

export const BRIDGE_SESSION_SOURCE = "__session__";
export const BRIDGE_USER_PICKS_DEST = "__user_picks__";
export const BRIDGE_SPEED_UNSET = "__unset__";

export type BridgeSpeedOption = "fast" | "slow";

export type BridgeNetworkType = "mainnet" | "testnet";

export interface IBridgeChainOption {
  value: string;
  label: string;
  logo?: string;
  networkType: BridgeNetworkType;
  weight?: number;
  isSource: boolean;
  isDestination: boolean;
}

const SOLANA_BRIDGE_CHAINS = [SOLANA_USDC_MAINNET, SOLANA_USDC_DEVNET] as const;

function toBridgeChainOption(chain: IPlaygroundChain): IBridgeChainOption {
  return {
    value: chain.value,
    label: chain.label,
    logo: chain.logo,
    networkType: chain.networkType,
    weight: chain.weight,
    isSource: chain.isCctpSource,
    isDestination: chain.isCctpDestination,
  };
}

function solanaBridgeOption(
  chain: (typeof SOLANA_BRIDGE_CHAINS)[number],
): IBridgeChainOption {
  return {
    value: chain.chainId,
    label: chain.label,
    logo: chain.logo,
    networkType: chain.networkType,
    weight: chain.weight,
    isSource: true,
    isDestination: true,
  };
}

function solanaBridgeChain(
  chainId: string,
): (typeof SOLANA_BRIDGE_CHAINS)[number] | undefined {
  return SOLANA_BRIDGE_CHAINS.find((chain) => chain.chainId === chainId);
}

export const BRIDGE_SOURCE_CHAINS: readonly IBridgeChainOption[] = [
  ...cctpSourceChains().map(toBridgeChainOption),
  ...SOLANA_BRIDGE_CHAINS.map(solanaBridgeOption),
];

function resolveEffectiveSource(
  sourceChainId: string,
  sessionChainId: string,
): { value: string; networkType: BridgeNetworkType } | null {
  const effective =
    sourceChainId === BRIDGE_SESSION_SOURCE ? sessionChainId : sourceChainId;
  const solana = solanaBridgeChain(effective);
  if (solana) {
    return { value: solana.chainId, networkType: solana.networkType };
  }
  const chain = findPlaygroundChain(effective);
  if (!chain?.isCctpSource) return null;
  return { value: chain.value, networkType: chain.networkType };
}

function evmDestinations(
  networkType: BridgeNetworkType,
): readonly IBridgeChainOption[] {
  return PLAYGROUND_CHAINS.filter(
    (chain) =>
      chain.isCctpDestination && chain.networkType === networkType,
  ).map(toBridgeChainOption);
}

export function bridgeDestinationsForSource(
  sourceChainId: string,
  sessionChainId: string,
): readonly IBridgeChainOption[] {
  const source = resolveEffectiveSource(sourceChainId, sessionChainId);
  if (!source) return [];
  if (solanaBridgeChain(source.value)) {
    return evmDestinations(source.networkType);
  }
  const evm = catalogCctpDestinationsForSource(source.value).map(
    toBridgeChainOption,
  );
  const solana = SOLANA_BRIDGE_CHAINS.find(
    (chain) => chain.networkType === source.networkType,
  );
  return solana ? [...evm, solanaBridgeOption(solana)] : evm;
}

export function isBridgeAmountValid(amount: string): boolean {
  const trimmed = amount.trim();
  if (!trimmed) return true;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed > 0;
}
