/**
 * Aave USDC markets the Yield tab can use.
 * Arc is Aave V4 (ERC-4626 tokenization spoke). Ethereum, Base, and Arbitrum
 * are Aave V3 pools covered by the ERC-7730 clear-signing registry.
 * aToken addresses: bgd-labs/aave-address-book AaveV3Ethereum / Base / Arbitrum.
 */

export type AaveMarketKind = "v3" | "v4";

export interface IAaveMarket {
  chainId: `0x${string}`;
  chainIdNumber: number;
  label: string;
  kind: AaveMarketKind;
  usdc: `0x${string}`;
  /** V4 vault, or V3 pool. */
  target: `0x${string}`;
  /** Token addAsset tracks before a deposit: V4 vault share or V3 aUSDC. */
  receipt: `0x${string}`;
}

export const AAVE_MARKETS: readonly IAaveMarket[] = [
  {
    chainId: "0x13b2",
    chainIdNumber: 5042,
    label: "Arc",
    kind: "v4",
    usdc: "0x3600000000000000000000000000000000000000",
    target: "0x42EAB64310E1D1c66b4d8aF7C9C4ce253885eB83",
    receipt: "0x42EAB64310E1D1c66b4d8aF7C9C4ce253885eB83",
  },
  {
    chainId: "0x1",
    chainIdNumber: 1,
    label: "Ethereum",
    kind: "v3",
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    target: "0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2",
    receipt: "0x98C23E9d8f34FEFb1B7BD6a91B7FF122F4e16F5c",
  },
  {
    chainId: "0x2105",
    chainIdNumber: 8453,
    label: "Base",
    kind: "v3",
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    target: "0xA238Dd80C259a72e81d7e4664a9801593F98d1c5",
    receipt: "0x4e65fE4DbA92790696d040ac24Aa414708F5c0AB",
  },
  {
    chainId: "0xa4b1",
    chainIdNumber: 42161,
    label: "Arbitrum",
    kind: "v3",
    usdc: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
    target: "0x794a61358D6845594F94dc1DB02A252b5b4814aD",
    receipt: "0x724dc807b04555b71ed48a6896b6F41593b8C637",
  },
];

export const ARC_AAVE_MARKET = AAVE_MARKETS[0]!;

export function findAaveMarket(chainId: string): IAaveMarket | undefined {
  const key = chainId.toLowerCase();
  return AAVE_MARKETS.find((market) => market.chainId === key);
}

/** waCoreUSDC / aUSDC icon passed to addAsset. Aave (CMC id 7278). */
export const AAVE_USDC_VAULT_ICON_URL =
  "https://s2.coinmarketcap.com/static/img/coins/64x64/7278.png";

export const AAVE_LOGO_URI = "/images/logos/tokens/aave-aave-logo.svg";

export const ARC_USDC_LOGO_URI = "/images/logos/tokens/CircleUSDC.svg";

export const USDC_DECIMALS = 6;

/**
 * USDC left unspent on deposit. The relayer fee is paid in USDC, so a
 * full-balance deposit can fail once the fee is taken.
 */
export const AAVE_YIELD_MAX_RESERVE = 100_000n;

/** Aave V3 withdraw-all sentinel. The clear-signing descriptor labels this "Max". */
export const AAVE_V3_WITHDRAW_ALL = (1n << 256n) - 1n;
