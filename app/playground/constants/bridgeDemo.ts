import {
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
  isSource: boolean;
  isDestination: boolean;
}

function toBridgeChainOption(chain: IPlaygroundChain): IBridgeChainOption {
  return {
    value: chain.value,
    label: chain.label,
    logo: chain.logo,
    networkType: chain.networkType,
    isSource: chain.isCctpSource,
    isDestination: chain.isCctpDestination,
  };
}

export const BRIDGE_SOURCE_CHAINS: readonly IBridgeChainOption[] =
  cctpSourceChains().map(toBridgeChainOption);

function resolveEffectiveSourceHex(
  sourceChainId: string,
  sessionChainId: string,
): string | null {
  const effective =
    sourceChainId === BRIDGE_SESSION_SOURCE ? sessionChainId : sourceChainId;
  const chain = findPlaygroundChain(effective);
  return chain?.isCctpSource ? chain.value : null;
}

export function bridgeDestinationsForSource(
  sourceChainId: string,
  sessionChainId: string,
): readonly IBridgeChainOption[] {
  const sourceHex = resolveEffectiveSourceHex(sourceChainId, sessionChainId);
  if (!sourceHex) return [];
  return catalogCctpDestinationsForSource(sourceHex).map(toBridgeChainOption);
}

export function isBridgeAmountValid(amount: string): boolean {
  const trimmed = amount.trim();
  if (!trimmed) return true;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed > 0;
}
