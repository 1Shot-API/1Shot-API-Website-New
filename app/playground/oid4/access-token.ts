/**
 * Stateless demo access tokens for OID4VCI.
 * Format: `atk.<base64url(JSON({ cNonce, exp }))>` — not cryptographically signed
 * (public demo issuer only).
 */

type TokenPayload = {
  cNonce: string;
  exp: number;
};

function toBase64Url(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): string {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
  const binary = atob(padded + pad);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function mintAccessToken(cNonce: string, expiresInSec = 3600): string {
  const payload: TokenPayload = {
    cNonce,
    exp: Math.floor(Date.now() / 1000) + expiresInSec,
  };
  return `atk.${toBase64Url(JSON.stringify(payload))}`;
}

export function parseAccessToken(token: string): TokenPayload | null {
  if (!token.startsWith("atk.")) return null;
  try {
    const payload = JSON.parse(fromBase64Url(token.slice(4))) as TokenPayload;
    if (
      typeof payload.cNonce !== "string" ||
      typeof payload.exp !== "number" ||
      !payload.cNonce
    ) {
      return null;
    }
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}
