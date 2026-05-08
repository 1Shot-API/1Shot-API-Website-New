/** 32-byte secp256k1 private key expressed as hex (optionally prefixed with 0x). */
const BODY_LEN = 64;

function normalizedPrivateKeyHex(raw: string): `0x${string}` | undefined {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return undefined;
  }

  let withPrefix = trimmed;
  if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
    withPrefix = `0x${trimmed}`;
  }

  if (!withPrefix.startsWith("0x") || withPrefix.length !== 2 + BODY_LEN) {
    return undefined;
  }

  const body = withPrefix.slice(2);
  if (!/^[0-9a-fA-F]{64}$/.test(body)) {
    return undefined;
  }

  return (`0x${body.toLowerCase()}` as `0x${string}`);
}

/** Treat unset, blank, malformed, or placeholder env keys as missing so `?? defaults` applies. */
export function privateKeyHexFromEnv(
  value: string | undefined,
): `0x${string}` | undefined {
  if (value == null) {
    return undefined;
  }
  return normalizedPrivateKeyHex(value);
}
