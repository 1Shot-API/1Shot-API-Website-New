import { corsJson, corsOptions } from "../../oid4/cors";
import { DEMO_ISSUER_PUBLIC_JWK } from "../../oid4/demo-keys";

export function OPTIONS(request: Request) {
  return corsOptions(request);
}

export function GET(request: Request) {
  return corsJson(
    200,
    {
      keys: [{ ...DEMO_ISSUER_PUBLIC_JWK, alg: "EdDSA", use: "sig" }],
    },
    request,
  );
}
