/** Public base URL for the playground demo OID4VCI issuer. */
export function issuerBaseFromRequest(request: Request): string {
  return `${new URL(request.url).origin}/playground/issuer`;
}

/** Public base URL for the playground demo OID4VP verifier. */
export function verifierBaseFromRequest(request: Request): string {
  return `${new URL(request.url).origin}/playground/verifier`;
}

export function playgroundIssuerBase(origin: string): string {
  return `${origin.replace(/\/$/, "")}/playground/issuer`;
}

export function playgroundVerifierBase(origin: string): string {
  return `${origin.replace(/\/$/, "")}/playground/verifier`;
}

/** True when `origin` is loopback (wallet iframe cannot fetch without Local Network Access). */
export function isLoopbackOrigin(origin: string): boolean {
  try {
    const { hostname } = new URL(origin);
    return (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "[::1]" ||
      hostname === "::1"
    );
  } catch {
    return false;
  }
}

/**
 * Origin the wallet iframe should use for OID4 HTTP.
 * Prefer `NEXT_PUBLIC_OID4_PUBLIC_ORIGIN` (e.g. ngrok) when developing on localhost
 * against the hosted branding layer at wallet.1shotapi.dev.
 */
export function oid4ClientOrigin(pageOrigin: string): string {
  const override =
    typeof process !== "undefined"
      ? process.env.NEXT_PUBLIC_OID4_PUBLIC_ORIGIN?.trim()
      : undefined;
  if (override) {
    return override.replace(/\/$/, "");
  }
  return pageOrigin.replace(/\/$/, "");
}

export function formatOid4NetworkError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const lower = message.toLowerCase();
  if (
    lower.includes("loopback") ||
    lower.includes("local network") ||
    lower.includes("private network") ||
    lower.includes("failed to fetch") ||
    lower.includes("cors") ||
    lower.includes("networkerror")
  ) {
    return (
      "Wallet could not reach the demo OID4 endpoints from wallet.1shotapi.dev. " +
      "On localhost: allow Chrome’s Local Network Access prompt (reload after allowing), " +
      "or open the playground via a public HTTPS tunnel and set NEXT_PUBLIC_OID4_PUBLIC_ORIGIN " +
      "to that origin. Original: " +
      message
    );
  }
  return message;
}
