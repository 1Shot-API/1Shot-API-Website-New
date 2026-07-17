import { corsJson, corsOptions } from "../../../oid4/cors";
import { DEMO_VERIFIER_ENC_PUBLIC_JWK } from "../../../oid4/demo-keys";
import { verifierBaseFromRequest } from "../../../oid4/origins";

export function OPTIONS(request: Request) {
  return corsOptions(request);
}

/**
 * OID4VP request. Host may pass `?nonce=` so validation stays stateless
 * (same nonce in requestUri that the wallet fetches).
 */
export function GET(request: Request) {
  const base = verifierBaseFromRequest(request);
  const url = new URL(request.url);
  const nonce =
    url.searchParams.get("nonce")?.trim() || `vp-nonce-${crypto.randomUUID()}`;

  return corsJson(
    200,
    {
      client_id: base,
      nonce,
      response_uri: `${base}/response`,
      response_mode: "direct_post.jwt",
      client_metadata: {
        client_name: "1Shot Playground Verifier",
        require_wallet_attestation: true,
        authorization_encrypted_response_alg: "ECDH-ES",
        authorization_encrypted_response_enc: "A256GCM",
        jwks: { keys: [DEMO_VERIFIER_ENC_PUBLIC_JWK] },
      },
      dcql_query: {
        credentials: [
          {
            id: "kyc",
            format: "vc+sd-jwt",
            meta: { vct_values: ["KycCredential"] },
            claims: [{ path: ["ageOver18"] }, { path: ["country"] }],
          },
        ],
      },
    },
    request,
  );
}
