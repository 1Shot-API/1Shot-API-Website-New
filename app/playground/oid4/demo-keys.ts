/**
 * MOCK demo Ed25519 / P-256 keypairs — TEST ONLY. Do not use in production.
 */

/** Demo issuer — signs mock KYC SD-JWT VCs. */
export const DEMO_ISSUER_PRIVATE_JWK: JsonWebKey = {
  crv: "Ed25519",
  d: "pcLAFtmJw-OtcPm7taGhEDocf63HfBk5TMXWSoF6rvw",
  x: "ObRX6jKS0AbsXx3ICSIiozuqzYUXXrQhlj4GkeqXfbs",
  kty: "OKP",
};

export const DEMO_ISSUER_PUBLIC_JWK: JsonWebKey = {
  crv: "Ed25519",
  x: "ObRX6jKS0AbsXx3ICSIiozuqzYUXXrQhlj4GkeqXfbs",
  kty: "OKP",
};

/** Fixed P-256 encryption keypair for OID4VP `direct_post.jwt` (stateless Workers). */
export const DEMO_VERIFIER_ENC_PUBLIC_JWK = {
  kty: "EC",
  x: "MBqcwWRfB3tJc57LhNO5SarfSwm0H5dYNLwtlhldplI",
  y: "Ae8UqwbtN_W-_G_UAJmS67u1164omIH4iGlFyNSzKoA",
  crv: "P-256",
  alg: "ECDH-ES",
  use: "enc",
  kid: "ows-playground-verifier-enc-1",
} as JsonWebKey & { kid: string; alg: string; use: string };

export const DEMO_VERIFIER_ENC_PRIVATE_JWK = {
  kty: "EC",
  x: "MBqcwWRfB3tJc57LhNO5SarfSwm0H5dYNLwtlhldplI",
  y: "Ae8UqwbtN_W-_G_UAJmS67u1164omIH4iGlFyNSzKoA",
  crv: "P-256",
  d: "UMfjzZdv7Jj0LJ3zUnoktY7MVS900dZnjCR0nH7w_oE",
  alg: "ECDH-ES",
  kid: "ows-playground-verifier-enc-1",
} as JsonWebKey & { kid: string; alg: string };
