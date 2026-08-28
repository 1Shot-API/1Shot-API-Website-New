import {
  RELAYER_JWKS_DEV,
  RELAYER_JWKS_PROD,
  relayerJwksForChain,
} from "../../docs/lib/relayer-env.ts";

const JWKS_TTL_MS = 10 * 60_000;

type Ed25519Jwk = {
  kty: "OKP";
  crv: "Ed25519";
  kid: string;
  x: string;
};

type JwksResponse = {
  keys: Ed25519Jwk[];
};

type JwksCacheEntry = {
  fetchedAt: number;
  keys: Map<string, Uint8Array>;
};

const jwksCache = new Map<string, JwksCacheEntry>();

export type RelayerWebhookBody = {
  apiVersion?: number;
  type?: number;
  data?: Record<string, unknown>;
  timestamp?: number;
  keyId?: string;
  signature?: string;
};

export type WebhookSummary = {
  type?: number;
  keyId?: string;
  taskId?: string;
  chainId?: string;
  status?: number;
  transactionHash?: string;
  memo?: string;
};

export function isValidWebhookBody(
  body: unknown,
): body is RelayerWebhookBody & {
  signature: string;
  keyId: string;
  data: Record<string, unknown>;
} {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return false;
  }
  const record = body as RelayerWebhookBody;
  return (
    typeof record.signature === "string" &&
    record.signature.length > 0 &&
    typeof record.keyId === "string" &&
    record.keyId.length > 0 &&
    record.data !== null &&
    typeof record.data === "object" &&
    !Array.isArray(record.data)
  );
}

function canonicalize(value: unknown): unknown {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => canonicalize(item));
  }
  const obj = value as Record<string, unknown>;
  const sorted: Record<string, unknown> = {};
  for (const key of Object.keys(obj).sort()) {
    sorted[key] = canonicalize(obj[key]);
  }
  return sorted;
}

export function stableStringify(value: unknown): string {
  return JSON.stringify(canonicalize(value));
}

function base64urlToBytes(input: string): Uint8Array {
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad =
    b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  const binary = atob(b64 + pad);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function decodeSignatureBytes(signature: string): Uint8Array | null {
  try {
    return base64urlToBytes(signature);
  } catch {
    try {
      const binary = atob(signature);
      return Uint8Array.from(binary, (char) => char.charCodeAt(0));
    } catch {
      return null;
    }
  }
}

function chainIdFromData(data: Record<string, unknown>): string {
  const raw = data.chainId;
  if (typeof raw === "string" && raw.length > 0) {
    return raw;
  }
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return String(raw);
  }
  return "1";
}

async function fetchJwks(
  jwksUrl: string,
  force = false,
): Promise<Map<string, Uint8Array>> {
  const cached = jwksCache.get(jwksUrl);
  if (!force && cached && Date.now() - cached.fetchedAt < JWKS_TTL_MS) {
    return cached.keys;
  }

  const response = await fetch(jwksUrl);
  if (!response.ok) {
    throw new Error(`JWKS fetch failed: ${response.status}`);
  }

  const payload = (await response.json()) as JwksResponse;
  const keys = new Map<string, Uint8Array>();
  for (const jwk of payload.keys ?? []) {
    if (jwk.kty === "OKP" && jwk.crv === "Ed25519" && jwk.kid && jwk.x) {
      keys.set(jwk.kid, base64urlToBytes(jwk.x));
    }
  }

  jwksCache.set(jwksUrl, { fetchedAt: Date.now(), keys });
  return keys;
}

async function getPublicKeyBytes(
  keyId: string,
  chainId: string,
  forceRefresh = false,
): Promise<Uint8Array | null> {
  const primaryUrl = relayerJwksForChain(chainId);
  let keys = await fetchJwks(primaryUrl, forceRefresh);
  let pub = keys.get(keyId);

  if (!pub && !forceRefresh) {
    keys = await fetchJwks(primaryUrl, true);
    pub = keys.get(keyId);
  }

  if (pub) {
    return pub;
  }

  const fallbackUrl =
    primaryUrl === RELAYER_JWKS_PROD ? RELAYER_JWKS_DEV : RELAYER_JWKS_PROD;
  keys = await fetchJwks(fallbackUrl, true);
  return keys.get(keyId) ?? null;
}

async function verifyEd25519(
  message: Uint8Array,
  signature: Uint8Array,
  publicKeyBytes: Uint8Array,
): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    publicKeyBytes,
    { name: "Ed25519" },
    false,
    ["verify"],
  );
  return crypto.subtle.verify("Ed25519", key, signature, message);
}

export async function verifyRelayerWebhook(
  body: RelayerWebhookBody & {
    signature: string;
    keyId: string;
    data: Record<string, unknown>;
  },
): Promise<boolean> {
  const signatureBytes = decodeSignatureBytes(body.signature);
  if (!signatureBytes) {
    return false;
  }

  const chainId = chainIdFromData(body.data);
  const publicKeyBytes = await getPublicKeyBytes(body.keyId, chainId);
  if (!publicKeyBytes) {
    return false;
  }

  const { signature: _omit, ...payload } = body;
  const message = new TextEncoder().encode(stableStringify(payload));

  return verifyEd25519(message, signatureBytes, publicKeyBytes);
}

export function summarizeWebhook(
  body: RelayerWebhookBody & {
    keyId: string;
    data: Record<string, unknown>;
  },
): WebhookSummary {
  const data = body.data;
  const receipt =
    data.receipt && typeof data.receipt === "object" && !Array.isArray(data.receipt)
      ? (data.receipt as Record<string, unknown>)
      : null;

  const transactionHash =
    (typeof receipt?.transactionHash === "string"
      ? receipt.transactionHash
      : undefined) ??
    (typeof data.hash === "string" ? data.hash : undefined);

  const summary: WebhookSummary = {
    type: typeof body.type === "number" ? body.type : undefined,
    keyId: body.keyId,
    taskId: typeof data.id === "string" ? data.id : undefined,
    chainId: chainIdFromData(data),
    status: typeof data.status === "number" ? data.status : undefined,
    transactionHash,
  };

  if (typeof data.memo === "string") {
    summary.memo = data.memo;
  }

  return summary;
}
