"use client";

import { EWalletPresentationMode, OWSProxy } from "@1shotapi/ows-provider";
import {
  ChainUtils,
  ConversionUtils,
  CredentialIssuer,
  CredentialOfferUri,
  DomainString,
  EVMAccountAddress,
  EVMChainId,
  HexString,
  PresentationRequestUri,
  UriString,
  type EVMTransactionHash,
  type IOWSAnalyticsEvent,
  type OWSChainId,
  type SolanaChainId,
} from "@1shotapi/ows-types";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  createPublicClient,
  custom,
  encodeFunctionData,
  erc20Abi,
  formatUnits,
  getAddress,
  isAddress,
  type Address,
  type Hex,
} from "viem";

import { Footer } from "../components/Footer";
import { type CapabilityToken , tokenDecimals } from "../docs/components/relayerBundleUtils";
import { trackWalletAnalyticsEvent } from "../lib/wallet-analytics";

import { AnalyticsPanel } from "./components/AnalyticsPanel";
import { AppHeader } from "./components/AppHeader";
import { AppSidebar } from "./components/AppSidebar";
import { DesignPanel } from "./components/DesignPanel";
import { IssuerPanel } from "./components/IssuerPanel";
import type { IPlaygroundDelegationRequest } from "./components/panels/DelegationsPanel";
import {
  emptyTransferDraft,
  MAX_TRANSFER_CALLS,
  parseTransferAmount,
  type ITransferDraft,
} from "./components/panels/TransfersPanel";
import { TestPanel } from "./components/TestPanel";
import { SidebarInset, SidebarProvider } from "./components/ui/sidebar";
import { TooltipProvider } from "./components/ui/tooltip";
import { VerifierPanel } from "./components/VerifierPanel";
import {
  ADD_ASSET_MUSD_ETHEREUM,
  ADD_ASSET_USDC_ETHEREUM,
  ADD_ASSET_USDG_ROBINHOOD,
  ADD_ASSET_USDT_ETHEREUM,
  DEFAULT_HOST_CHAIN_ID,
  FOCUS_USDC_ARC,
  FOCUS_USDT_BASE,
  hostChainMeta,
} from "./components/WalletActions";
import { BRIDGE_SESSION_SOURCE } from "./constants/bridgeDemo";
import {
  buildSiwePersonalMessage,
  defaultTypedDataJsonForChain,
  parseTypedDataJson,
  randomSiweNonce,
  syncDemoTypedDataChainId,
  type SignMode,
} from "./constants/signDemo";
import {
  buildDemoSolTransferWire,
  DEMO_SOL_TRANSFER_LAMPORTS,
  ensureOwsSolanaConnected,
  standardSignAndSendDemo,
  standardSignTransactionDemo,
} from "./constants/solanaTxDemo";
import { chainIdToNumber, isSolanaAddAssetChain } from "./constants/walletCatalog";
import { usePlaygroundAnchor } from "./hooks/usePlaygroundAnchor";
import { pickPreferredPaymentToken } from "./lib/paymentTokens";
import {
  fetchRelayerChainCapabilities,
  fetchRelayerTargetAddress,
} from "./lib/relayerCapabilities";
import { DEMO_ISSUER_PUBLIC_JWK } from "./oid4/demo-keys";
import {
  formatOid4NetworkError,
  isLoopbackOrigin,
  oid4ClientOrigin,
  playgroundIssuerBase,
  playgroundVerifierBase,
} from "./oid4/origins";
import {
  PLAYGROUND_KYC_POLICY,
  validateMockPresentation,
  type MockVerifierResult,
} from "./oid4/validate";
import { ACME_PRESET, type IStyleFormState } from "./styleForm";
import { WALLET_IFRAME_URL } from "./wallet";

/**
 * Minimal shape for in-memory EIP-7715 grants.
 * Published `@1shotapi/ows-types` may not yet export `IExecutionPermissionResponse`.
 */
interface ISessionExecutionPermission {
  context: HexString;
  chainId: string | number;
  to: string;
  permission: { type: string };
}

type SessionGrant = {
  id: string;
  response: ISessionExecutionPermission;
};

function callsStatusCode(status: unknown): number {
  if (status == null || typeof status !== "object" || !("status" in status)) {
    return 0;
  }
  return Number((status as { status: unknown }).status);
}

function callsReceiptHash(status: unknown): string | null {
  if (status == null || typeof status !== "object" || !("receipts" in status)) {
    return null;
  }
  const receipts = (status as { receipts: unknown }).receipts;
  if (!Array.isArray(receipts) || receipts.length === 0) return null;
  const hash = (receipts[0] as { transactionHash?: unknown }).transactionHash;
  return typeof hash === "string" && hash.startsWith("0x") ? hash : null;
}

function truncateHex(value: string, head = 10, tail = 6): string {
  if (value.length <= head + tail + 1) return value;
  return `${value.slice(0, head)}…${value.slice(-tail)}`;
}

function grantSummary(response: ISessionExecutionPermission): string {
  const permissionType = response.permission.type;
  const chain = String(response.chainId);
  const to = truncateHex(String(response.to));
  return `${permissionType} · ${chain} · to ${to}`;
}

function isSessionExecutionPermission(
  value: unknown,
): value is ISessionExecutionPermission {
  if (value == null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  const permission = record.permission;
  const context = record.context;
  if (
    typeof context !== "string" ||
    !context.startsWith("0x") ||
    !(
      typeof record.chainId === "string" || typeof record.chainId === "number"
    ) ||
    typeof record.to !== "string" ||
    permission == null ||
    typeof permission !== "object" ||
    typeof (permission as { type?: unknown }).type !== "string"
  ) {
    return false;
  }
  // Brand after string validation — required by ows-types EIP-7715 params.
  (record as { context: HexString }).context = HexString(
    context as `0x${string}`,
  );
  return true;
}

/** Normalize EIP-1193 / session chain ids (EVM hex/decimal or Bitcoin sentinels). */
function normalizeHostChainId(value: string): OWSChainId {
  if (ChainUtils.isBitcoinChainId(value)) {
    return ChainUtils.asBitcoinChainId(value);
  }
  if (ChainUtils.isSolanaChainId(value)) {
    return ChainUtils.asSolanaChainId(value);
  }
  return ChainUtils.asEVMChainId(`0x${BigInt(value).toString(16)}`);
}

/** Solana CCTP ids stay strings. EVM catalog ids are decimal for the bridge RPC. */
function bridgeChainParam(chainId: string): string | number {
  return isSolanaAddAssetChain(chainId) ? chainId : chainIdToNumber(chainId);
}

/** MetaMask-like branding panel size (also default in ows-provider). */
const WALLET_SIZE_X = 360;
const WALLET_SIZE_Y = 600;
const MAX_ANALYTICS_EVENTS = 50;

export function WalletPlaygroundApp() {
  const flyoutContainerRef = useRef<HTMLDivElement | null>(null);
  const proxyRef = useRef<OWSProxy | null>(null);
  /** Last configure payload from Design mode — re-applied after Test recreate. */
  const lastStyleRef = useRef<Record<string, unknown> | null>(null);
  const grantSeqRef = useRef(0);
  const [previewMount, setPreviewMount] = useState<HTMLDivElement | null>(null);

  const {
    mode,
    testSection,
    designTab: styleConfiguratorTab,
    setHostMode: setMode,
    setTestSection,
    setDesignTab: setStyleConfiguratorTab,
  } = usePlaygroundAnchor();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [chainId, setChainId] = useState<string>(DEFAULT_HOST_CHAIN_ID);
  const [message, setMessage] = useState("Hello from 1Shot Wallet");
  const [signMode, setSignMode] = useState<SignMode>("message");
  const [typedDataJson, setTypedDataJson] = useState(() =>
    defaultTypedDataJsonForChain(DEFAULT_HOST_CHAIN_ID),
  );
  const [transferRows, setTransferRows] = useState<ITransferDraft[]>(() => [
    emptyTransferDraft("transfer-1"),
  ]);
  const [transferTokens, setTransferTokens] = useState<CapabilityToken[]>([]);
  const [transferTokenAddress, setTransferTokenAddress] = useState("");
  const [transferTokensLoading, setTransferTokensLoading] = useState(false);
  const [transferTokensError, setTransferTokensError] = useState<string | null>(
    null,
  );
  const [transferBalance, setTransferBalance] = useState<string | null>(null);
  const [transferBalanceLoading, setTransferBalanceLoading] = useState(false);
  const [transferBalanceError, setTransferBalanceError] = useState<
    string | null
  >(null);
  const [bridgeSourceChainId, setBridgeSourceChainId] = useState(
    BRIDGE_SESSION_SOURCE,
  );
  const [bridgeDestinationChainId, setBridgeDestinationChainId] = useState("");
  const [bridgeAmount, setBridgeAmount] = useState("");
  const [bridgeSpeed, setBridgeSpeed] = useState<"" | "fast" | "slow">("");
  const [status, setStatus] = useState("Connecting to wallet…");
  const [statusIsError, setStatusIsError] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);
  const [usdcOutput, setUsdcOutput] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [txExplorerUrl, setTxExplorerUrl] = useState<string | null>(null);
  const [sessionGrants, setSessionGrants] = useState<SessionGrant[]>([]);
  const [delegationsOutput, setDelegationsOutput] = useState<string | null>(
    null,
  );
  const [delegationDelegateAddress, setDelegationDelegateAddress] =
    useState("");
  const [delegationDelegateLoading, setDelegationDelegateLoading] =
    useState(false);
  const [delegationDelegateError, setDelegationDelegateError] = useState<
    string | null
  >(null);
  const [walletVisible, setWalletVisible] = useState(false);
  const [account, setAccount] = useState<EVMAccountAddress | null>(null);

  const [offerUri, setOfferUri] = useState("");
  const [requestUri, setRequestUri] = useState("");
  const [verifyNonce, setVerifyNonce] = useState("");
  const [receiptJson, setReceiptJson] = useState<string | null>(null);
  const [verifyValidation, setVerifyValidation] =
    useState<MockVerifierResult | null>(null);
  const [verifyRawJson, setVerifyRawJson] = useState<string | null>(null);
  const [statusIsOk, setStatusIsOk] = useState(false);
  const [oid4Origin, setOid4Origin] = useState("");
  const [loopbackOid4, setLoopbackOid4] = useState(false);
  const [styleForm, setStyleForm] = useState<IStyleFormState>(ACME_PRESET);
  const [analyticsEvents, setAnalyticsEvents] = useState<IOWSAnalyticsEvent[]>(
    [],
  );

  const reportStatus = useCallback((next: string, isError = false) => {
    setStatus(next);
    setStatusIsError(isError);
    setStatusIsOk(false);
  }, []);

  const clearUsdcOutputs = useCallback(() => {
    setUsdcOutput(null);
    setTxHash(null);
    setTxExplorerUrl(null);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setDelegationDelegateLoading(true);
    setDelegationDelegateError(null);
    void (async () => {
      try {
        const targetAddress = await fetchRelayerTargetAddress(chainId);
        if (cancelled) return;
        setDelegationDelegateAddress(targetAddress);
      } catch (error) {
        if (cancelled) return;
        setDelegationDelegateAddress("");
        setDelegationDelegateError(
          error instanceof Error
            ? error.message
            : "Could not load relayer targetAddress for this chain.",
        );
      } finally {
        if (!cancelled) {
          setDelegationDelegateLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chainId]);

  useEffect(() => {
    let cancelled = false;
    setTransferTokensLoading(true);
    setTransferTokensError(null);
    setTransferTokens([]);
    setTransferTokenAddress("");
    void (async () => {
      try {
        if (!chainId.startsWith("0x")) {
          if (!cancelled) {
            setTransferTokensError("Transfers require an EVM chain.");
          }
          return;
        }
        const caps = await fetchRelayerChainCapabilities(chainId);
        if (cancelled) return;
        const tokens = caps?.tokens ?? [];
        setTransferTokens(tokens);
        const preferred = pickPreferredPaymentToken(tokens);
        setTransferTokenAddress(preferred?.address ?? "");
        if (tokens.length === 0) {
          setTransferTokensError("No relayer payment tokens on this chain.");
        }
      } catch (error) {
        if (cancelled) return;
        setTransferTokens([]);
        setTransferTokenAddress("");
        setTransferTokensError(
          error instanceof Error
            ? error.message
            : "Could not load relayer payment tokens.",
        );
      } finally {
        if (!cancelled) {
          setTransferTokensLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chainId]);

  const refreshTransferBalance = useCallback(async () => {
    const proxy = proxyRef.current;
    if (!ready || !proxy || !account || !transferTokenAddress) {
      setTransferBalance(null);
      setTransferBalanceError(null);
      setTransferBalanceLoading(false);
      return;
    }

    setTransferBalanceLoading(true);
    setTransferBalanceError(null);
    try {
      const token = getAddress(transferTokenAddress) as Address;
      const owner = getAddress(account) as Address;
      const client = createPublicClient({
        transport: custom(proxy.ethereum),
      });
      const listed = transferTokens.find(
        (entry) => getAddress(entry.address) === token,
      );
      const [balance, onChainSymbol, onChainDecimals] = await Promise.all([
        client.readContract({
          address: token,
          abi: erc20Abi,
          functionName: "balanceOf",
          args: [owner],
        }),
        client.readContract({
          address: token,
          abi: erc20Abi,
          functionName: "symbol",
        }),
        client.readContract({
          address: token,
          abi: erc20Abi,
          functionName: "decimals",
        }),
      ]);
      const decimals = listed
        ? tokenDecimals(listed.decimals)
        : onChainDecimals;
      const symbol = listed?.symbol ?? onChainSymbol;
      setTransferBalance(`${formatUnits(balance, decimals)} ${symbol}`);
    } catch (error) {
      setTransferBalance(null);
      setTransferBalanceError(
        error instanceof Error ? error.message : "Could not read token balance.",
      );
    } finally {
      setTransferBalanceLoading(false);
    }
  }, [account, ready, transferTokenAddress, transferTokens]);

  useEffect(() => {
    void refreshTransferBalance();
  }, [refreshTransferBalance]);

  const refreshChainFromWallet = useCallback(
    async (proxy: OWSProxy): Promise<OWSChainId> => {
      // Session chain (EVM or Bitcoin) — `eth_chainId` cannot represent Bitcoin.
      const result = (await proxy.rpc("getChainId")) as { chainId?: unknown };
      const next = normalizeHostChainId(String(result?.chainId ?? ""));
      setChainId(String(next));
      return next;
    },
    [],
  );

  const attachProviderListeners = useCallback(
    (proxy: OWSProxy) => {
      const onChainChanged = (next: unknown) => {
        try {
          setChainId(String(normalizeHostChainId(String(next))));
        } catch (error) {
          console.error("[wallet-playground] chainChanged failed", error);
        }
      };
      const onAccountsChanged = (accounts: unknown) => {
        if (!Array.isArray(accounts)) return;
        const first = accounts[0];
        if (first == null || typeof first !== "string") {
          setAccount(null);
          reportStatus(
            "Wallet disconnected — click Connect to link an account.",
          );
          return;
        }
        try {
          setAccount(EVMAccountAddress(getAddress(first) as `0x${string}`));
        } catch (error) {
          console.error("[wallet-playground] accountsChanged failed", error);
        }
      };

      proxy.ethereum.on("chainChanged", onChainChanged);
      proxy.ethereum.on("accountsChanged", onAccountsChanged);
      return () => {
        proxy.ethereum.removeListener("chainChanged", onChainChanged);
        proxy.ethereum.removeListener("accountsChanged", onAccountsChanged);
      };
    },
    [reportStatus],
  );

  const detachProviderListenersRef = useRef<(() => void) | null>(null);

  // Credential demo URIs — wallet.1shotapi.com fetches these cross-origin.
  // On localhost, prefer NEXT_PUBLIC_OID4_PUBLIC_ORIGIN (ngrok) when set;
  // otherwise enable allowLocalAccess so Chrome can prompt for loopback fetch.
  useEffect(() => {
    const origin = oid4ClientOrigin(window.location.origin);
    setOid4Origin(origin);
    setLoopbackOid4(isLoopbackOrigin(origin));
    const issuerBase = playgroundIssuerBase(origin);
    const verifierBase = playgroundVerifierBase(origin);
    setOfferUri(`${issuerBase}/offers/demo`);
    const nonce = `vp-nonce-${crypto.randomUUID()}`;
    setVerifyNonce(nonce);
    setRequestUri(
      `${verifierBase}/request/demo?nonce=${encodeURIComponent(nonce)}`,
    );
  }, []);

  // Presentation is create-time only. Switching modes destroys and
  // recreates the proxy against the right container (reparenting breaks Postmate).
  useEffect(() => {
    if (mode === "design" && !previewMount) {
      return;
    }

    const container =
      mode === "design" ? previewMount : flyoutContainerRef.current;
    if (!container) {
      return;
    }

    let cancelled = false;
    setReady(false);
    setWalletVisible(false);
    setAccount(null);
    reportStatus("Connecting to wallet…");

    console.info(
      "[wallet-playground] creating Branding Layer proxy",
      mode,
      WALLET_IFRAME_URL,
    );
    console.debug(
      "[wallet-playground] OWSProxy only — MetaMask inpage.js errors are from the browser extension, not this app.",
    );

    void (async () => {
      detachProviderListenersRef.current?.();
      detachProviderListenersRef.current = null;
      proxyRef.current?.destroy();
      proxyRef.current = null;
      container.replaceChildren();

      try {
        const proxy = await OWSProxy.create(container, WALLET_IFRAME_URL, {
          walletSizeX: WALLET_SIZE_X,
          walletSizeY: WALLET_SIZE_Y,
          presentationMode:
            mode === "design"
              ? EWalletPresentationMode.Inline
              : EWalletPresentationMode.Flyout,
          // Hosted branding (wallet.1shotapi.com) fetching localhost OID4 needs
          // Chrome Local Network Access (prompt on first Issue/Verify).
          allowLocalAccess: true,
        });
        if (cancelled) {
          proxy.destroy();
          return;
        }
        proxyRef.current = proxy;
        detachProviderListenersRef.current = attachProviderListeners(proxy);
        proxy.solana.registerSolanaWallet();

        proxy.analytics.on((event) => {
          console.info("[wallet-playground] analytics", event.name, event);
          setAnalyticsEvents((prev) =>
            [event, ...prev].slice(0, MAX_ANALYTICS_EVENTS),
          );
          trackWalletAnalyticsEvent(event, "playground");
        });

        if (lastStyleRef.current) {
          await proxy.rpc("configure", lastStyleRef.current);
        }

        if (cancelled) {
          proxy.destroy();
          proxyRef.current = null;
          return;
        }

        setReady(true);
        // OWSProxy runs prepareForRpcAccess on every RPC (including silent reads),
        // which briefly wakes the hidden iframe — not extension wallets. A future
        // ows-provider silent-method allowlist will reduce this. MetaMask inpage.js
        // console noise, if present, comes from the browser extension, not this app.
        try {
          const defaultChain = EVMChainId(
            DEFAULT_HOST_CHAIN_ID as `0x${string}`,
          );
          await proxy.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: defaultChain }],
          });
          setChainId(DEFAULT_HOST_CHAIN_ID);
          const readyMessage =
            mode === "design"
              ? `Design preview ready on ${defaultChain}. Changes apply automatically.`
              : mode === "analytics"
                ? "Live analytics — switch to Test or Credentials to generate events."
                : mode === "issue"
                  ? "Ready — send a demo KYC offer to the wallet."
                  : mode === "verify"
                    ? "Ready — request a presentation (issue a credential first if needed)."
                    : `Wallet ready on ${defaultChain}. Click Connect to link an account.`;
          reportStatus(readyMessage);
        } catch (error) {
          try {
            const connectedChain = await refreshChainFromWallet(proxy);
            const readyMessage =
              mode === "design"
                ? `Design preview ready on ${connectedChain}. Changes apply automatically.`
                : mode === "analytics"
                  ? "Live analytics — switch to Test or Credentials to generate events."
                  : mode === "issue"
                    ? "Ready — send a demo KYC offer to the wallet."
                : mode === "verify"
                  ? "Ready — request a presentation (issue a credential first if needed)."
                  : `Wallet ready on ${connectedChain}. Click Connect to link an account.`;
            reportStatus(readyMessage);
          } catch (refreshError) {
            reportStatus(
              refreshError instanceof Error
                ? refreshError.message
                : error instanceof Error
                  ? error.message
                  : "Failed to read chain id",
              true,
            );
          }
        }
      } catch (error) {
        if (cancelled) return;
        console.error("[wallet-playground] failed to start", error);
        reportStatus(
          error instanceof Error
            ? error.message
            : "Failed to connect to wallet",
          true,
        );
      }
    })();

    return () => {
      cancelled = true;
      detachProviderListenersRef.current?.();
      detachProviderListenersRef.current = null;
      proxyRef.current?.destroy();
      proxyRef.current = null;
    };
  }, [attachProviderListeners, mode, previewMount, refreshChainFromWallet, reportStatus]);

  // Keep the Show/Hide label in sync when the wallet closes itself (× / menu).
  useEffect(() => {
    if (mode === "design") {
      return;
    }
    const container = flyoutContainerRef.current;
    if (!container) {
      return;
    }

    const syncVisibility = () => {
      const width = container.offsetWidth;
      const height = container.offsetHeight;
      // Full flyout ≈ wallet size; hidden is 0×0; RPC passthrough is 1×1.
      setWalletVisible(width > 32 && height > 32);
    };

    syncVisibility();
    const observer = new ResizeObserver(syncVisibility);
    observer.observe(container);
    return () => observer.disconnect();
  }, [mode, ready]);

  const resolveAccount = async (
    proxy: OWSProxy,
  ): Promise<EVMAccountAddress> => {
    let accounts = await proxy.ethereum.request({ method: "eth_accounts" });
    if (accounts.length === 0) {
      accounts = await proxy.ethereum.request({
        method: "eth_requestAccounts",
      });
    }
    const nextAccount = accounts[0];
    if (!nextAccount) {
      throw new Error("No account returned from wallet");
    }
    setAccount(nextAccount);
    return nextAccount;
  };

  const buildSiweParams = (
    nextAccount: EVMAccountAddress,
    chainIdHex: string,
  ) => ({
    domain: window.location.host,
    address: String(nextAccount),
    uri: window.location.origin,
    chainId: Number(BigInt(chainIdHex)),
    nonce: randomSiweNonce(),
  });

  const handleSignModeChange = useCallback(
    (mode: SignMode) => {
      if (ChainUtils.isSolanaChainId(chainId) && mode === "typedData") {
        return;
      }
      setSignMode(mode);
      if (mode === "typedData") {
        setTypedDataJson(defaultTypedDataJsonForChain(chainId));
        reportStatus("EIP-712 demo typed data loaded — click Sign to approve.");
      } else if (mode === "siwe") {
        if (ChainUtils.isSolanaChainId(chainId)) {
          reportStatus("SIWS ready — click Sign in to approve.");
          return;
        }
        const address =
          account ??
          EVMAccountAddress("0x0000000000000000000000000000000000000001");
        const params = buildSiweParams(address, chainId);
        setMessage(buildSiwePersonalMessage(params));
        reportStatus("SIWE message loaded — click Sign to approve.");
      }
    },
    [account, chainId, reportStatus],
  );

  useEffect(() => {
    setTypedDataJson((prev) => syncDemoTypedDataChainId(prev, chainId));
  }, [chainId]);

  useEffect(() => {
    if (ChainUtils.isSolanaChainId(chainId) && signMode === "typedData") {
      setSignMode("message");
    }
  }, [chainId, signMode]);

  const handleConnect = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Requesting accounts…");
    void (async () => {
      try {
        const accounts = await proxy.ethereum.request({
          method: "eth_requestAccounts",
        });
        const next = accounts[0];
        if (!next) {
          throw new Error("No account returned from wallet");
        }
        setAccount(EVMAccountAddress(getAddress(next) as `0x${string}`));
        reportStatus(`Connected as ${next}`);
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "Connect failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const getEthereumProvider = useCallback(
    () => proxyRef.current?.ethereum ?? null,
    [],
  );

  const handleChainChange = (next: string) => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    clearUsdcOutputs();
    void (async () => {
      try {
        // Custom RPC accepts EVM hex and Bitcoin `Bitcoin` / `BitcoinTestnet`
        // (EIP-1193 is hex-only).
        await proxy.rpc("switchChain", { chainId: next });
        setChainId(next);
        reportStatus(`Switched to ${next}`);
      } catch (error) {
        await refreshChainFromWallet(proxy).catch(() => undefined);
        reportStatus(
          error instanceof Error ? error.message : "Chain switch failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleRequestDelegation = (
    request:
      | IPlaygroundDelegationRequest
      | readonly IPlaygroundDelegationRequest[],
  ) => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    const requests = Array.isArray(request) ? request : [request];
    setBusy(true);
    setDelegationsOutput(null);
    reportStatus(
      requests.length === 1
        ? "Requesting EIP-7715 execution permission…"
        : `Requesting ${requests.length} EIP-7715 execution permissions…`,
    );
    void (async () => {
      try {
        proxy.showWallet();
        setWalletVisible(true);
        const nextAccount = await resolveAccount(proxy);
        const activeChain = await refreshChainFromWallet(proxy);
        if (!ChainUtils.isEVMChainId(activeChain)) {
          throw new Error(
            `EIP-7715 grants require an EVM chain (got ${activeChain}). Switch chain first.`,
          );
        }
        const responses = await proxy.ethereum.request({
          method: "wallet_requestExecutionPermissions",
          params: requests.map((entry) => ({
            ...entry,
            chainId: activeChain,
            from: nextAccount,
          })),
        });
        const list = (Array.isArray(responses) ? responses : []).filter(
          isSessionExecutionPermission,
        );
        if (list.length === 0) {
          throw new Error("No valid permissions in wallet response.");
        }
        const next: SessionGrant[] = list.map((response) => {
          grantSeqRef.current += 1;
          return {
            id: `grant-${grantSeqRef.current}`,
            response,
          };
        });
        setSessionGrants((prev) => [...next, ...prev]);
        reportStatus(
          next.length === 1
            ? "Permission granted (kept in memory)."
            : `${next.length} permissions granted (kept in memory).`,
        );
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "requestExecutionPermissions failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleCancelDelegation = (id: string) => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    const grant = sessionGrants.find((entry) => entry.id === id);
    if (!grant) {
      reportStatus("Grant not found in session memory.", true);
      return;
    }
    setBusy(true);
    setDelegationsOutput(null);
    reportStatus("Canceling EIP-7715 permission…");
    void (async () => {
      try {
        proxy.showWallet();
        setWalletVisible(true);
        await proxy.rpc("requestCancelDelegations", {
          permissionContexts: [grant.response.context],
        });
        setSessionGrants((prev) => prev.filter((entry) => entry.id !== id));
        reportStatus("Permission canceled on-chain and removed from memory.");
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "requestCancelDelegations failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleGetGrantedPermissions = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Fetching granted execution permissions…");
    void (async () => {
      try {
        const result = await proxy.ethereum.request({
          method: "wallet_getGrantedExecutionPermissions",
        });
        setDelegationsOutput(JSON.stringify(result, null, 2));
        reportStatus(
          Array.isArray(result)
            ? `${result.length} granted permission(s) from vault.`
            : "Granted permissions loaded.",
        );
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "getGrantedExecutionPermissions failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleSolanaSignAndSend = () => {
    if (!proxyRef.current || !ChainUtils.isSolanaChainId(chainId)) return;
    setBusy(true);
    setSignature(null);
    setTxHash(null);
    reportStatus("Building Solana transfer via Wallet Standard…");
    void (async () => {
      try {
        const accountInfo = await ensureOwsSolanaConnected();
        const wire = await buildDemoSolTransferWire({
          chainId: chainId as SolanaChainId,
          from: accountInfo.address,
        });
        reportStatus(
          `Approve sign & send (${DEMO_SOL_TRANSFER_LAMPORTS} lamports to self)…`,
        );
        const nextSignature = await standardSignAndSendDemo({
          chainId: chainId as SolanaChainId,
          accountAddress: accountInfo.address,
          wireTransaction: wire,
        });
        setSignature(nextSignature);
        setTxHash(nextSignature);
        reportStatus(`Solana transaction submitted: ${nextSignature}`);
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "Solana signAndSendTransaction failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleSolanaSignTransaction = () => {
    if (!proxyRef.current || !ChainUtils.isSolanaChainId(chainId)) return;
    setBusy(true);
    setSignature(null);
    reportStatus("Building Solana transfer for signTransaction…");
    void (async () => {
      try {
        const accountInfo = await ensureOwsSolanaConnected();
        const wire = await buildDemoSolTransferWire({
          chainId: chainId as SolanaChainId,
          from: accountInfo.address,
        });
        reportStatus("Approve sign transaction (no submit)…");
        const signedWireBase64 = await standardSignTransactionDemo({
          accountAddress: accountInfo.address,
          wireTransaction: wire,
        });
        setSignature(signedWireBase64);
        reportStatus(
          "Solana transaction signed (Host holds wire; not submitted)",
        );
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "Solana signTransaction failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleSign = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;

    if (ChainUtils.isSolanaChainId(chainId) && signMode === "siwe") {
      setBusy(true);
      setSignature(null);
      reportStatus("Requesting Solana sign-in (SIWS)…");
      void (async () => {
        try {
          const result = await proxy.solana.signIn({
            domain: DomainString(window.location.host),
            uri: UriString(window.location.origin),
            chainId: chainId as SolanaChainId,
            nonce: randomSiweNonce(),
            statement: "Sign in with Solana to the host playground.",
          });
          setSignature(
            `${result.account}\n${String(result.signature)}`,
          );
          reportStatus(`SIWS signed as ${result.account}`);
        } catch (error) {
          reportStatus(
            error instanceof Error ? error.message : "SIWS failed",
            true,
          );
        } finally {
          setBusy(false);
        }
      })();
      return;
    }

    if (signMode === "message" || signMode === "siwe") {
      const trimmed = message.trim();
      if (!trimmed) {
        reportStatus("Enter a message to sign.", true);
        return;
      }

      setBusy(true);
      setSignature(null);

      if (ChainUtils.isSolanaChainId(chainId)) {
        reportStatus("Calling proxy.solana.signMessage…");
        void (async () => {
          try {
            const bytes = new TextEncoder().encode(trimmed);
            const result = await proxy.solana.signMessage({
              messages: [ConversionUtils.bytesToBase64(bytes)],
            });
            setSignature(result.signatures.join("\n"));
            reportStatus("Solana message signed");
          } catch (error) {
            reportStatus(
              error instanceof Error
                ? error.message
                : "Solana signMessage failed",
              true,
            );
          } finally {
            setBusy(false);
          }
        })();
        return;
      }

      reportStatus("Requesting accounts…");

      void (async () => {
        try {
          const account = await resolveAccount(proxy);
          reportStatus("Approve the passkey prompt to sign…");
          const nextSignature = await proxy.ethereum.request({
            method: "personal_sign",
            params: [trimmed, account],
          });
          setSignature(nextSignature);
          reportStatus(`Signed as ${account}`);
        } catch (error) {
          reportStatus(
            error instanceof Error ? error.message : "Signing failed",
            true,
          );
        } finally {
          setBusy(false);
        }
      })();
      return;
    }

    let typedData: Record<string, unknown>;
    try {
      typedData = parseTypedDataJson(typedDataJson);
    } catch (error) {
      reportStatus(
        error instanceof Error ? error.message : "Invalid typed data JSON.",
        true,
      );
      return;
    }

    setBusy(true);
    setSignature(null);
    reportStatus("Requesting accounts…");

    void (async () => {
      try {
        const account = await resolveAccount(proxy);
        reportStatus("Approve the passkey prompt to sign…");
        const nextSignature = await proxy.ethereum.request({
          method: "eth_signTypedData_v4",
          params: [account, typedData],
        });
        setSignature(nextSignature);
        reportStatus(`Signed as ${account}`);
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "Signing failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleSendTransfer = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    const meta = hostChainMeta(chainId);
    const listed = transferTokens.find(
      (entry) =>
        transferTokenAddress &&
        getAddress(entry.address) === getAddress(transferTokenAddress),
    );
    if (!transferTokenAddress || !listed) {
      reportStatus("Select a relayer payment token.", true);
      clearUsdcOutputs();
      return;
    }
    if (transferRows.length === 0 || transferRows.length > MAX_TRANSFER_CALLS) {
      reportStatus(
        `A batch can include at most ${MAX_TRANSFER_CALLS} transfers.`,
        true,
      );
      clearUsdcOutputs();
      return;
    }

    const decimals = tokenDecimals(listed.decimals);
    const parsed: { to: Address; amount: bigint }[] = [];
    for (const row of transferRows) {
      const destinationRaw = row.destination.trim();
      if (!isAddress(destinationRaw)) {
        reportStatus("Enter a valid destination address.", true);
        clearUsdcOutputs();
        return;
      }
      const amount = parseTransferAmount(row.amount, decimals);
      if (amount == null) {
        reportStatus("Enter a valid token amount.", true);
        clearUsdcOutputs();
        return;
      }
      parsed.push({ to: getAddress(destinationRaw) as Address, amount });
    }

    setBusy(true);
    clearUsdcOutputs();
    const symbol = listed.symbol ?? "token";
    const batch = parsed.length > 1;
    reportStatus(
      batch
        ? `Preparing ${parsed.length} ${symbol} transfers…`
        : `Preparing ${symbol} transfer…`,
    );

    void (async () => {
      try {
        const account = await resolveAccount(proxy);
        const token = getAddress(transferTokenAddress) as Address;

        if (!batch) {
          const only = parsed[0];
          if (!only) return;
          const data = encodeFunctionData({
            abi: erc20Abi,
            functionName: "transfer",
            args: [only.to, only.amount],
          }) as Hex;
          const activeChainId = EVMChainId(chainId as `0x${string}`);

          reportStatus("Approve the transaction in the wallet…");
          const hash = (await proxy.ethereum.request({
            method: "eth_sendTransaction",
            params: [
              {
                from: account,
                to: EVMAccountAddress(token),
                data: HexString(data),
                value: HexString("0x0"),
                chainId: activeChainId,
              },
            ],
          })) as EVMTransactionHash;

          setUsdcOutput(`Transaction hash:\n${hash}`);
          setTxHash(hash);
          if (meta?.blockExplorerUrl) {
            setTxExplorerUrl(`${meta.blockExplorerUrl}/tx/${hash}`);
          }
          reportStatus(`${symbol} sent. Hash ${hash}`);
          await refreshTransferBalance();
          return;
        }

        const callsChainId = EVMChainId(`0x${BigInt(chainId).toString(16)}`);
        reportStatus("Approve the batch in the wallet…");
        const sent = (await proxy.ethereum.request({
          method: "wallet_sendCalls",
          params: [
            {
              version: "2.0.0",
              from: account,
              chainId: callsChainId,
              atomicRequired: false,
              calls: parsed.map((call) => ({
                to: EVMAccountAddress(token),
                data: HexString(
                  encodeFunctionData({
                    abi: erc20Abi,
                    functionName: "transfer",
                    args: [call.to, call.amount],
                  }),
                ),
                value: HexString("0x0"),
              })),
            },
          ],
        })) as { id: string };

        setUsdcOutput(`Bundle id:\n${sent.id}\n\nWaiting for status…`);
        reportStatus(`Batch accepted. Id ${sent.id}`);

        let last = "";
        for (let attempt = 0; attempt < 20; attempt += 1) {
          const callsStatus = await proxy.ethereum.request({
            method: "wallet_getCallsStatus",
            params: [sent.id],
          });
          last = JSON.stringify(callsStatus, null, 2);
          setUsdcOutput(`Bundle id:\n${sent.id}\n\n${last}`);
          const code = callsStatusCode(callsStatus);
          if (code === 200 || code === 400 || code === 500) {
            const hash = callsReceiptHash(callsStatus);
            if (hash) {
              setTxHash(hash);
              if (meta?.blockExplorerUrl) {
                setTxExplorerUrl(`${meta.blockExplorerUrl}/tx/${hash}`);
              }
            }
            if (code === 200) {
              await refreshTransferBalance();
            }
            reportStatus(`Batch status ${code}`, code !== 200);
            return;
          }
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }
        reportStatus("Batch still pending. Poll wallet_getCallsStatus again.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "Failed to send token",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleToggleWallet = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;

    if (walletVisible) {
      proxy.hideWallet();
      setWalletVisible(false);
      reportStatus("Wallet panel hidden.");
      return;
    }

    proxy.showWallet();
    setWalletVisible(true);
    reportStatus(
      "Wallet panel shown. Use Hide Wallet or the wallet menu to close.",
    );
  };

  const handleApplyStyle = useCallback(
    async (options: Record<string, unknown>) => {
      lastStyleRef.current = options;
      const proxy = proxyRef.current;
      if (!proxy) {
        throw new Error("Wallet not connected");
      }
      await proxy.rpc("configure", options);
    },
    [],
  );

  const handleFocusUsdcArc = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Focusing wallet on Arc USDC…");
    void (async () => {
      try {
        await proxy.rpc("focusWallet", {
          chainId: FOCUS_USDC_ARC.chainId,
          assetAddress: FOCUS_USDC_ARC.assetAddress,
        });
        setChainId(FOCUS_USDC_ARC.chainId);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Wallet focused on USDC (Arc).");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "focusWallet failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleFocusUsdtBase = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Focusing wallet on Base USDT…");
    void (async () => {
      try {
        await proxy.rpc("focusWallet", {
          chainId: FOCUS_USDT_BASE.chainId,
          assetAddress: FOCUS_USDT_BASE.assetAddress,
        });
        setChainId(FOCUS_USDT_BASE.chainId);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Wallet focused on Tether (Base).");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "focusWallet failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleFocusUsdcEthereum = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Focusing wallet on Ethereum USDC…");
    void (async () => {
      try {
        await proxy.rpc("focusWallet", {
          chainId: ADD_ASSET_USDC_ETHEREUM.chainId,
          assetAddress: ADD_ASSET_USDC_ETHEREUM.assetAddress,
        });
        setChainId(ADD_ASSET_USDC_ETHEREUM.chainId);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Wallet focused on Ethereum USDC.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "focusWallet failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleFocusUsdtEthereum = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Focusing wallet on Ethereum USDT…");
    void (async () => {
      try {
        await proxy.rpc("focusWallet", {
          chainId: ADD_ASSET_USDT_ETHEREUM.chainId,
          assetAddress: ADD_ASSET_USDT_ETHEREUM.assetAddress,
        });
        setChainId(ADD_ASSET_USDT_ETHEREUM.chainId);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Wallet focused on Ethereum USDT.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "focusWallet failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleFocusUsdgRobinhood = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Focusing wallet on Robinhood USDG…");
    void (async () => {
      try {
        await proxy.rpc("focusWallet", {
          chainId: ADD_ASSET_USDG_ROBINHOOD.chainId,
          assetAddress: ADD_ASSET_USDG_ROBINHOOD.assetAddress,
        });
        setChainId(ADD_ASSET_USDG_ROBINHOOD.chainId);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Wallet focused on Robinhood USDG.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "focusWallet failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleFocusMusdEthereum = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Focusing wallet on Ethereum mUSD…");
    void (async () => {
      try {
        await proxy.rpc("focusWallet", {
          chainId: ADD_ASSET_MUSD_ETHEREUM.chainId,
          assetAddress: ADD_ASSET_MUSD_ETHEREUM.assetAddress,
        });
        setChainId(ADD_ASSET_MUSD_ETHEREUM.chainId);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Wallet focused on Ethereum mUSD.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "focusWallet failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleUnfocusWallet = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Restoring general wallet mode…");
    void (async () => {
      try {
        await proxy.rpc("unfocusWallet");
        reportStatus("Wallet restored to general mode.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "unfocusWallet failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleAddAsset = (params: {
    chainId: string;
    assetAddress: string;
    iconUrl?: string;
  }) => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    const iconHint = params.iconUrl ? " (with icon)" : "";
    reportStatus(`Requesting addAsset${iconHint}…`);
    void (async () => {
      try {
        await proxy.rpc("addAsset", {
          chainId: params.chainId,
          assetAddress: params.assetAddress,
          ...(params.iconUrl ? { iconUrl: params.iconUrl } : {}),
        });
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Asset added to tracked assets.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "addAsset failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleSwapDestinationReceived = async (params: {
    chainId: string;
    assetAddress: string;
    iconUrl?: string;
  }): Promise<boolean> => {
    const proxy = proxyRef.current;
    if (!proxy) return false;
    try {
      await proxy.rpc("addAsset", {
        chainId: params.chainId,
        assetAddress: params.assetAddress,
        ...(params.iconUrl ? { iconUrl: params.iconUrl } : {}),
      });
      proxy.showWallet();
      setWalletVisible(true);
      reportStatus("Asset added to tracked assets.");
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (/reject/i.test(message)) return false;
      reportStatus(message || "Could not add the swapped asset.", true);
      return false;
    }
  };

  const handleOnramp = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    if (!chainId.startsWith("0x")) {
      reportStatus("Onramp requires an EVM chain — pick one in Select chain.", true);
      return;
    }
    setBusy(true);
    reportStatus("Opening onramp…");
    void (async () => {
      try {
        await proxy.rpc("onramp", {
          chainId: chainIdToNumber(chainId),
        });
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Onramp closed.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "onramp failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleBridge = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    const trimmedAmount = bridgeAmount.trim();
    const params: Record<string, string | number> = {};
    if (trimmedAmount) params.amount = trimmedAmount;
    if (bridgeSourceChainId !== BRIDGE_SESSION_SOURCE) {
      params.sourceChainId = bridgeChainParam(bridgeSourceChainId);
    }
    if (bridgeDestinationChainId) {
      params.destinationChainId = bridgeChainParam(bridgeDestinationChainId);
    }
    if (bridgeSpeed) {
      params.speed = bridgeSpeed;
    }
    const paramSummary = Object.keys(params).length
      ? ` (${Object.entries(params)
          .map(([key, value]) => `${key}=${value}`)
          .join(", ")})`
      : "";
    reportStatus(`Opening CCTP bridge${paramSummary}…`);
    void (async () => {
      try {
        await proxy.rpc("bridge", params);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Bridge closed.");
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "bridge failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleSendOffer = () => {
    const proxy = proxyRef.current;
    if (!proxy || !offerUri) return;
    setBusy(true);
    setReceiptJson(null);
    reportStatus("Sending credential offer to wallet…");
    void (async () => {
      try {
        const receipt = await proxy.credentials.acceptOffer({
          credentialOfferUri: CredentialOfferUri(offerUri),
        });
        setReceiptJson(JSON.stringify(receipt, null, 2));
        reportStatus("Credential stored in wallet.");
        setStatusIsOk(true);
      } catch (error: unknown) {
        reportStatus(formatOid4NetworkError(error), true);
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleRequestPresentation = () => {
    const proxy = proxyRef.current;
    if (!proxy || !requestUri || !verifyNonce || !oid4Origin) return;
    setBusy(true);
    setVerifyValidation(null);
    setVerifyRawJson(null);
    reportStatus("Requesting credential presentation from wallet…");
    void (async () => {
      try {
        const issuerBase = playgroundIssuerBase(oid4Origin);
        const verifierBase = playgroundVerifierBase(oid4Origin);
        const demoIssuer = CredentialIssuer(issuerBase);

        const presentation = await proxy.credentials.present({
          requestUri: PresentationRequestUri(requestUri),
          acceptedIssuers: [demoIssuer],
        });

        const validation = await validateMockPresentation(
          presentation,
          {
            ...PLAYGROUND_KYC_POLICY,
            allowedIssuers: [demoIssuer],
          },
          demoIssuer,
          {
            expectedNonce: verifyNonce,
            expectedAudience: verifierBase,
            issuerPublicKeyJwk: DEMO_ISSUER_PUBLIC_JWK,
          },
        );

        setVerifyValidation(validation);
        setVerifyRawJson(JSON.stringify({ presentation, validation }, null, 2));

        if (validation.valid) {
          reportStatus(
            "Presentation verified — crypto, policy, and custody checks passed.",
          );
          setStatusIsOk(true);
        } else {
          reportStatus(
            `Presentation rejected: ${validation.reasons.join(", ") || "custody check failed"}`,
            true,
          );
        }

        // Rotate nonce/URI for the next presentation attempt.
        const nextNonce = `vp-nonce-${crypto.randomUUID()}`;
        setVerifyNonce(nextNonce);
        setRequestUri(
          `${verifierBase}/request/demo?nonce=${encodeURIComponent(nextNonce)}`,
        );
      } catch (error: unknown) {
        reportStatus(formatOid4NetworkError(error), true);
      } finally {
        setBusy(false);
      }
    })();
  };

  const walletActionProps = {
    ready,
    busy,
    account,
    chainId,
    message,
    signMode,
    typedDataJson,
    transferRows,
    transferTokens,
    transferTokenAddress,
    transferTokensLoading,
    transferTokensError,
    transferBalance,
    transferBalanceLoading,
    transferBalanceError,
    status,
    statusIsError,
    signature,
    usdcOutput,
    txHash,
    txExplorerUrl,
    onChainChange: handleChainChange,
    onMessageChange: setMessage,
    onSignModeChange: handleSignModeChange,
    onTypedDataJsonChange: setTypedDataJson,
    onTransferRowsChange: setTransferRows,
    onTransferTokenChange: setTransferTokenAddress,
    onSendTransfer: handleSendTransfer,
    onConnect: handleConnect,
    onSign: handleSign,
    onSolanaSignAndSend: handleSolanaSignAndSend,
    onSolanaSignTransaction: handleSolanaSignTransaction,
    walletVisible,
    onToggleWallet: handleToggleWallet,
    onFocusUsdcArc: handleFocusUsdcArc,
    onFocusUsdtBase: handleFocusUsdtBase,
    onFocusUsdcEthereum: handleFocusUsdcEthereum,
    onFocusUsdtEthereum: handleFocusUsdtEthereum,
    onFocusUsdgRobinhood: handleFocusUsdgRobinhood,
    onFocusMusdEthereum: handleFocusMusdEthereum,
    onUnfocusWallet: handleUnfocusWallet,
    onAddAsset: handleAddAsset,
    onOnramp: handleOnramp,
    onBridge: handleBridge,
    bridgeSourceChainId,
    bridgeDestinationChainId,
    bridgeAmount,
    bridgeSpeed,
    onBridgeSourceChange: setBridgeSourceChainId,
    onBridgeDestinationChange: setBridgeDestinationChainId,
    onBridgeAmountChange: setBridgeAmount,
    onBridgeSpeedChange: setBridgeSpeed,
    sessionGrants: sessionGrants.map((grant) => ({
      id: grant.id,
      summary: grantSummary(grant.response),
      json: JSON.stringify(grant.response, null, 2),
    })),
    delegationsOutput,
    delegationDelegateAddress,
    delegationDelegateLoading,
    delegationDelegateError,
    onDelegationDelegateChange: setDelegationDelegateAddress,
    onRequestDelegation: handleRequestDelegation,
    onCancelDelegation: handleCancelDelegation,
    onGetGrantedPermissions: handleGetGrantedPermissions,
    getEthereumProvider,
    onSwapDestinationReceived: handleSwapDestinationReceived,
  };

  return (
    <div className="playground-root flex min-h-0 flex-1 flex-col">
    <TooltipProvider>
      <SidebarProvider defaultOpen>
        <AppSidebar mode={mode} onModeChange={setMode} />
        <SidebarInset className="bg-muted flex min-h-svh flex-col">
          <AppHeader />
          {mode === "test" ? (
            <TestPanel
              {...walletActionProps}
              activeSection={testSection}
              onSectionChange={setTestSection}
            />
          ) : mode === "design" ? (
            <DesignPanel
              ready={ready}
              form={styleForm}
              onFormChange={setStyleForm}
              configuratorTab={styleConfiguratorTab}
              onConfiguratorTabChange={setStyleConfiguratorTab}
              onApplyStyle={handleApplyStyle}
              previewMountRef={setPreviewMount}
            />
          ) : mode === "analytics" ? (
            <div className="flex w-full flex-1 flex-col md:mx-auto md:max-w-2xl md:p-6">
              <AnalyticsPanel
                events={analyticsEvents}
                onClear={() => setAnalyticsEvents([])}
              />
            </div>
          ) : mode === "issue" ? (
            <IssuerPanel
              ready={ready}
              busy={busy}
              offerUri={offerUri}
              status={status}
              statusIsError={statusIsError}
              receiptJson={receiptJson}
              walletVisible={walletVisible}
              loopbackOid4={loopbackOid4}
              onSendOffer={handleSendOffer}
              onToggleWallet={handleToggleWallet}
            />
          ) : (
            <VerifierPanel
              ready={ready}
              busy={busy}
              requestUri={requestUri}
              status={status}
              statusIsError={statusIsError}
              statusIsOk={statusIsOk}
              validation={verifyValidation}
              rawJson={verifyRawJson}
              walletVisible={walletVisible}
              loopbackOid4={loopbackOid4}
              onRequestPresentation={handleRequestPresentation}
              onToggleWallet={handleToggleWallet}
            />
          )}
          <div className="mt-auto hidden md:block">
            <Footer />
          </div>
        </SidebarInset>
        {/* Flyout create() target — never reparented; non-design modes. */}
        {/* DisplayHostHandler owns inert/aria-hidden while collapsed */}
        <div ref={flyoutContainerRef} />
      </SidebarProvider>
    </TooltipProvider>
    </div>
  );
}
