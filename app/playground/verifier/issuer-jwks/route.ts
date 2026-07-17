import { corsJson, corsOptions } from "../../oid4/cors";
import { DEMO_ISSUER_PUBLIC_JWK } from "../../oid4/demo-keys";
import { issuerBaseFromRequest } from "../../oid4/origins";

export function OPTIONS(request: Request) {
  return corsOptions(request);
}

export async function GET(request: Request) {
  const issuerJwksUrl = `${issuerBaseFromRequest(request)}/jwks`;
  try {
    const remote = await fetch(issuerJwksUrl);
    if (remote.ok) {
      const jwks = await remote.json();
      return corsJson(200, jwks, request);
    }
  } catch {
    // fall through to embedded demo key
  }
  return corsJson(
    200,
    {
      keys: [{ ...DEMO_ISSUER_PUBLIC_JWK, alg: "EdDSA", use: "sig" }],
    },
    request,
  );
}
