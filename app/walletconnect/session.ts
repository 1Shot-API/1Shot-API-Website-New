import type { OWSProxy } from "@1shotapi/ows-provider";
import {
  Base64String,
  BitcoinChainId,
  EVMChainId,
  SolanaChainId,
} from "@1shotapi/ows-types";
import { WalletKit, type WalletKitTypes } from "@reown/walletkit";
import { Core } from "@walletconnect/core";
import { buildApprovedNamespaces, buildAuthObject, getSdkError, populateAuthPayload } from "@walletconnect/utils";

import { SITE_URL } from "../lib/site";

import { appDisplayName } from "./appName";
import {
  proposalNamespaceRequest,
  walletBitcoinChain,
} from "./bitcoin";
import {
  EIP155_METHODS,
  SUPPORTED_EIP155_CHAIN_IDS,
  supportedBitcoinNamespace,
  supportedEip155Namespace,
  supportedSolanaNamespace,
} from "./chains";
import type { WalletConnectLaunch } from "./link";
import {
  claimDelayMs,
  followDelayMs,
  isExpired,
  isOpensTabsKey,
  isQuietMethod,
  isTerminalCallsStatus,
  keepsRequestTabOpen,
  originOf,
  shouldHandle,
  trackCallsPending,
  type RequestClaims,
  type RequestLock,
  type WalletConnectTabMode,
} from "./requestClaims";
import {
  requiredString,
  requiredStringArray,
  signedTransactionBase64,
  solanaRequestBody,
  walletMessageFromBase58,
  walletSolanaChain,
  walletTransactionMessage,
} from "./solana";
import type {
  ConsentProposal,
  ConsentRequest,
  SessionSummary,
  WalletConnectActions,
  WalletConnectHandlers,
} from "./types";
import { verifyState, type VerifyContext } from "./verify";

type IncomingRequest = {
  id: number;
  topic: string;
  method: string;
  params: unknown;
  chainId: string;
  expiryTimestamp?: number;
  verifyContext: VerifyContext;
};

type RequestOutcome =
  | { kind: "answered"; result: unknown }
  | { kind: "declined" }
  | { kind: "failed"; message: string; returnAnyway: boolean };

/** How a request tab continues after answering one request. */
type RequestTabResult = "done" | "stay";

/** Sign-client engine method missing from its public `IEngine` typing. */
type PendingRequestEngine = {
  deletePendingSessionRequest(
    id: number,
    reason: { message: string; code: number },
    expirerHasDeleted?: boolean,
  ): Promise<void>;
};

type PeerMetadata = {
  name: string;
  url: string;
  redirect?: { native?: string; universal?: string };
};

function nameOf(metadata: { name?: string; url?: string } | undefined): string {
  return appDisplayName(metadata?.name, metadata?.url);
}

function isUserRejected(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { code?: number; name?: string; message?: string };
  if (err.code === 4001) return true;
  const hay = `${err.name ?? ""} ${err.message ?? ""}`.toLowerCase();
  return hay.includes("rejected") || hay.includes("denied");
}

function normalizeRequestParams(params: unknown): unknown[] | undefined {
  if (params == null) return undefined;
  if (Array.isArray(params)) return params;
  return [params];
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : "WalletConnect request failed";
}

function sdkErrorForFailure(error: unknown) {
  const lower = messageOf(error).toLowerCase();
  if (lower.includes("chain")) return getSdkError("UNSUPPORTED_CHAINS");
  if (lower.includes("event")) return getSdkError("UNSUPPORTED_EVENTS");
  if (lower.includes("namespace")) return getSdkError("UNSUPPORTED_NAMESPACE_KEY");
  if (lower.includes("method")) return getSdkError("UNSUPPORTED_METHODS");
  return getSdkError("USER_REJECTED_METHODS");
}

function redirectTarget(metadata: PeerMetadata): string | null {
  const native = metadata.redirect?.native?.trim();
  if (native) return native;
  const universal = metadata.redirect?.universal?.trim();
  return universal || null;
}

function focusOpenerAndClose(): void {
  if (window.opener && !window.opener.closed) {
    try {
      window.opener.focus();
    } catch {
      // Cross-origin focus can throw. Closing the tab is still the return path.
    }
  }
  window.close();
}

export function returnToDapp(
  metadata: PeerMetadata,
  onStay: (target: { name: string; url: string }) => void,
): void {
  const target = redirectTarget(metadata);
  if (target) {
    window.location.assign(target);
    return;
  }
  focusOpenerAndClose();
  window.setTimeout(() => {
    if (window.closed) return;
    onStay({ name: metadata.name, url: metadata.url });
  }, 0);
}

function isEvmHexChainId(chainId: string): boolean {
  return /^0x[0-9a-fA-F]+$/.test(chainId);
}

function requiredNamespaceChains(
  params: { requiredNamespaces?: object },
  namespace: string,
): string[] {
  const required = params.requiredNamespaces as
    | Record<string, { chains?: string[] }>
    | undefined;
  const chains = required?.[namespace]?.chains;
  return Array.isArray(chains) ? chains : [];
}

function hexChainId(chainId: string): `0x${string}` {
  const decimal = chainId.startsWith("eip155:")
    ? chainId.slice("eip155:".length)
    : chainId;
  return `0x${Number(decimal).toString(16)}`;
}

function displayUrl(origin: string | undefined, metadataUrl: string): string {
  return origin || metadataUrl;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function nowSeconds(): number {
  return Math.floor(Date.now() / 1000);
}

const PENDING_POLL_MS = 500;
const PENDING_POLL_ATTEMPTS = 20;
const PENDING_SCAN_MS = 1000;
/** Let the relay finish publishing a reply before the page unloads. */
const RESPONSE_SETTLE_MS = 400;

export async function startWalletConnectSession(options: {
  proxy: OWSProxy;
  projectId: string;
  launch: WalletConnectLaunch;
  mode: WalletConnectTabMode;
  claims: RequestClaims;
  requestLock: RequestLock | null;
  handlers: WalletConnectHandlers;
}): Promise<Omit<WalletConnectActions, "mode">> {
  const { proxy, handlers, mode, claims } = options;
  const launchRequestId =
    options.launch.kind === "request" ? options.launch.requestId : null;
  const launchSessionTopic =
    options.launch.kind === "request" ? options.launch.sessionTopic : null;
  const core = new Core({ projectId: options.projectId });
  const walletKit = await WalletKit.init({
    core,
    metadata: {
      name: "1Shot Wallet",
      description: "Passkey wallet",
      url: `${SITE_URL}/walletconnect`,
      icons: [`${SITE_URL}/favicon.svg`],
    },
  });

  let lastChainId = "0x1";
  let activeProposal: WalletKitTypes.SessionProposal | null = null;
  let activeAuth: WalletKitTypes.SessionAuthenticate | null = null;
  let activeRequest: IncomingRequest | null = null;
  let resolveThreat: (() => void) | null = null;
  let inFlight = false;
  let requestLock = options.requestLock;
  const seenRequests = new Set<number>();
  let hubQueue: Promise<void> = Promise.resolve();
  let waiting = 0;
  let handlingRequest = false;
  let followTimer: number | null = null;
  let callsPending = false;

  const setWaiting = (delta: number) => {
    waiting = Math.max(0, waiting + delta);
    handlers.onWaiting(waiting);
  };

  const releaseRequestLock = () => {
    requestLock?.release();
    requestLock = null;
  };

  const publishSessions = () => {
    const sessions = Object.values(walletKit.getActiveSessions()).map(
      (session): SessionSummary => ({
        topic: session.topic,
        name: nameOf(session.peer.metadata),
        url: session.peer.metadata.url,
        opensOwnTabs: claims.topicOpensTabs(session.topic),
      }),
    );
    handlers.onSessions(sessions);
  };

  const onChainChanged = (...params: unknown[]) => {
    const next = typeof params[0] === "string" ? params[0] : "";
    if (!isEvmHexChainId(next)) return;
    lastChainId = next;
    void emitToSessions("chainChanged", next, next);
  };

  const onAccountsChanged = (...params: unknown[]) => {
    const accounts = Array.isArray(params[0]) ? params[0] : [];
    void emitToSessions("accountsChanged", lastChainId, accounts);
  };

  async function emitToSessions(
    event: "accountsChanged" | "chainChanged",
    chainIdHex: string,
    data: unknown,
  ): Promise<void> {
    const chainId = `eip155:${Number(hexChainId(chainIdHex))}`;
    await Promise.all(
      Object.values(walletKit.getActiveSessions()).map(async (session) => {
        try {
          await walletKit.emitSessionEvent({
            topic: session.topic,
            event: { name: event, data },
            chainId,
          });
        } catch (error) {
          console.warn("[walletconnect] emitSessionEvent failed", event, error);
        }
      }),
    );
  }

  function proposalConsent(
    proposal: WalletKitTypes.SessionProposal,
  ): ConsentProposal {
    const metadata = proposal.params.proposer.metadata;
    return {
      id: proposal.id,
      name: metadata.name,
      url: displayUrl(proposal.verifyContext.verified.origin, metadata.url),
      verify: verifyState(proposal.verifyContext),
    };
  }

  function requestConsent(
    request: IncomingRequest,
    metadata: PeerMetadata | undefined,
  ): ConsentRequest {
    return {
      id: request.id,
      topic: request.topic,
      method: request.method,
      name: metadata?.name ?? "App",
      url: displayUrl(request.verifyContext.verified.origin, metadata?.url ?? ""),
      verify: verifyState(request.verifyContext),
    };
  }

  function noteDeclined(metadata?: PeerMetadata) {
    if (mode === "hub") {
      handlers.onStatus(
        `You declined the request from ${nameOf(metadata)}.`,
        false,
      );
      return;
    }
    handlers.onStatus("You declined this request.", false);
    returnToDapp(
      {
        name: nameOf(metadata),
        url: metadata?.url ?? "",
        redirect: metadata?.redirect,
      },
      handlers.onReturn,
    );
  }

  function noteConnected(metadata: PeerMetadata) {
    handlers.onStatus(null);
    publishSessions();
    if (mode === "request") {
      returnToDapp({ ...metadata, name: nameOf(metadata) }, handlers.onReturn);
      return;
    }
    handlers.onStatus(`Connected to ${nameOf(metadata)}.`, false);
  }

  async function declineAuth(reason = getSdkError("USER_REJECTED")) {
    const auth = activeAuth;
    activeAuth = null;
    handlers.onProposal(null);
    if (!auth) return;
    try {
      await walletKit.rejectSessionAuthenticate({ id: auth.id, reason });
    } catch {
      // The authentication request already expired or was answered.
    }
  }

  async function approveAuthentication(auth: WalletKitTypes.SessionAuthenticate) {
    const accounts = await proxy.ethereum.request({
      method: "eth_requestAccounts",
    });
    const address = Array.isArray(accounts) ? accounts[0] : undefined;
    if (typeof address !== "string" || !address) {
      throw new Error("No account available after connect");
    }
    const payload = populateAuthPayload({
      authPayload: auth.params.authPayload,
      chains: SUPPORTED_EIP155_CHAIN_IDS.map((id) => `eip155:${id}`),
      methods: [...EIP155_METHODS],
    });
    const chain = payload.chains[0];
    if (!chain) {
      throw new Error("No supported chain in the authentication request");
    }
    const iss = `${chain}:${address}`;
    const message = walletKit.formatAuthMessage({ request: payload, iss });
    const signature = await proxy.ethereum.request({
      method: "personal_sign",
      params: [message, address],
    } as Parameters<OWSProxy["ethereum"]["request"]>[0]);
    const cacao = buildAuthObject(
      payload,
      { t: "eip191", s: String(signature) },
      iss,
    );
    const { session } = await walletKit.approveSessionAuthenticate({
      id: auth.id,
      auths: [cacao],
    });
    activeAuth = null;
    handlers.onProposal(null);
    noteConnected(session?.peer.metadata ?? auth.params.requester.metadata);
  }

  async function declineProposal(reason = getSdkError("USER_REJECTED")) {
    const proposal = activeProposal;
    activeProposal = null;
    handlers.onProposal(null);
    if (!proposal) return;
    try {
      await walletKit.rejectSession({ id: proposal.id, reason });
    } catch {
      // The proposal already expired or was answered.
    }
  }

  async function failRequest(request: IncomingRequest, error: unknown) {
    claims.markAnswered(request.id);
    const err = error as { code?: number; message?: string };
    const rejected = isUserRejected(error);
    try {
      await walletKit.respondSessionRequest({
        topic: request.topic,
        response: {
          id: request.id,
          jsonrpc: "2.0",
          error: {
            code: rejected ? 4001 : typeof err.code === "number" ? err.code : 5000,
            message: rejected ? "User rejected." : messageOf(error),
          },
        },
      });
    } catch {
      // The dapp already gave up on this request.
    }
  }

  async function fulfillSolanaRequest(request: IncomingRequest): Promise<unknown> {
    const walletChain = walletSolanaChain(request.chainId);
    if (!walletChain) {
      throw new Error(`Unsupported Solana chain ${request.chainId}`);
    }
    await proxy.rpc("switchChain", { chainId: walletChain });
    const body = solanaRequestBody(request.params);
    const account = await proxy.solana.getAccountAddress();

    if (request.method === "solana_signMessage") {
      const signed = await proxy.solana.signMessage({
        messages: [Base64String(walletMessageFromBase58(requiredString(body, "message")))],
      });
      const signature = signed.signatures[0];
      if (!signature) throw new Error("Solana message signature missing");
      return { signature };
    }

    if (request.method === "solana_signTransaction") {
      const transaction = requiredString(body, "transaction");
      const signed = await proxy.solana.signTransaction({
        transactions: [Base64String(walletTransactionMessage(transaction))],
      });
      const signature = signed.signatures[0];
      if (!signature) throw new Error("Solana transaction signature missing");
      return {
        signature,
        transaction: signedTransactionBase64({
          transaction,
          signer: typeof body.pubkey === "string" ? body.pubkey : account,
          signature,
        }),
      };
    }

    if (request.method === "solana_signAllTransactions") {
      const transactions = requiredStringArray(body, "transactions");
      const signer = typeof body.pubkey === "string" ? body.pubkey : account;
      const signed = await proxy.solana.signTransaction({
        transactions: transactions.map((transaction) =>
          Base64String(walletTransactionMessage(transaction)),
        ),
      });
      if (signed.signatures.length !== transactions.length) {
        throw new Error("Solana signature count does not match the transactions");
      }
      return {
        transactions: transactions.map((transaction, index) =>
          signedTransactionBase64({
            transaction,
            signer,
            signature: signed.signatures[index]!,
          }),
        ),
      };
    }

    if (request.method === "solana_signAndSendTransaction") {
      const sent = await proxy.solana.signAndSendTransaction({
        transaction: Base64String(
          walletTransactionMessage(requiredString(body, "transaction")),
        ),
        chainId: SolanaChainId(walletChain),
      });
      return { signature: sent.signature };
    }

    throw new Error(`Unsupported Solana method ${request.method}`);
  }

  async function fulfillBitcoinRequest(request: IncomingRequest): Promise<unknown> {
    const walletChain = walletBitcoinChain(request.chainId);
    if (!walletChain) {
      throw new Error(`Unsupported Bitcoin chain ${request.chainId}`);
    }
    await proxy.rpc("switchChain", { chainId: walletChain });
    const body = solanaRequestBody(request.params);
    if (request.method === "getAccountAddresses") {
      return proxy.bitcoin.getAccountAddresses({ chainId: walletChain });
    }
    if (
      request.method === "signPsbt" ||
      request.method === "signMessage" ||
      request.method === "sendTransfer"
    ) {
      return proxy.rpc(`bitcoin.${request.method}`, {
        ...body,
        chainId: walletChain,
      });
    }
    throw new Error(`Unsupported Bitcoin method ${request.method}`);
  }

  async function respond(request: IncomingRequest, result: unknown) {
    claims.markAnswered(request.id);
    await walletKit.respondSessionRequest({
      topic: request.topic,
      response: { id: request.id, jsonrpc: "2.0", result },
    });
  }

  async function fulfillRequest(request: IncomingRequest): Promise<unknown> {
    if (request.chainId.startsWith("bip122:")) {
      const result = await fulfillBitcoinRequest(request);
      await respond(request, result);
      return result;
    }

    if (request.chainId.startsWith("solana:")) {
      const result = await fulfillSolanaRequest(request);
      await respond(request, result);
      return result;
    }

    if (request.chainId.startsWith("eip155:")) {
      const requestedHex = hexChainId(request.chainId);
      const current = String(
        await proxy.ethereum.request({ method: "eth_chainId" }),
      );
      if (current.toLowerCase() !== requestedHex.toLowerCase()) {
        await proxy.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: EVMChainId(requestedHex) }],
        });
        lastChainId = requestedHex;
      }
    }

    const result = await proxy.ethereum.request({
      method: request.method,
      params: normalizeRequestParams(request.params),
    } as Parameters<OWSProxy["ethereum"]["request"]>[0]);

    await respond(request, result);
    return result;
  }

  function peerOf(request: IncomingRequest): PeerMetadata | undefined {
    return walletKit.getActiveSessions()[request.topic]?.peer.metadata;
  }

  /** Drive the wallet for one request and answer the dApp. Never navigates. */
  async function handleRequest(request: IncomingRequest): Promise<RequestOutcome> {
    if (verifyState(request.verifyContext) === "threat") {
      activeRequest = request;
      handlers.onStatus(null);
      handlers.onRequest(requestConsent(request, peerOf(request)));
      await new Promise<void>((resolve) => {
        resolveThreat = resolve;
      });
      return { kind: "declined" };
    }
    handlers.onStatus(null);
    try {
      const result = await fulfillRequest(request);
      return { kind: "answered", result };
    } catch (error) {
      await failRequest(request, error);
      if (isUserRejected(error)) return { kind: "declined" };
      return {
        kind: "failed",
        message: messageOf(error),
        returnAnyway: request.chainId.startsWith("bip122:"),
      };
    }
  }

  function finishRequest(
    request: IncomingRequest,
    outcome: RequestOutcome,
    quiet = false,
  ) {
    const peer = peerOf(request);
    if (outcome.kind === "declined") {
      noteDeclined(peer);
      return;
    }
    if (mode === "hub") {
      if (outcome.kind === "failed") {
        handlers.onStatus(outcome.message, true);
      } else if (!quiet) {
        handlers.onStatus(`Done. Switch back to ${nameOf(peer)}.`, false);
      }
      return;
    }
    if (outcome.kind === "failed" && !outcome.returnAnyway) {
      handlers.onStatus(outcome.message, true);
      return;
    }
    handlers.onStatus(null);
    returnToDapp(
      {
        name: nameOf(peer),
        url: peer?.url ?? "",
        redirect: peer?.redirect,
      },
      handlers.onReturn,
    );
  }

  /**
   * Remove a request from this tab's queue without answering it. Sign-client
   * emits one request at a time and only moves on after a response or an
   * expiry, so a request answered by another tab would otherwise stall this one.
   */
  async function dropPending(requestId: number, message: string) {
    const engine = walletKit.engine.signClient.engine as unknown as PendingRequestEngine;
    try {
      await engine.deletePendingSessionRequest(
        requestId,
        { message, code: 0 },
        true,
      );
    } catch {
      // Already removed.
    }
  }

  function answeredElsewhere() {
    clearFollow();
    releaseRequestLock();
    handlers.onStatus("This request was answered in another 1Shot Wallet tab.", false);
    window.close();
  }

  function clearFollow() {
    if (followTimer === null) return;
    window.clearTimeout(followTimer);
    followTimer = null;
  }

  /** Close a dApp tab that is waiting for a later request. */
  function scheduleFollow(request: IncomingRequest) {
    clearFollow();
    const peer = peerOf(request);
    followTimer = window.setTimeout(() => {
      followTimer = null;
      if (handlingRequest) return;
      returnToDapp(
        {
          name: nameOf(peer),
          url: peer?.url ?? "",
          redirect: peer?.redirect,
        },
        handlers.onReturn,
      );
    }, followDelayMs(callsPending));
  }

  function releaseRequest(request: IncomingRequest, extraLock: RequestLock | null) {
    if (request.id === launchRequestId) releaseRequestLock();
    else extraLock?.release();
  }

  async function runInRequestTab(request: IncomingRequest): Promise<RequestTabResult> {
    clearFollow();
    const openedForThis = request.id === launchRequestId;
    if (claims.wasAnswered(request.id)) {
      if (openedForThis) answeredElsewhere();
      else {
        await dropPending(request.id, "Answered in another tab");
        scheduleFollow(request);
      }
      return "done";
    }

    // The launch id is already held. Requesting it again deadlocks.
    let extraLock: RequestLock | null = null;
    if (!openedForThis) {
      extraLock = await claims.tryHold(request.id);
      if (!extraLock) {
        scheduleFollow(request);
        return "done";
      }
    }

    if (claims.wasAnswered(request.id)) {
      releaseRequest(request, extraLock);
      if (openedForThis) answeredElsewhere();
      else {
        await dropPending(request.id, "Answered in another tab");
        scheduleFollow(request);
      }
      return "done";
    }

    handlingRequest = true;
    try {
      const outcome = await handleRequest(request);
      const quiet = isQuietMethod(request.method);
      callsPending = trackCallsPending(
        callsPending,
        request.method,
        outcome.kind,
        outcome.kind === "answered" ? outcome.result : undefined,
      );
      if (
        request.method === "wallet_getCallsStatus" &&
        outcome.kind === "answered" &&
        isTerminalCallsStatus(outcome.result)
      ) {
        await delay(RESPONSE_SETTLE_MS);
        finishRequest(request, outcome, quiet);
        return "done";
      }
      if (keepsRequestTabOpen(request.method) && outcome.kind !== "declined") {
        if (outcome.kind === "failed") handlers.onStatus(outcome.message, true);
        return "stay";
      }
      if (outcome.kind === "answered") {
        await delay(RESPONSE_SETTLE_MS);
      }
      finishRequest(request, outcome, quiet);
      return "done";
    } finally {
      handlingRequest = false;
      releaseRequest(request, extraLock);
    }
  }

  function sessionOpensOwnTabs(topic: string): boolean {
    const url = walletKit.getActiveSessions()[topic]?.peer.metadata.url;
    return claims.opensOwnTabs({ topic, origin: originOf(url) });
  }

  /**
   * Claim runs outside the one-at-a-time line, so waiting on another tab's
   * lock never holds up requests from other apps.
   */
  async function claimInHub(request: IncomingRequest) {
    await delay(
      claimDelayMs(sessionOpensOwnTabs(request.topic), request.method),
    );
    const lock =
      (await claims.tryHold(request.id)) ?? (await claims.hold(request.id));
    if (claims.wasAnswered(request.id)) {
      await dropPending(request.id, "Answered in another tab");
      lock.release();
      queuePendingRequests();
      return;
    }
    hubQueue = hubQueue
      .then(() => handleInHub(request, lock))
      .catch((error: unknown) => {
        handlers.onStatus(messageOf(error), true);
      })
      .then(() => queuePendingRequests());
  }

  async function handleInHub(request: IncomingRequest, lock: RequestLock) {
    try {
      if (claims.wasAnswered(request.id)) {
        await dropPending(request.id, "Answered in another tab");
        return;
      }
      // The claim wait and the line can outlast the request.
      if (
        isExpired(request.expiryTimestamp, nowSeconds()) ||
        !walletKit.getPendingSessionRequests().some((item) => item.id === request.id)
      ) {
        await dropPending(request.id, "Request expired");
        return;
      }
      const quiet = isQuietMethod(request.method);
      if (!quiet) setWaiting(1);
      try {
        const outcome = await handleRequest(request);
        finishRequest(request, outcome, quiet);
      } finally {
        if (!quiet) setWaiting(-1);
      }
    } finally {
      lock.release();
    }
  }

  /** Requests WalletConnect already holds for this tab but has not emitted. */
  function queuePendingRequests() {
    for (const pending of walletKit.getPendingSessionRequests()) {
      acceptRequest(fromPending(pending));
    }
  }

  let requestQueue: Promise<void> = Promise.resolve();

  function acceptRequest(request: IncomingRequest) {
    if (
      !shouldHandle(
        mode,
        { requestId: launchRequestId, sessionTopic: launchSessionTopic },
        request,
      )
    ) {
      return;
    }
    if (seenRequests.has(request.id)) return;
    seenRequests.add(request.id);

    if (isExpired(request.expiryTimestamp, nowSeconds())) {
      void dropPending(request.id, "Request expired");
      handlers.onStatus(
        `An earlier request from ${nameOf(peerOf(request))} expired.`,
        false,
      );
      if (mode === "request") {
        if (request.id === launchRequestId) releaseRequestLock();
        scheduleFollow(request);
      }
      return;
    }

    if (mode === "request") {
      requestQueue = requestQueue
        .then(async () => {
          const result = await runInRequestTab(request);
          if (result === "done") return;
          const queued = seenRequests.size;
          queuePendingRequests();
          if (seenRequests.size === queued) scheduleFollow(request);
        })
        .catch((error: unknown) => {
          handlers.onStatus(messageOf(error), true);
        });
      return;
    }
    void claimInHub(request).catch((error: unknown) => {
      handlers.onStatus(messageOf(error), true);
    });
  }

  function fromEvent(event: WalletKitTypes.SessionRequest): IncomingRequest {
    return {
      id: event.id,
      topic: event.topic,
      method: event.params.request.method,
      params: event.params.request.params,
      chainId: event.params.chainId,
      expiryTimestamp: event.params.request.expiryTimestamp,
      verifyContext: event.verifyContext,
    };
  }

  function fromPending(
    pending: ReturnType<typeof walletKit.getPendingSessionRequests>[number],
  ): IncomingRequest {
    return {
      id: pending.id,
      topic: pending.topic,
      method: pending.params.request.method,
      params: pending.params.request.params,
      chainId: pending.params.chainId,
      expiryTimestamp: pending.params.request.expiryTimestamp,
      verifyContext: pending.verifyContext,
    };
  }

  const onAuthenticate = (event: WalletKitTypes.SessionAuthenticate) => {
    activeAuth = event;
    activeProposal = null;
    const metadata = event.params.requester.metadata;
    handlers.onStatus(null);
    handlers.onProposal({
      id: event.id,
      name: metadata.name,
      url: displayUrl(event.verifyContext.verified.origin, metadata.url),
      verify: verifyState(event.verifyContext),
    });
  };

  const onProposal = (proposal: WalletKitTypes.SessionProposal) => {
    activeProposal = proposal;
    activeAuth = null;
    handlers.onStatus(null);
    handlers.onProposal(proposalConsent(proposal));
  };

  const onSessionRequest = (event: WalletKitTypes.SessionRequest) => {
    acceptRequest(fromEvent(event));
  };

  const dismissThreat = () => {
    activeRequest = null;
    handlers.onRequest(null);
    const resolve = resolveThreat;
    resolveThreat = null;
    resolve?.();
  };

  const onSessionDelete = () => {
    publishSessions();
    if (
      activeRequest &&
      !walletKit.getActiveSessions()[activeRequest.topic]
    ) {
      dismissThreat();
    }
  };

  const onProposalExpire = (event: WalletKitTypes.ProposalExpire) => {
    if (activeProposal?.id !== event.id) return;
    activeProposal = null;
    handlers.onProposal(null);
    handlers.onStatus("The connection request expired.", true);
  };

  const onRequestExpire = (event: WalletKitTypes.SessionRequestExpire) => {
    if (activeRequest?.id !== event.id) return;
    dismissThreat();
  };

  walletKit.on("session_proposal", onProposal);
  walletKit.on("session_authenticate", onAuthenticate);
  walletKit.on("session_request", onSessionRequest);
  walletKit.on("session_delete", onSessionDelete);
  walletKit.on("proposal_expire", onProposalExpire);
  walletKit.on("session_request_expire", onRequestExpire);
  proxy.ethereum.on("chainChanged", onChainChanged);
  proxy.ethereum.on("accountsChanged", onAccountsChanged);

  try {
    lastChainId = String(await proxy.ethereum.request({ method: "eth_chainId" }));
  } catch {
    // Branding may still be locked. The next signed call reads the chain again.
  }

  const onStorage = (event: StorageEvent) => {
    if (isOpensTabsKey(event.key)) publishSessions();
  };

  /**
   * Sign-client emits the next request only after the current one is answered,
   * so a request deferred to a dApp tab would hide everything queued behind it.
   * Both tab modes scan, and a request tab also scans when it becomes visible:
   * Chrome suspends the relay socket in a background tab, so a status poll can
   * sit queued until the page wakes.
   */
  let pendingScan: number | null = null;
  const onVisible = () => {
    if (document.visibilityState === "visible") queuePendingRequests();
  };
  window.addEventListener("visibilitychange", onVisible);
  pendingScan = window.setInterval(queuePendingRequests, PENDING_SCAN_MS);
  if (mode === "hub") {
    window.addEventListener("storage", onStorage);
  } else if (options.launch.kind === "request") {
    const url =
      walletKit.getActiveSessions()[options.launch.sessionTopic]?.peer.metadata.url;
    const origin = originOf(url);
    if (origin) claims.markOriginOpensTabs(origin);
  }

  publishSessions();

  if (options.launch.kind === "pair") {
    void pair(options.launch.uri);
  } else if (options.launch.kind === "request") {
    void openPending(options.launch.requestId, options.launch.sessionTopic);
  } else if (options.launch.kind === "invalid") {
    handlers.onStatus(options.launch.message, true);
  }

  async function pair(uri: string) {
    try {
      handlers.onStatus("Connecting to the app…", false);
      await walletKit.pair({ uri });
    } catch (error) {
      handlers.onStatus(messageOf(error), true);
    }
  }

  /** The request can reach this tab after it loads, so look for it a while. */
  async function openPending(requestId: number, sessionTopic: string) {
    for (let attempt = 0; attempt < PENDING_POLL_ATTEMPTS; attempt += 1) {
      if (seenRequests.has(requestId)) return;
      if (claims.wasAnswered(requestId)) {
        answeredElsewhere();
        return;
      }
      const pending = walletKit.getPendingSessionRequests().find((item) => {
        return item.id === requestId && item.topic === sessionTopic;
      });
      if (pending) {
        acceptRequest(fromPending(pending));
        return;
      }
      await delay(PENDING_POLL_MS);
    }
    if (seenRequests.has(requestId)) return;
    releaseRequestLock();
    handlers.onStatus("That WalletConnect request is no longer pending.", true);
  }

  return {
    async approveProposal() {
      if (inFlight) return;
      if (activeAuth) {
        if (verifyState(activeAuth.verifyContext) === "threat") return;
        const auth = activeAuth;
        const metadata = auth.params.requester.metadata;
        inFlight = true;
        try {
          await approveAuthentication(auth);
        } catch (error) {
          const reason = isUserRejected(error)
            ? getSdkError("USER_REJECTED")
            : sdkErrorForFailure(error);
          await declineAuth(reason);
          if (isUserRejected(error)) {
            noteDeclined(metadata);
          } else {
            handlers.onStatus(messageOf(error), true);
          }
        } finally {
          inFlight = false;
        }
        return;
      }
      const proposal = activeProposal;
      if (!proposal) return;
      if (verifyState(proposal.verifyContext) === "threat") return;
      inFlight = true;
      try {
        const accounts = await proxy.ethereum.request({
          method: "eth_requestAccounts",
        });
        const address = Array.isArray(accounts) ? accounts[0] : undefined;
        if (typeof address !== "string" || !address) {
          throw new Error("No account available after connect");
        }
        const chainIdHex = String(
          await proxy.ethereum.request({ method: "eth_chainId" }),
        );
        lastChainId = chainIdHex;
        const supportedNamespaces: Parameters<
          typeof buildApprovedNamespaces
        >[0]["supportedNamespaces"] = {
          eip155: supportedEip155Namespace(address),
        };
        const solanaRequest = proposalNamespaceRequest(proposal.params, "solana");
        if (solanaRequest === "required") {
          const solanaAddress = await proxy.solana.getAccountAddress();
          supportedNamespaces.solana = supportedSolanaNamespace(solanaAddress);
        } else if (solanaRequest === "optional") {
          try {
            const solanaAddress = await proxy.solana.getAccountAddress();
            supportedNamespaces.solana = supportedSolanaNamespace(solanaAddress);
          } catch {
            // Optional Solana is unavailable. Approve the Ethereum session.
          }
        }
        const bitcoinRequest = proposalNamespaceRequest(proposal.params, "bip122");
        if (bitcoinRequest !== "none") {
          const readBitcoin = async (chainId: "Bitcoin" | "BitcoinTestnet") => {
            try {
              const [entry] = await proxy.bitcoin.getAccountAddresses({
                chainId: BitcoinChainId(chainId),
              });
              return entry?.address;
            } catch {
              return undefined;
            }
          };
          const mainnet = await readBitcoin("Bitcoin");
          const testnet = await readBitcoin("BitcoinTestnet");
          const bitcoinNamespace = supportedBitcoinNamespace({ mainnet, testnet });
          const requiredChains =
            bitcoinRequest === "required"
              ? requiredNamespaceChains(proposal.params, "bip122")
              : [];
          const missing = requiredChains.filter(
            (chain) => !bitcoinNamespace.chains.includes(chain),
          );
          if (
            bitcoinRequest === "required" &&
            (bitcoinNamespace.accounts.length === 0 || missing.length > 0)
          ) {
            throw new Error("No Bitcoin address available");
          }
          if (bitcoinNamespace.accounts.length > 0) {
            supportedNamespaces.bip122 = bitcoinNamespace;
          }
        }
        const namespaces = buildApprovedNamespaces({
          proposal: proposal.params,
          supportedNamespaces,
        });
        const session = await walletKit.approveSession({
          id: proposal.id,
          namespaces,
        });
        activeProposal = null;
        handlers.onProposal(null);
        noteConnected(session.peer.metadata);
      } catch (error) {
        const metadata = proposal.params.proposer.metadata;
        const reason = isUserRejected(error)
          ? getSdkError("USER_REJECTED")
          : sdkErrorForFailure(error);
        await declineProposal(reason);
        if (isUserRejected(error)) {
          noteDeclined(metadata);
        } else {
          handlers.onStatus(messageOf(error), true);
        }
      } finally {
        inFlight = false;
      }
    },
    async rejectProposal() {
      if (activeAuth) {
        const metadata = activeAuth.params.requester.metadata;
        await declineAuth();
        noteDeclined(metadata);
        return;
      }
      const metadata = activeProposal?.params.proposer.metadata;
      await declineProposal();
      noteDeclined(metadata);
    },
    async rejectRequest() {
      const request = activeRequest;
      if (!request) return;
      await failRequest(request, {
        code: 4001,
        message: "This domain is flagged as malicious.",
      });
      dismissThreat();
    },
    async disconnect(topic: string) {
      await walletKit.disconnectSession({
        topic,
        reason: getSdkError("USER_DISCONNECTED"),
      });
      publishSessions();
    },
    stop() {
      walletKit.off("session_proposal", onProposal);
      walletKit.off("session_authenticate", onAuthenticate);
      walletKit.off("session_request", onSessionRequest);
      walletKit.off("session_delete", onSessionDelete);
      walletKit.off("proposal_expire", onProposalExpire);
      walletKit.off("session_request_expire", onRequestExpire);
      proxy.ethereum.removeListener("chainChanged", onChainChanged);
      proxy.ethereum.removeListener("accountsChanged", onAccountsChanged);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("visibilitychange", onVisible);
      if (pendingScan !== null) window.clearInterval(pendingScan);
      clearFollow();
      releaseRequestLock();
    },
  };
}
