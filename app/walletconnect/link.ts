export type WalletConnectLaunch =
  | { kind: "pair"; uri: string }
  | { kind: "request"; requestId: number; sessionTopic: string }
  | { kind: "none" }
  | { kind: "invalid"; message: string };

function searchParams(search: string): URLSearchParams {
  const query = search.startsWith("?") ? search.slice(1) : search;
  return new URLSearchParams(query);
}

/** A pairing URI WalletKit can consume. Foreground-only links have no `symKey`. */
export function walletConnectPairingUri(raw: string): string | null {
  const trimmed = raw.trim();
  const decoded = trimmed.startsWith("wc:") ? trimmed : decodeWc(trimmed);
  if (!decoded) return null;
  return hasSymKey(decoded) ? decoded : null;
}

function decodeWc(raw: string): string | null {
  try {
    const decoded = decodeURIComponent(raw);
    return decoded.startsWith("wc:") ? decoded : null;
  } catch {
    return null;
  }
}

function hasSymKey(uri: string): boolean {
  const queryAt = uri.indexOf("?");
  if (queryAt === -1) return false;
  const key = new URLSearchParams(uri.slice(queryAt + 1)).get("symKey");
  return typeof key === "string" && key.length > 0;
}

function uriFromHash(hash: string): string | null {
  const bare = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!bare) return null;
  if (bare.startsWith("wc:") || bare.startsWith("wc%")) return bare;
  const params = new URLSearchParams(bare);
  return params.get("uri");
}

/**
 * Read the launch AppKit appends to the wallet URL.
 * `?uri=` pairs a session. `?requestId=&sessionTopic=` reopens a signature.
 * An incomplete `wc:{uuid}@2` link (no `symKey`) is ignored.
 */
export function readWalletConnectLaunch(
  search: string,
  hash = "",
): WalletConnectLaunch {
  const params = searchParams(search);
  const requestIdRaw = params.get("requestId");
  const sessionTopic = params.get("sessionTopic");
  if (requestIdRaw || sessionTopic) {
    if (!requestIdRaw || !sessionTopic) {
      return {
        kind: "invalid",
        message: "WalletConnect request link is incomplete.",
      };
    }
    const requestId = Number(requestIdRaw);
    if (!Number.isInteger(requestId)) {
      return {
        kind: "invalid",
        message: "WalletConnect request id is not valid.",
      };
    }
    return { kind: "request", requestId, sessionTopic };
  }

  const rawUri = params.get("uri") ?? uriFromHash(hash);
  if (!rawUri) return { kind: "none" };
  const pairing = walletConnectPairingUri(rawUri);
  if (pairing) return { kind: "pair", uri: pairing };
  if (rawUri.trim().startsWith("wc:") || rawUri.includes("wc%3A")) {
    return { kind: "none" };
  }
  const decoded = decodeWc(rawUri.trim());
  if (decoded && !hasSymKey(decoded)) return { kind: "none" };
  return { kind: "invalid", message: "WalletConnect link is not a wc: URI." };
}
