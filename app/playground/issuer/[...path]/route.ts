import { corsJson, corsOptions } from "../../oid4/cors";
import { KYC_CREDENTIAL_CONFIG_ID } from "../../oid4/constants";
import { issuerBaseFromRequest } from "../../oid4/origins";

type Params = { params: Promise<{ path: string[] }> };

/**
 * Catch-all for issuer paths Vite/vinext cannot map from dot-directories
 * (notably `/.well-known/openid-credential-issuer`).
 */
export function OPTIONS(request: Request) {
  return corsOptions(request);
}

export async function GET(request: Request, ctx: Params) {
  const { path } = await ctx.params;
  const joined = path.join("/");

  if (joined === ".well-known/openid-credential-issuer") {
    const base = issuerBaseFromRequest(request);
    return corsJson(
      200,
      {
        credential_issuer: base,
        credential_endpoint: `${base}/credential`,
        token_endpoint: `${base}/token`,
        jwks_uri: `${base}/jwks`,
        credential_configurations_supported: {
          [KYC_CREDENTIAL_CONFIG_ID]: {
            format: "vc+sd-jwt",
            scope: "kyc",
            proof_types_supported: {
              jwt: { proof_signing_alg_values_supported: ["EdDSA"] },
            },
          },
        },
      },
      request,
    );
  }

  return corsJson(404, { error: "not_found" }, request);
}
