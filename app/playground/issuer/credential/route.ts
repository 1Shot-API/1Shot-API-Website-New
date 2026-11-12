import {
  CredentialClaimName,
  CredentialIssuer,
  ISO8601DateTime,
  ProofUtils,
} from "@1shotapi/ows-types";

import { parseAccessToken } from "../../oid4/access-token";
import { corsJson, corsOptions } from "../../oid4/cors";
import { issueDemoSdJwtVc } from "../../oid4/issue";
import { issuerBaseFromRequest } from "../../oid4/origins";

export function OPTIONS(request: Request) {
  return corsOptions(request);
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const ct = request.headers.get("content-type") ?? "";
  const raw = await request.text();
  if (ct.includes("application/json")) {
    return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

export async function POST(request: Request) {
  try {
    const auth = request.headers.get("authorization") ?? "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    const session = parseAccessToken(token);
    if (!session) {
      return corsJson(401, { error: "invalid_token" }, request);
    }

    const body = await readBody(request);
    const proof = body.proof as { jwt?: string } | undefined;
    const proofJwt = proof?.jwt;
    if (!proofJwt) {
      return corsJson(400, { error: "invalid_proof" }, request);
    }

    const base = issuerBaseFromRequest(request);
    const credentialIssuer = CredentialIssuer(base);

    const proofResult = await ProofUtils.verifyOid4vciProofJwt({
      jwt: proofJwt,
      expectedAudience: credentialIssuer,
      expectedNonce: session.cNonce,
    });
    if (!proofResult.valid || !proofResult.holderPublicKeyJwk) {
      return corsJson(
        400,
        {
          error: "invalid_proof",
          error_description: proofResult.reasons.join("; "),
        },
        request,
      );
    }

    const issuedAt = ISO8601DateTime(new Date().toISOString());
    const sdJwt = await issueDemoSdJwtVc({
      issuer: String(credentialIssuer),
      vct: "KycCredential",
      claims: {
        ageOver18: true,
        country: "US",
        assuranceLevel: "substantial",
        verifiedAt: issuedAt,
      },
      disclosableClaims: [
        CredentialClaimName("ageOver18"),
        CredentialClaimName("country"),
        CredentialClaimName("assuranceLevel"),
        CredentialClaimName("verifiedAt"),
      ],
      holderPublicKeyJwk: proofResult.holderPublicKeyJwk,
    });

    return corsJson(
      200,
      {
        credential: sdJwt,
        c_nonce: session.cNonce,
      },
      request,
    );
  } catch (error: unknown) {
    return corsJson(
      500,
      {
        error: "server_error",
        error_description:
          error instanceof Error ? error.message : String(error),
      },
      request,
    );
  }
}
