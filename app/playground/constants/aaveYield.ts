/**
 * Aave V4 on Arc mainnet. The USDC tokenization spoke is an ERC-4626 vault:
 * this address is the share token the wallet tracks and the contract `deposit` calls.
 * @see https://github.com/bgd-labs/aave-address-book/blob/main/src/AaveV4Arc.sol
 */
export const ARC_MAINNET_CHAIN_ID = "0x13b2" as const;

export const ARC_MAINNET_CHAIN_ID_NUMBER = Number.parseInt(
  ARC_MAINNET_CHAIN_ID,
  16,
);

/** Circle USDC on Arc. Same address as the playground chain catalog. */
export const ARC_USDC_ADDRESS =
  "0x3600000000000000000000000000000000000000";

export const ARC_USDC_DECIMALS = 6;

export const AAVE_USDC_VAULT_ADDRESS =
  "0x42EAB64310E1D1c66b4d8aF7C9C4ce253885eB83";

/** waCoreUSDC icon passed to addAsset. Aave (CMC id 7278). */
export const AAVE_USDC_VAULT_ICON_URL =
  "https://s2.coinmarketcap.com/static/img/coins/64x64/7278.png";

export const AAVE_LOGO_URI = "/images/logos/tokens/aave-aave-logo.svg";

export const ARC_USDC_LOGO_URI = "/images/logos/tokens/CircleUSDC.svg";

/**
 * USDC left unspent. Arc gas and the relayer fee are both USDC, so a deposit
 * of the entire balance fails once the fee is taken. Applies to Max and to
 * any typed amount.
 */
export const AAVE_YIELD_MAX_RESERVE = 100_000n;
