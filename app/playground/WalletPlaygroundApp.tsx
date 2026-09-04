"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EWalletPresentationMode, OWSProxy } from "@1shotapi/ows-provider";
import {
  ConversionUtils,
  CredentialIssuer,
  CredentialOfferUri,
  EVMAccountAddress,
  EVMChainId,
  HexString,
  PresentationRequestUri,
  type EVMTransactionHash,
  type IOWSAnalyticsEvent,
} from "@1shotapi/ows-types";
import {
  createPublicClient,
  custom,
  encodeFunctionData,
  erc20Abi,
  formatUnits,
  getAddress,
  isAddress,
  parseUnits,
  type Address,
  type Hex,
} from "viem";
import { AppHeader } from "./components/AppHeader";
import { AnalyticsPanel } from "./components/AnalyticsPanel";
import { AppSidebar, type HostMode } from "./components/AppSidebar";
import { DesignPanel } from "./components/DesignPanel";
import { trackWalletAnalyticsEvent } from "../lib/wallet-analytics";
import { fetchRelayerTargetAddress } from "./lib/relayerCapabilities";
import { IssuerPanel } from "./components/IssuerPanel";
import { TestPanel } from "./components/TestPanel";
import { VerifierPanel } from "./components/VerifierPanel";
import { Footer } from "../components/Footer";
import {
  ADD_ASSET_MUSD_ETHEREUM,
  ADD_ASSET_USDC_ETHEREUM,
  ADD_ASSET_USDG_ROBINHOOD,
  ADD_ASSET_USDT_ETHEREUM,
  DEFAULT_HOST_CHAIN_ID,
  FOCUS_USDC_ARC,
  FOCUS_USDT_BASE,
  HOST_CHAINS,
  hostChainMeta,
  type UsdcMode,
} from "./components/WalletActions";
import {
  buildSiwePersonalMessage,
  DEFAULT_TYPED_DATA_JSON,
  parseTypedDataJson,
  randomSiweNonce,
  type SignMode,
} from "./constants/signDemo";
import { BRIDGE_SESSION_SOURCE } from "./constants/bridgeDemo";
import {
  chainIdToNumber,
  DEMO_LIFI_DIAMOND_BASE,
  DEMO_LIFI_QUOTE_SIGNER,
  DEMO_WETH_BASE,
} from "./constants/walletCatalog";
import { SidebarInset, SidebarProvider } from "./components/ui/sidebar";
import { TooltipProvider } from "./components/ui/tooltip";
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
import { WALLET_IFRAME_URL } from "./wallet";
import { ACME_PRESET, type IStyleFormState } from "./styleForm";

const TEN_USDC_ATOMS_HEX = HexString(`0x${(10_000_000).toString(16)}`);
const BASE_CHAIN_ID = "0x2105";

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

function normalizeChainIdHex(value: string): EVMChainId {
  return EVMChainId(`0x${BigInt(value).toString(16)}`);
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

  const [mode, setMode] = useState<HostMode>("test");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [chainId, setChainId] = useState<string>(DEFAULT_HOST_CHAIN_ID);
  const [message, setMessage] = useState("Hello from 1Shot Wallet");
  const [signMode, setSignMode] = useState<SignMode>("message");
  const [typedDataJson, setTypedDataJson] = useState(DEFAULT_TYPED_DATA_JSON);
  const [usdcMode, setUsdcMode] = useState<UsdcMode>("balance");
  const [usdcDestination, setUsdcDestination] = useState("");
  const [usdcAmount, setUsdcAmount] = useState("");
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
  const [styleConfiguratorTab, setStyleConfiguratorTab] = useState("basic");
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

  const refreshChainFromWallet = useCallback(
    async (proxy: OWSProxy): Promise<EVMChainId> => {
      const next = normalizeChainIdHex(
        await proxy.ethereum.request({ method: "eth_chainId" }),
      );
      setChainId(String(next));
      return next;
    },
    [],
  );

  const attachProviderListeners = useCallback(
    (proxy: OWSProxy) => {
      const onChainChanged = (next: unknown) => {
        try {
          setChainId(String(normalizeChainIdHex(String(next))));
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
        try {
          const defaultChain = EVMChainId(
            DEFAULT_HOST_CHAIN_ID as `0x${string}`,
          );
          await proxy.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: defaultChain }],
          });
          setChainId(DEFAULT_HOST_CHAIN_ID);
          try {
            const accounts = await proxy.ethereum.request({
              method: "eth_accounts",
            });
            if (!cancelled && accounts[0]) {
              setAccount(accounts[0]);
            }
          } catch {
            // eth_accounts is best-effort; keep null until an action resolves it.
          }
          const readyMessage =
            mode === "design"
              ? `Design preview connected on ${defaultChain}. Changes apply automatically.`
              : mode === "analytics"
                ? "Live analytics — switch to Test or Credentials to generate events."
                : mode === "issue"
                  ? "Ready — send a demo KYC offer to the wallet."
                  : mode === "verify"
                    ? "Ready — request a presentation (issue a credential first if needed)."
                    : `Wallet connected on ${defaultChain}. Enter a message or typed data payload and click Sign.`;
          reportStatus(readyMessage);
        } catch (error) {
          try {
            const connectedChain = await refreshChainFromWallet(proxy);
            const readyMessage =
              mode === "design"
                ? `Design preview connected on ${connectedChain}. Changes apply automatically.`
                : mode === "analytics"
                  ? "Live analytics — switch to Test or Credentials to generate events."
                  : mode === "issue"
                    ? "Ready — send a demo KYC offer to the wallet."
                : mode === "verify"
                  ? "Ready — request a presentation (issue a credential first if needed)."
                  : `Wallet connected on ${connectedChain}. Enter a message or typed data payload and click Sign.`;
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

  const refreshConnectedAccount = useCallback(async () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    try {
      const accounts = await proxy.ethereum.request({ method: "eth_accounts" });
      const nextRaw = accounts[0];
      if (nextRaw == null || typeof nextRaw !== "string") {
        // Do not clear an existing connection — eth_accounts can briefly return
        // [] while the flyout is hiding after connect. accountsChanged owns disconnect.
        return;
      }
      const next = EVMAccountAddress(getAddress(nextRaw) as `0x${string}`);
      setAccount((prev) => {
        const prevAddr = prev ? String(prev) : null;
        const nextAddr = String(next);
        if (prevAddr === nextAddr) return prev;
        return next;
      });
    } catch {
      // eth_accounts sync is best-effort (e.g. proxy not ready yet).
    }
  }, []);

  // Sync connect state on ready. While the wallet panel is open, avoid polling
  // eth_accounts — each OWS RPC focuses the wallet iframe and steals focus from
  // host inputs (e.g. the Swaps tab). Reconcile once when the panel closes
  // (account may change without accountsChanged).
  const walletVisibleRef = useRef(walletVisible);
  useEffect(() => {
    if (!ready) return;
    void refreshConnectedAccount();
  }, [ready, refreshConnectedAccount]);

  useEffect(() => {
    const wasVisible = walletVisibleRef.current;
    walletVisibleRef.current = walletVisible;
    if (!ready || wasVisible === walletVisible) {
      return;
    }
    if (wasVisible && !walletVisible) {
      void refreshConnectedAccount();
    }
  }, [ready, walletVisible, refreshConnectedAccount]);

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
      setSignMode(mode);
      if (mode === "siwe") {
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
    const selected = EVMChainId(next as `0x${string}`);
    setBusy(true);
    clearUsdcOutputs();
    void (async () => {
      try {
        await proxy.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: selected }],
        });
        setChainId(String(selected));
        reportStatus(`Switched to ${selected}`);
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

  const handleUsdcModeChange = (next: UsdcMode) => {
    setUsdcMode(next);
    clearUsdcOutputs();
  };

  const handleRequestDelegation = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    const delegateTrimmed = delegationDelegateAddress.trim();
    if (!isAddress(delegateTrimmed)) {
      reportStatus("Enter a valid delegate address first.", true);
      return;
    }
    setBusy(true);
    setDelegationsOutput(null);
    reportStatus("Requesting EIP-7715 execution permission…");
    void (async () => {
      try {
        proxy.showWallet();
        setWalletVisible(true);
        const nextAccount = await resolveAccount(proxy);
        const activeChain = await refreshChainFromWallet(proxy);
        const meta = hostChainMeta(String(activeChain));
        if (!meta) {
          throw new Error(
            `No USDC fixture for chain ${activeChain}. Switch to a listed chain.`,
          );
        }
        const responses = await proxy.ethereum.request({
          method: "wallet_requestExecutionPermissions",
          params: [
            {
              chainId: activeChain,
              from: nextAccount,
              to: EVMAccountAddress(getAddress(delegateTrimmed)),
              permission: {
                type: "erc20-token-periodic",
                isAdjustmentAllowed: true,
                data: {
                  tokenAddress: meta.usdc,
                  periodAmount: TEN_USDC_ATOMS_HEX,
                  periodDuration: 86_400,
                },
              },
            },
          ],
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

  const handleRequestLiFiDelegation = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    const delegateTrimmed = delegationDelegateAddress.trim();
    if (!isAddress(delegateTrimmed)) {
      reportStatus("Enter a valid delegate address first.", true);
      return;
    }
    setBusy(true);
    setDelegationsOutput(null);
    reportStatus("Requesting LiFi EIP-7715 permissions (approve + swap)…");
    void (async () => {
      try {
        proxy.showWallet();
        setWalletVisible(true);
        const nextAccount = await resolveAccount(proxy);
        const activeChain = await refreshChainFromWallet(proxy);
        if (String(activeChain).toLowerCase() !== BASE_CHAIN_ID) {
          throw new Error(
            "LiFi playground grants require Base (0x2105). Switch chain first.",
          );
        }
        const meta = hostChainMeta(String(activeChain));
        if (!meta) {
          throw new Error(`No USDC fixture for chain ${activeChain}.`);
        }
        const to = EVMAccountAddress(getAddress(delegateTrimmed));
        const outputRecipient =
          ConversionUtils.addressToBytes32Hex(nextAccount);
        const outputAssetId =
          ConversionUtils.addressToBytes32Hex(DEMO_WETH_BASE);
        const responses = await proxy.ethereum.request({
          method: "wallet_requestExecutionPermissions",
          params: [
            {
              chainId: activeChain,
              from: nextAccount,
              to,
              permission: {
                type: "lifi-swap-approve",
                isAdjustmentAllowed: true,
                data: {
                  tokenAddress: meta.usdc,
                  spender: DEMO_LIFI_DIAMOND_BASE,
                },
              },
            },
            {
              chainId: activeChain,
              from: nextAccount,
              to,
              permission: {
                type: "lifi-swap-periodic",
                isAdjustmentAllowed: true,
                data: {
                  lifiDiamond: DEMO_LIFI_DIAMOND_BASE,
                  tokenAddress: meta.usdc,
                  outputAssetId,
                  outputRecipient,
                  destinationChainId: "8453",
                  quoteSigner: DEMO_LIFI_QUOTE_SIGNER,
                  periodAmount: TEN_USDC_ATOMS_HEX,
                  periodDuration: 86_400,
                  slippageBps: 50,
                },
              },
            },
          ],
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
          `${next.length} LiFi permissions granted (approve + swap; kept in memory).`,
        );
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "LiFi requestExecutionPermissions failed",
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
        await proxy.ethereum.request({
          method: "wallet_revokeExecutionPermission",
          params: [{ permissionContext: grant.response.context }],
        });
        setSessionGrants((prev) => prev.filter((entry) => entry.id !== id));
        reportStatus("Permission canceled on-chain and removed from memory.");
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "revokeExecutionPermission failed",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleGetSupportedPermissions = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Fetching supported execution permissions…");
    void (async () => {
      try {
        const result = await proxy.ethereum.request({
          method: "wallet_getSupportedExecutionPermissions",
        });
        setDelegationsOutput(JSON.stringify(result, null, 2));
        reportStatus("Supported permissions loaded.");
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "getSupportedExecutionPermissions failed",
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

  const handleSign = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;

    if (signMode === "message" || signMode === "siwe") {
      const trimmed = message.trim();
      if (!trimmed) {
        reportStatus("Enter a message to sign.", true);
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

  const handleCheckUsdcBalance = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    const meta = hostChainMeta(chainId);
    if (!meta) {
      reportStatus("USDC is not configured for this chain.", true);
      clearUsdcOutputs();
      return;
    }

    setBusy(true);
    clearUsdcOutputs();
    reportStatus("Reading USDC balance…");

    void (async () => {
      try {
        const token = getAddress(meta.usdc) as Address;
        const account = await resolveAccount(proxy);
        const owner = getAddress(account) as Address;
        const client = createPublicClient({
          transport: custom(proxy.ethereum),
        });

        const [name, symbol, balance, decimals] = await Promise.all([
          client.readContract({
            address: token,
            abi: erc20Abi,
            functionName: "name",
          }),
          client.readContract({
            address: token,
            abi: erc20Abi,
            functionName: "symbol",
          }),
          client.readContract({
            address: token,
            abi: erc20Abi,
            functionName: "balanceOf",
            args: [owner],
          }),
          client.readContract({
            address: token,
            abi: erc20Abi,
            functionName: "decimals",
          }),
        ]);

        setUsdcOutput(
          [
            `Contract: ${token}`,
            `Account:  ${owner}`,
            `Name:     ${name}`,
            `Symbol:   ${symbol}`,
            `Balance:  ${formatUnits(balance, decimals)} ${symbol}`,
            `Raw:      ${balance.toString()}`,
          ].join("\n"),
        );
        reportStatus(
          `Balance for ${symbol}: ${formatUnits(balance, decimals)}`,
        );
      } catch (error) {
        reportStatus(
          error instanceof Error
            ? error.message
            : "Failed to read USDC balance",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleSendUsdc = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    const meta = hostChainMeta(chainId);
    if (!meta) {
      reportStatus("USDC is not configured for this chain.", true);
      clearUsdcOutputs();
      return;
    }

    const destinationRaw = usdcDestination.trim();
    if (!isAddress(destinationRaw)) {
      reportStatus("Enter a valid destination address.", true);
      clearUsdcOutputs();
      return;
    }

    let amount: bigint;
    try {
      amount = parseUnits(usdcAmount.trim(), meta.stablecoinDecimals);
    } catch {
      reportStatus("Enter a valid USDC amount.", true);
      clearUsdcOutputs();
      return;
    }
    if (amount <= 0n) {
      reportStatus("Amount must be greater than zero.", true);
      clearUsdcOutputs();
      return;
    }

    setBusy(true);
    clearUsdcOutputs();
    reportStatus("Preparing USDC transfer…");

    void (async () => {
      try {
        const account = await resolveAccount(proxy);
        const to = getAddress(destinationRaw) as Address;
        const data = encodeFunctionData({
          abi: erc20Abi,
          functionName: "transfer",
          args: [to, amount],
        }) as Hex;
        const activeChainId = EVMChainId(chainId as `0x${string}`);

        reportStatus("Approve the transaction in the wallet…");
        const hash = (await proxy.ethereum.request({
          method: "eth_sendTransaction",
          params: [
            {
              from: account,
              to: EVMAccountAddress(meta.usdc as `0x${string}`),
              data: HexString(data),
              value: HexString("0x0"),
              chainId: activeChainId,
            },
          ],
        })) as EVMTransactionHash;

        setUsdcOutput(`Transaction hash:\n${hash}`);
        setTxHash(hash);
        setTxExplorerUrl(`${meta.blockExplorerUrl}/tx/${hash}`);
        reportStatus(`USDC sent. Hash ${hash}`);
      } catch (error) {
        reportStatus(
          error instanceof Error ? error.message : "Failed to send USDC",
          true,
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  const handleUsdcAction = () => {
    if (usdcMode === "send") {
      handleSendUsdc();
    } else {
      handleCheckUsdcBalance();
    }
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
    reportStatus("Focusing wallet on Arc Testnet USDC…");
    void (async () => {
      try {
        await proxy.rpc("focusWallet", {
          chainId: FOCUS_USDC_ARC.chainId,
          assetAddress: FOCUS_USDC_ARC.assetAddress,
        });
        setChainId(FOCUS_USDC_ARC.chainId);
        proxy.showWallet();
        setWalletVisible(true);
        reportStatus("Wallet focused on Arc Testnet USDC.");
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

  const handleOnramp = () => {
    const proxy = proxyRef.current;
    if (!proxy) return;
    setBusy(true);
    reportStatus("Opening onramp…");
    void (async () => {
      try {
        await proxy.rpc("onramp", {});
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
      params.sourceChainId = chainIdToNumber(bridgeSourceChainId);
    }
    if (bridgeDestinationChainId) {
      params.destinationChainId = chainIdToNumber(bridgeDestinationChainId);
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
    usdcMode,
    usdcDestination,
    usdcAmount,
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
    onUsdcModeChange: handleUsdcModeChange,
    onUsdcDestinationChange: setUsdcDestination,
    onUsdcAmountChange: setUsdcAmount,
    onConnect: handleConnect,
    onSign: handleSign,
    walletVisible,
    onToggleWallet: handleToggleWallet,
    onUsdcAction: handleUsdcAction,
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
    onRequestLiFiDelegation: handleRequestLiFiDelegation,
    onCancelDelegation: handleCancelDelegation,
    onGetSupportedPermissions: handleGetSupportedPermissions,
    onGetGrantedPermissions: handleGetGrantedPermissions,
    getEthereumProvider,
  };

  return (
    <div className="playground-root flex min-h-0 flex-1 flex-col">
    <TooltipProvider>
      <SidebarProvider defaultOpen>
        <AppSidebar mode={mode} onModeChange={setMode} />
        <SidebarInset className="bg-muted flex min-h-svh flex-col">
          <AppHeader />
          {mode === "test" ? (
            <TestPanel {...walletActionProps} />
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
