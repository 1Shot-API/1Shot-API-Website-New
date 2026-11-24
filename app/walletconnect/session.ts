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
  verifyContext: VerifyContext;
};

type PeerMetadata = {
  name: string;
  url: string;
  redirect?: { native?: string; universal?: string };
};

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

export async function startWalletConnectSession(options: {
  proxy: OWSProxy;
  projectId: string;
  launch: WalletConnectLaunch;
  handlers: WalletConnectHandlers;
}): Promise<WalletConnectActions> {
  const { proxy, handlers } = options;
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
  let inFlight = false;

  const publishSessions = () => {
    const sessions = Object.values(walletKit.getActiveSessions()).map(
      (session): SessionSummary => ({
        topic: session.topic,
        name: session.peer.metadata.name,
        url: session.peer.metadata.url,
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
    handlers.onStatus("You declined this request.", false);
    returnToDapp(
      {
        name: metadata?.name || "app",
        url: metadata?.url ?? "",
        redirect: metadata?.redirect,
      },
      handlers.onReturn,
    );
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
    handlers.onStatus(null);
    publishSessions();
    returnToDapp(
      session?.peer.metadata ?? auth.params.requester.metadata,
      handlers.onReturn,
    );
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

  async function fulfillRequest(request: IncomingRequest) {
    if (request.chainId.startsWith("bip122:")) {
      const result = await fulfillBitcoinRequest(request);
      await walletKit.respondSessionRequest({
        topic: request.topic,
        response: { id: request.id, jsonrpc: "2.0", result },
      });
      const session = walletKit.getActiveSessions()[request.topic];
      if (session) returnToDapp(session.peer.metadata, handlers.onReturn);
      return;
    }

    if (request.chainId.startsWith("solana:")) {
      const result = await fulfillSolanaRequest(request);
      await walletKit.respondSessionRequest({
        topic: request.topic,
        response: { id: request.id, jsonrpc: "2.0", result },
      });
      const session = walletKit.getActiveSessions()[request.topic];
      if (session) returnToDapp(session.peer.metadata, handlers.onReturn);
      return;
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

    await walletKit.respondSessionRequest({
      topic: request.topic,
      response: { id: request.id, jsonrpc: "2.0", result },
    });

    const session = walletKit.getActiveSessions()[request.topic];
    if (session) returnToDapp(session.peer.metadata, handlers.onReturn);
  }

  function presentRequest(request: IncomingRequest) {
    const session = walletKit.getActiveSessions()[request.topic];
    if (verifyState(request.verifyContext) === "threat") {
      activeRequest = request;
      handlers.onStatus(null);
      handlers.onRequest(requestConsent(request, session?.peer.metadata));
      return;
    }
    activeRequest = null;
    handlers.onRequest(null);
    handlers.onStatus("Confirm the request in the wallet.", false);
    void fulfillRequest(request)
      .then(() => {
        handlers.onStatus(null);
      })
      .catch(async (error: unknown) => {
        await failRequest(request, error);
        const peer = walletKit.getActiveSessions()[request.topic]?.peer.metadata;
        if (isUserRejected(error)) {
          noteDeclined(peer);
          return;
        }
        if (request.chainId.startsWith("bip122:")) {
          returnToDapp(
            {
              name: peer?.name || "app",
              url: peer?.url ?? "",
              redirect: peer?.redirect,
            },
            handlers.onReturn,
          );
          return;
        }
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
      verifyContext: event.verifyContext,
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
    presentRequest(fromEvent(event));
  };

  const onSessionDelete = () => {
    publishSessions();
    if (
      activeRequest &&
      !walletKit.getActiveSessions()[activeRequest.topic]
    ) {
      activeRequest = null;
      handlers.onRequest(null);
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
    activeRequest = null;
    handlers.onRequest(null);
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

  publishSessions();

  if (options.launch.kind === "pair") {
    void pair(options.launch.uri);
  } else if (options.launch.kind === "request") {
    openPending(options.launch.requestId, options.launch.sessionTopic);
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

  function openPending(requestId: number, sessionTopic: string) {
    const pending = walletKit.getPendingSessionRequests().find((item) => {
      return item.id === requestId && item.topic === sessionTopic;
    });
    if (!pending) {
      handlers.onStatus("That WalletConnect request is no longer pending.", true);
      return;
    }
    presentRequest({
      id: pending.id,
      topic: pending.topic,
      method: pending.params.request.method,
      params: pending.params.request.params,
      chainId: pending.params.chainId,
      verifyContext: pending.verifyContext,
    });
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
        handlers.onStatus(null);
        publishSessions();
        returnToDapp(session.peer.metadata, handlers.onReturn);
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
      const metadata = request
        ? walletKit.getActiveSessions()[request.topic]?.peer.metadata
        : undefined;
      activeRequest = null;
      handlers.onRequest(null);
      if (!request) return;
      await failRequest(request, {
        code: 4001,
        message: "This domain is flagged as malicious.",
      });
      noteDeclined(metadata);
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
    },
  };
}
