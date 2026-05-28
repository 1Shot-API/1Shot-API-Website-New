"use client";

import { useEffect, useMemo, useState } from "react";
import { erc7715ProviderActions } from "@metamask/smart-accounts-kit/actions";
import { decodeDelegations } from "@metamask/smart-accounts-kit/utils";
import {
  createWalletClient,
  custom,
  getAddress,
} from "viem";
import type { Address } from "viem";
import { CopyCommandRow } from "./CopyCommandRow";
import { CopyableTruncatedText } from "./CopyableTruncatedText";
import { ChainSelector, type ChainSelectorOption } from "./ChainSelector";
import { TokenSelector, type TokenSelectorOption } from "./TokenSelector";
import { RelayerBundlePlanNote } from "./RelayerBundlePlanNote";
import {
  buildFeeAndWorkExecutions,
  buildFeeOnlyExecutions,
  buildWorkOnlyExecutions,
  parseRelayerMinFee,
  parseUserTokenAmount,
  resolveFeeCollector,
  toRelayerJson,
  tokenDecimals,
  type ChainCapabilities,
  type CapabilityToken,
  type FeeData,
} from "./relayerBundleUtils";
import {
  assertActiveAccountMatches,
  assertDelegationDelegator,
  formatShortAddress,
  type MetaMaskProvider,
} from "./relayerWalletUtils";
import { useRelayerMetaMaskWallet } from "./useRelayerMetaMaskWallet";

export const RELAYER_ESTIMATE_BODY_STORAGE_KEY = "relayerEstimateCommand:lastBody";
export const RELAYER_ESTIMATE_BODY_EVENT = "relayer-estimate-body-updated";

const RELAYER_URL_PROD = "https://relayer.1shotapi.com/relayers";
const RELAYER_URL_DEV = "https://relayer.1shotapi.dev/relayers";
const TESTNET_CHAIN_IDS = new Set(["11155111", "84532"]);

const CHAIN_OPTIONS: ChainSelectorOption[] = [
  { id: "1", label: "Ethereum", logo: "/images/logos/networks/ethereum-eth-logo.png" },
  { id: "59144", label: "Linea", logo: "/images/logos/networks/linea-logo.png" },
  { id: "42161", label: "Arbitrum", logo: "/images/logos/networks/arbitrum-logo.png" },
  { id: "10", label: "Optimism", logo: "/images/logos/networks/optimism-logo.png" },
  { id: "56", label: "BSC", logo: "/images/logos/networks/binance-logo.png" },
  { id: "8453", label: "Base", logo: "/images/logos/networks/coinbase-base-logo.png" },
  { id: "137", label: "Polygon", logo: "/images/logos/networks/polygon-logo.png" },
  { id: "146", label: "Sonic", logo: "/images/logos/networks/Sonic-logo.jpg" },
  { id: "143", label: "Monad", logo: "/images/logos/networks/monad-logo.png" },
  { id: "11155111", label: "Sepolia", logo: "/images/logos/networks/ethereum-eth-logo.png" },
  { id: "84532", label: "Base Sepolia", logo: "/images/logos/networks/coinbase-base-logo.png" },
];

type EstimateMode = "single" | "multichain";

type EstimateResult = {
  success: boolean;
  requiredPaymentAmount?: string;
  gasUsed?: Record<string, string>;
  context?: string;
  contextByChainId?: Record<string, string>;
  error?: string;
  paymentTokenAddress?: string;
};

function relayerUrlForChain(chainId: string): string {
  return TESTNET_CHAIN_IDS.has(chainId) ? RELAYER_URL_DEV : RELAYER_URL_PROD;
}

function isTestnetChain(chainId: string): boolean {
  return TESTNET_CHAIN_IDS.has(chainId);
}

function multichainEnvironmentMismatch(feeChainId: string, workChainId: string): boolean {
  return isTestnetChain(feeChainId) !== isTestnetChain(workChainId);
}

function relayerUrlForMultichain(feeChainId: string, workChainId: string): string {
  if (multichainEnvironmentMismatch(feeChainId, workChainId)) {
    throw new Error(
      "Multichain requires both chains on mainnet or both on testnet (Sepolia / Base Sepolia).",
    );
  }
  return relayerUrlForChain(feeChainId);
}

function pickPreferredToken(tokens: CapabilityToken[]): CapabilityToken | undefined {
  return (
    tokens.find((token) => token.symbol === "USDC") ??
    tokens.find((token) => token.symbol === "USDT") ??
    tokens[0]
  );
}

async function switchEthereumChain(provider: MetaMaskProvider, chainId: string): Promise<void> {
  try {
    await provider.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: `0x${Number(chainId).toString(16)}` }],
    });
  } catch {
    // Non-fatal: user may stay on a different chain while still signing locally.
  }
}

async function signErc20Delegation(args: {
  provider: MetaMaskProvider;
  walletAddress: Address;
  chainId: string;
  targetAddress: Address;
  tokenAddress: Address;
  periodAmount: bigint;
  justification: string;
}): Promise<unknown[]> {
  await switchEthereumChain(args.provider, args.chainId);

  const walletClient = createWalletClient({
    account: args.walletAddress,
    transport: custom(args.provider as never),
  });
  if (!walletClient.account) {
    throw new Error("Wallet account unavailable after connect.");
  }

  const walletClientWithPermissions = (walletClient as unknown as {
    extend: (arg: unknown) => {
      requestExecutionPermissions: (params: unknown[]) => Promise<Array<{ context?: `0x${string}` }>>;
    };
  }).extend(erc7715ProviderActions());

  const granted = await walletClientWithPermissions.requestExecutionPermissions([
    {
      chainId: Number(args.chainId),
      to: args.targetAddress,
      permission: {
        type: "erc20-token-periodic",
        data: {
          tokenAddress: args.tokenAddress,
          periodAmount: args.periodAmount,
          periodDuration: 86400,
          justification: args.justification,
        },
        isAdjustmentAllowed: true,
      },
      expiry: Math.floor(Date.now() / 1000) + 3600,
    },
  ]);
  const permissionContext = granted[0]?.context;
  if (!permissionContext) {
    throw new Error("No permission context returned from wallet.");
  }
  const decoded = decodeDelegations(permissionContext);
  if (!Array.isArray(decoded) || decoded.length === 0) {
    throw new Error("No delegations decoded from permission context.");
  }
  assertDelegationDelegator(decoded, args.walletAddress);
  return decoded.map((delegation) => toRelayerJson(delegation));
}

async function rpc<T>(url: string, method: string, params: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const json = (await res.json()) as {
    result?: T;
    error?: { message: string; data?: { errorCode?: string } };
  };
  if (json.error) {
    throw new Error(json.error.message);
  }
  if (!res.ok || json.result === undefined) {
    throw new Error(`HTTP ${res.status}`);
  }
  return json.result;
}

function buildCurl(url: string, body: unknown): string {
  const payload = JSON.stringify(body).replace(/'/g, "'\\''");
  return `curl -X POST "${url}" -H "Content-Type: application/json" -d '${payload}' | jq`;
}

function formatEstimateFailureStatus(error: string, workChainId?: string): string {
  if (error.includes("redeemDelegationsContractMethodId is not set")) {
    const chainMatch = error.match(/chain (\d+)/);
    const chainId = chainMatch?.[1] ?? workChainId ?? "unknown";
    return `Multichain estimate is not configured for work chain ${chainId} on this relayer yet. The bundle was accepted, but gas simulation requires a registered redeemDelegations contract method on that chain. Try Base Sepolia + Sepolia on the dev relayer, or choose a different work chain.`;
  }
  return "Estimate failed. See details below.";
}

function tokenLogoForSymbol(symbol?: string): string | null {
  const normalized = symbol?.toUpperCase();
  if (normalized === "USDC") return "/images/logos/tokens/CircleUSDC.svg";
  if (normalized === "USDT") return "/images/logos/tokens/tetherUSD.svg";
  if (normalized === "USDG") return "/images/logos/tokens/GlobalDollarUSDG.svg";
  if (normalized === "MUSD") return "/images/logos/tokens/mUSD-icon.svg";
  return null;
}

export function buildEstimateBodyFromSend(sendBody: {
  method: string;
  params: Record<string, unknown> | Array<Record<string, unknown>>;
}): { method: string; params: Record<string, unknown> | Array<Record<string, unknown>> } {
  const stripContext = (param: Record<string, unknown>) => {
    const { context: _context, ...rest } = param;
    return rest;
  };

  if (Array.isArray(sendBody.params)) {
    return {
      method: "relayer_estimate7710TransactionMultichain",
      params: sendBody.params.map(stripContext),
    };
  }

  return {
    method: "relayer_estimate7710Transaction",
    params: stripContext(sendBody.params),
  };
}

export function RelayerEstimateCommandRow() {
  const [mode, setMode] = useState<EstimateMode>("single");
  const [chainId, setChainId] = useState("8453");
  const [workChainId, setWorkChainId] = useState("11155111");
  const [tokens, setTokens] = useState<CapabilityToken[]>([]);
  const [capabilities, setCapabilities] = useState<ChainCapabilities | null>(null);
  const [tokenAddress, setTokenAddress] = useState("");
  const [feeData, setFeeData] = useState<FeeData | null>(null);
  const [targetAddress, setTargetAddress] = useState<Address | null>(null);
  const [workTokens, setWorkTokens] = useState<CapabilityToken[]>([]);
  const [workCapabilities, setWorkCapabilities] = useState<ChainCapabilities | null>(null);
  const [workTokenAddress, setWorkTokenAddress] = useState("");
  const [workTargetAddress, setWorkTargetAddress] = useState<Address | null>(null);
  const [amount, setAmount] = useState("0.01");
  const [destination, setDestination] = useState("");
  const [curlCommand, setCurlCommand] = useState("");
  const [estimateResult, setEstimateResult] = useState<EstimateResult | null>(null);
  const [signWorking, setSignWorking] = useState(false);
  const [status, setStatus] = useState("Select a chain to load supported tokens.");

  const {
    walletAddress,
    accountMismatch,
    isConnected,
    working: connectWorking,
    onConnect,
    getProvider,
  } = useRelayerMetaMaskWallet({
    chainId,
    onStatus: setStatus,
  });

  const working = connectWorking || signWorking;

  const multichainEnvMismatch = useMemo(
    () => mode === "multichain" && multichainEnvironmentMismatch(chainId, workChainId),
    [mode, chainId, workChainId],
  );

  const relayerUrl = useMemo(() => {
    if (mode === "multichain") {
      if (multichainEnvMismatch) return relayerUrlForChain(chainId);
      return relayerUrlForMultichain(chainId, workChainId);
    }
    return relayerUrlForChain(chainId);
  }, [chainId, workChainId, mode, multichainEnvMismatch]);
  const feeRelayerUrl = useMemo(() => relayerUrlForChain(chainId), [chainId]);
  const workRelayerUrl = useMemo(() => relayerUrlForChain(workChainId), [workChainId]);

  const tokenOptions = useMemo<TokenSelectorOption[]>(
    () =>
      tokens.map((token) => ({
        id: token.address,
        label: token.symbol ?? token.address,
        logo: tokenLogoForSymbol(token.symbol),
      })),
    [tokens],
  );
  const workTokenOptions = useMemo<TokenSelectorOption[]>(
    () =>
      workTokens.map((token) => ({
        id: token.address,
        label: token.symbol ?? token.address,
        logo: tokenLogoForSymbol(token.symbol),
      })),
    [workTokens],
  );
  const selectedToken = tokens.find(
    (token) => token.address.toLowerCase() === tokenAddress.toLowerCase(),
  );
  const selectedWorkToken = workTokens.find(
    (token) => token.address.toLowerCase() === workTokenAddress.toLowerCase(),
  );
  const canSign =
    mode === "single"
      ? Boolean(isConnected && targetAddress && destination.trim())
      : Boolean(
          isConnected &&
            targetAddress &&
            workTargetAddress &&
            tokenAddress &&
            workTokenAddress &&
            destination.trim(),
        );
  const showSignButton =
    mode === "single"
      ? Boolean(isConnected && targetAddress)
      : Boolean(isConnected && targetAddress && workTargetAddress);

  useEffect(() => {
    let cancelled = false;
    setTokens([]);
    setTokenAddress("");
    setCapabilities(null);
    setFeeData(null);
    setTargetAddress(null);
    setCurlCommand("");
    setEstimateResult(null);
    (async () => {
      try {
        const caps = await rpc<Record<string, ChainCapabilities>>(
          feeRelayerUrl,
          "relayer_getCapabilities",
          [chainId],
        );
        const chainCaps = caps[chainId];
        const nextTokens = chainCaps?.tokens ?? [];
        if (cancelled) return;
        setCapabilities(chainCaps ?? null);
        setTargetAddress(chainCaps?.targetAddress ?? null);
        setTokens(nextTokens);
        const preferred = pickPreferredToken(nextTokens);
        if (preferred) setTokenAddress(preferred.address);
        if (!isConnected) {
          setStatus(
            mode === "multichain"
              ? "Fee chain capabilities loaded."
              : "Chain capabilities loaded.",
          );
        }
      } catch {
        if (!cancelled) {
          setTokens([]);
          setTokenAddress("");
          setStatus("Could not load capabilities for the fee chain.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chainId, feeRelayerUrl, isConnected, mode]);

  useEffect(() => {
    if (mode !== "multichain") {
      setWorkTokens([]);
      setWorkTokenAddress("");
      setWorkCapabilities(null);
      setWorkTargetAddress(null);
      return;
    }

    let cancelled = false;
    setWorkTokens([]);
    setWorkTokenAddress("");
    setWorkCapabilities(null);
    setWorkTargetAddress(null);
    (async () => {
      try {
        const caps = await rpc<Record<string, ChainCapabilities>>(
          workRelayerUrl,
          "relayer_getCapabilities",
          [workChainId],
        );
        const chainCaps = caps[workChainId];
        const nextTokens = chainCaps?.tokens ?? [];
        if (cancelled) return;
        setWorkCapabilities(chainCaps ?? null);
        setWorkTargetAddress(chainCaps?.targetAddress ?? null);
        setWorkTokens(nextTokens);
        const preferred = pickPreferredToken(nextTokens);
        if (preferred) setWorkTokenAddress(preferred.address);
      } catch {
        if (!cancelled) {
          setWorkTokens([]);
          setWorkTokenAddress("");
          setStatus("Could not load capabilities for the work chain.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [workChainId, workRelayerUrl, mode]);

  useEffect(() => {
    if (!tokenAddress) {
      setFeeData(null);
      if (mode === "single") setTargetAddress(null);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const nextFeeData = await rpc<FeeData>(feeRelayerUrl, "relayer_getFeeData", {
          chainId,
          token: tokenAddress,
        });
        if (cancelled) return;
        setFeeData(nextFeeData);
        setTargetAddress(nextFeeData.targetAddress ?? capabilities?.targetAddress ?? null);
      } catch {
        if (!cancelled) {
          setFeeData(null);
          setTargetAddress(capabilities?.targetAddress ?? null);
          setStatus("Could not fetch relayer_getFeeData for the fee token.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chainId, tokenAddress, feeRelayerUrl, capabilities?.targetAddress, mode]);

  const handleConnect = async () => {
    await onConnect();
  };

  const handleWalletError = (error: unknown) => {
    const message = error instanceof Error ? error.message : "Signing or estimate failed.";
    if (
      message.includes("wallet_requestExecutionPermissions") &&
      (message.includes("does not exist") || message.includes("not available"))
    ) {
      setStatus(
        "This wallet does not support EIP-7715 permissions. Please use a wallet with EIP-7715 capabilities.",
      );
      return;
    }
    if (message.includes("Not Found")) {
      setStatus(
        "Relayer estimate could not resolve gas pricing for this bundle (1Shot API Not Found). Check chain/token selection and try Base Sepolia + Sepolia on the dev relayer for multichain demos.",
      );
      setEstimateResult({
        success: false,
        error: message,
      });
      return;
    }
    setStatus(message);
    setEstimateResult({
      success: false,
      error: message,
    });
  };

  const onSignAndEstimate = async () => {
    if (!isConnected || !walletAddress) {
      setStatus("Connect wallet first.");
      return;
    }
    if (accountMismatch) {
      setStatus("MetaMask active account differs from connected account. Reconnect or switch accounts.");
      return;
    }
    if (mode === "multichain" && multichainEnvMismatch) {
      setStatus(
        "Multichain requires both chains on mainnet or both on testnet (Sepolia / Base Sepolia).",
      );
      return;
    }
    if (!destination.trim()) {
      setStatus("Enter a destination address first.");
      return;
    }
    if (mode === "single") {
      if (!tokenAddress || !capabilities) {
        setStatus("Select a supported token first.");
        return;
      }
      if (!feeData) {
        setStatus("Fee quote missing. Select token again to refetch relayer_getFeeData.");
        return;
      }
      if (!targetAddress) {
        setStatus("targetAddress not available yet. Re-check network/token.");
        return;
      }
    } else {
      if (!tokenAddress || !capabilities || !feeData || !targetAddress) {
        setStatus("Select a fee-chain token and wait for relayer_getFeeData.");
        return;
      }
      if (!workTokenAddress || !workCapabilities || !workTargetAddress) {
        setStatus("Select a work-chain token.");
        return;
      }
    }

    setSignWorking(true);
    setCurlCommand("");
    setEstimateResult(null);
    try {
      const provider = getProvider();
      await assertActiveAccountMatches(walletAddress, provider);

      if (mode === "single") {
        await onSignAndEstimateSingle(provider, walletAddress);
      } else {
        await onSignAndEstimateMultichain(provider, walletAddress);
      }
    } catch (error) {
      handleWalletError(error);
    } finally {
      setSignWorking(false);
    }
  };

  const persistEstimateBody = (body: {
    jsonrpc: "2.0";
    id: number;
    method: string;
    params: Record<string, unknown> | Array<Record<string, unknown>>;
  }) => {
    setCurlCommand(buildCurl(relayerUrl, body));
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        RELAYER_ESTIMATE_BODY_STORAGE_KEY,
        JSON.stringify({ url: relayerUrl, body }),
      );
      window.dispatchEvent(new CustomEvent(RELAYER_ESTIMATE_BODY_EVENT));
    }
  };

  const onSignAndEstimateSingle = async (provider: MetaMaskProvider, walletAddress: Address) => {
    const token = capabilities!.tokens.find(
      (item) => item.address.toLowerCase() === tokenAddress.toLowerCase(),
    );
    if (!token) throw new Error("Selected token not found in capabilities.");

    const decimals = tokenDecimals(feeData!.token.decimals ?? token.decimals);
    const workAmount = parseUserTokenAmount(amount || "0", decimals);
    const feeAmount = parseRelayerMinFee(feeData!.minFee, decimals);
    const feeCollector = resolveFeeCollector(feeData!, capabilities);
    const workRecipient = getAddress(destination);
    const maxTransferAmount = workAmount + feeAmount;

    setStatus("Approve delegation in MetaMask…");
    const permissionContext = await signErc20Delegation({
      provider,
      walletAddress,
      chainId,
      targetAddress: targetAddress!,
      tokenAddress: token.address,
      periodAmount: maxTransferAmount,
      justification: "Allow relayer fee payment and user-selected transfer amount.",
    });

    const executions = buildFeeAndWorkExecutions({
      tokenAddress: token.address,
      feeCollector,
      feeAmount,
      workRecipient,
      workAmount,
    });

    const sendParams = {
      chainId,
      transactions: [
        {
          permissionContext,
          executions,
        },
      ],
    };

    const estimateBody = {
      jsonrpc: "2.0" as const,
      id: 1,
      method: "relayer_estimate7710Transaction" as const,
      params: sendParams,
    };

    persistEstimateBody(estimateBody);

    const result = await rpc<EstimateResult>(
      relayerUrl,
      "relayer_estimate7710Transaction",
      sendParams,
    );
    setEstimateResult(result);

    if (result.success) {
      setStatus(
        `Estimate succeeded. Required payment: ${result.requiredPaymentAmount ?? "unknown"} token atoms.`,
      );
    } else {
      setStatus(formatEstimateFailureStatus(result.error ?? "Unknown error"));
    }
  };

  const onSignAndEstimateMultichain = async (
    provider: MetaMaskProvider,
    walletAddress: Address,
  ) => {
    const feeToken = capabilities!.tokens.find(
      (item) => item.address.toLowerCase() === tokenAddress.toLowerCase(),
    );
    const workToken = workCapabilities!.tokens.find(
      (item) => item.address.toLowerCase() === workTokenAddress.toLowerCase(),
    );
    if (!feeToken) throw new Error("Fee token not found in capabilities.");
    if (!workToken) throw new Error("Work token not found in capabilities.");

    const feeDecimals = tokenDecimals(feeData!.token.decimals ?? feeToken.decimals);
    const workDecimals = tokenDecimals(workToken.decimals);
    const feeAmount = parseRelayerMinFee(feeData!.minFee, feeDecimals);
    const workAmount = parseUserTokenAmount(amount || "0", workDecimals);
    const feeCollector = resolveFeeCollector(feeData!, capabilities);
    const workRecipient = getAddress(destination);

    setStatus("Approve fee delegation in MetaMask (fee chain)…");
    const feePermissionContext = await signErc20Delegation({
      provider,
      walletAddress,
      chainId,
      targetAddress: targetAddress!,
      tokenAddress: feeToken.address,
      periodAmount: feeAmount,
      justification: "Allow relayer fee payment on the fee chain.",
    });

    setStatus("Approve work delegation in MetaMask (work chain)…");
    const workPermissionContext = await signErc20Delegation({
      provider,
      walletAddress,
      chainId: workChainId,
      targetAddress: workTargetAddress!,
      tokenAddress: workToken.address,
      periodAmount: workAmount,
      justification: "Allow relayer work transfer on the work chain.",
    });

    const sendParams = [
      {
        chainId,
        transactions: [
          {
            permissionContext: feePermissionContext,
            executions: buildFeeOnlyExecutions({
              tokenAddress: feeToken.address,
              feeCollector,
              feeAmount,
            }),
          },
        ],
      },
      {
        chainId: workChainId,
        transactions: [
          {
            permissionContext: workPermissionContext,
            executions: buildWorkOnlyExecutions({
              tokenAddress: workToken.address,
              workRecipient,
              workAmount,
            }),
          },
        ],
      },
    ];

    const estimateBody = {
      jsonrpc: "2.0" as const,
      id: 1,
      method: "relayer_estimate7710TransactionMultichain" as const,
      params: sendParams,
    };

    persistEstimateBody(estimateBody);

    const result = await rpc<EstimateResult>(
      relayerUrl,
      "relayer_estimate7710TransactionMultichain",
      sendParams,
    );
    setEstimateResult(result);

    if (result.success) {
      setStatus(
        `Multichain estimate succeeded. Required payment: ${result.requiredPaymentAmount ?? "unknown"} token atoms.`,
      );
    } else {
      setStatus(formatEstimateFailureStatus(result.error ?? "Unknown error", workChainId));
    }
  };

  return (
    <section className="min-w-0 space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
      <h3 className="font-headline text-base font-bold text-slate-900">
        Example: Estimate Gas Abstracted Token Send
      </h3>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleConnect}
            disabled={working}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-60"
          >
            {connectWorking
              ? "Working..."
              : isConnected
                ? accountMismatch
                  ? "Reconnect"
                  : `Connected · ${formatShortAddress(walletAddress!)}`
                : "Connect"}
          </button>
          {showSignButton ? (
            <button
              type="button"
              onClick={onSignAndEstimate}
              disabled={working || accountMismatch || !canSign || multichainEnvMismatch}
              className="rounded-lg bg-[#239aaa] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d7f8d] disabled:opacity-60"
            >
              {signWorking ? "Working..." : "Sign & Estimate"}
            </button>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("single")}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
              mode === "single"
                ? "bg-[#239aaa] text-white"
                : "border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            Single-chain
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("multichain");
              setChainId("84532");
              setWorkChainId("11155111");
            }}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
              mode === "multichain"
                ? "bg-[#239aaa] text-white"
                : "border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            Multichain
          </button>
        </div>
      </div>

      {accountMismatch && walletAddress ? (
        <p className="text-xs text-amber-700">
          MetaMask active account differs from connected account ({formatShortAddress(walletAddress)}).
          Switch accounts in MetaMask or click Reconnect.
        </p>
      ) : null}

      {showSignButton && !canSign && !accountMismatch ? (
        <p className="text-xs text-amber-700">
          {mode === "multichain" && (!tokenAddress || !workTokenAddress)
            ? "Select fee and work tokens to enable signing."
            : "Enter a destination address to enable signing."}
        </p>
      ) : null}

      {multichainEnvMismatch ? (
        <p className="text-xs text-amber-700">
          Fee and work chains must both be mainnet or both be testnet. Try Base Sepolia (84532) + Sepolia (11155111).
        </p>
      ) : null}

      {mode === "multichain" && workChainId === "1" ? (
        <p className="text-xs text-slate-600">
          Ethereum mainnet work-chain multichain estimate may be unavailable until the relayer registers{" "}
          <code>redeemDelegations</code> gas pricing for chain 1. Use Base Sepolia + Sepolia to demo multichain estimate on dev.
        </p>
      ) : null}

      {mode === "multichain" && isConnected && !accountMismatch && !multichainEnvMismatch ? (
        <p className="text-xs text-slate-600">
          Signing requests two MetaMask permission prompts — one on the fee chain, then one on the work chain.
        </p>
      ) : null}

      {mode === "single" ? (
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_180px]">
          <ChainSelector value={chainId} options={CHAIN_OPTIONS} onChange={setChainId} />
          <TokenSelector
            value={tokenAddress}
            options={tokenOptions}
            onChange={setTokenAddress}
            placeholder={tokens.length ? "Select token" : "Loading tokens..."}
          />
          <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Amount
            <input
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
            />
          </label>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Fee transfer
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <ChainSelector
                value={chainId}
                options={CHAIN_OPTIONS}
                onChange={setChainId}
                label="Fee chain"
              />
              <TokenSelector
                value={tokenAddress}
                options={tokenOptions}
                onChange={setTokenAddress}
                label="Fee token"
                placeholder={tokens.length ? "Select token" : "Loading tokens..."}
              />
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Work transfer
            </p>
            <div className="grid gap-3 md:grid-cols-[1fr_1fr_180px]">
              <ChainSelector
                value={workChainId}
                options={CHAIN_OPTIONS}
                onChange={setWorkChainId}
                label="Work chain"
              />
              <TokenSelector
                value={workTokenAddress}
                options={workTokenOptions}
                onChange={setWorkTokenAddress}
                label="Work token"
                placeholder={workTokens.length ? "Select token" : "Loading tokens..."}
              />
              <label className="space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Amount
                <input
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {mode === "single" || mode === "multichain" ? (
        <label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Destination Address
          <input
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="0x..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900"
          />
        </label>
      ) : null}

      {mode === "single" ? (
        <RelayerBundlePlanNote
          targetAddress={targetAddress}
          feeData={feeData}
          capabilities={capabilities}
          tokenAddress={tokenAddress}
          tokenDecimalsRaw={selectedToken?.decimals}
          amount={amount}
          destination={destination}
        />
      ) : null}

      {mode === "multichain" ? (
        <div className="space-y-3">
          <RelayerBundlePlanNote
            targetAddress={targetAddress}
            feeData={feeData}
            capabilities={capabilities}
            tokenAddress={tokenAddress}
            tokenDecimalsRaw={selectedToken?.decimals}
            amount={amount}
            destination={destination}
            variant="fee"
            heading="Fee chain — how addresses are used"
          />
          <RelayerBundlePlanNote
            targetAddress={workTargetAddress}
            feeData={null}
            capabilities={workCapabilities}
            tokenAddress={workTokenAddress}
            tokenDecimalsRaw={selectedWorkToken?.decimals}
            amount={amount}
            destination={destination}
            variant="work"
            heading="Work chain — how addresses are used"
          />
        </div>
      ) : null}

      <p className="min-w-0 max-w-full break-all text-sm text-slate-600">{status}</p>
      <p className="min-w-0 max-w-full break-all text-xs text-slate-500">
        Relayer endpoint: <code>{relayerUrl}</code>
        {mode === "single" && feeData?.gasPrice ? (
          <>
            {" "}
            · Current <code>gasPrice</code>: <code>{feeData.gasPrice}</code>
          </>
        ) : null}
        {mode === "multichain" && feeData?.gasPrice ? (
          <>
            {" "}
            · Fee chain <code>gasPrice</code>: <code>{feeData.gasPrice}</code>
          </>
        ) : null}
        {mode === "single" && targetAddress ? (
          <>
            {" "}
            · Delegation <code>to</code>: <code>{targetAddress}</code>
          </>
        ) : null}
        {mode === "multichain" ? (
          <>
            {" "}
            · Fee delegation <code>to</code>: <code>{targetAddress ?? "…"}</code>
            {" "}
            · Work delegation <code>to</code>: <code>{workTargetAddress ?? "…"}</code>
          </>
        ) : null}
        {feeData?.feeCollector ? (
          <>
            {" "}
            · Fee payment <code>to</code>: <code>{feeData.feeCollector}</code>
          </>
        ) : null}
      </p>

      {estimateResult && !estimateResult.success ? (
        <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-red-200 bg-red-50/60 p-4">
          <CopyableTruncatedText
            label="Estimate failed"
            text={estimateResult.error ?? "Unknown error"}
          />
        </div>
      ) : null}

      {curlCommand ? (
        <CopyCommandRow label="Estimate transaction fee" command={curlCommand} />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 text-slate-400">
          <p className="text-[11px] uppercase tracking-wider text-slate-500">
            Estimate transaction fee
          </p>
          <code className="mt-2 block text-sm">
            Connect, sign a delegation, and run estimate to generate the curl command.
          </code>
        </div>
      )}
    </section>
  );
}
