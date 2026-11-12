import { verifySdJwtVcPresentation } from "@1shotapi/ows-provider";
import {
  CredentialClaimName,
  PresentationUtils,
  ProofUtils,
  type CredentialIssuer,
  type JWKThumbprint,
  type KycProfilePolicy,
  type PresentationResult,
} from "@1shotapi/ows-types";
import type { SdJwtVcPayload } from "@sd-jwt/sd-jwt-vc";

import { DEMO_ISSUER_PUBLIC_JWK } from "./demo-keys";

export type CustodyStepId =
  | "issuer_signature"
  | "issuer_allowed"
  | "required_claims"
  | "holder_cnf"
  | "kb_signature"
  | "kb_binding";

export type CustodyStep = {
  id: CustodyStepId;
  label: string;
  ok: boolean;
  detail: string;
};

export type MockVerifierResult = {
  valid: boolean;
  reasons: string[];
  disclosedClaims: Record<string, unknown>;
  issuer?: string;
  vct?: string;
  format: string;
  holderJwk?: JsonWebKey;
  holderThumbprint?: JWKThumbprint;
  kb?: {
    nonce?: string;
    aud?: string;
    iat?: number;
  };
  custody: CustodyStep[];
};

export const PLAYGROUND_KYC_POLICY: Omit<KycProfilePolicy, "allowedIssuers"> & {
  allowedIssuers: CredentialIssuer[];
} = {
  requiredClaims: [
    CredentialClaimName("ageOver18"),
    CredentialClaimName("country"),
  ],
  minAssuranceLevel: "substantial",
  maxAgeDays: 365,
  allowedIssuers: [],
};

function claimValuesFromPayload(
  payload: Record<string, unknown> | undefined,
  requested: CredentialClaimName[],
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!payload) return out;
  for (const name of requested) {
    if (name in payload) {
      out[name] = payload[name];
    }
  }
  return out;
}

/** Demo verifier — policy + crypto + chain-of-custody inspection. */
export async function validateMockPresentation(
  presentation: PresentationResult,
  policy: KycProfilePolicy,
  issuerId: CredentialIssuer,
  options?: {
    expectedNonce?: string;
    expectedAudience?: string;
    issuerPublicKeyJwk?: JsonWebKey;
    holderPublicKeyJwk?: JsonWebKey;
  },
): Promise<MockVerifierResult> {
  const reasons: string[] = [];
  const expectedNonce = options?.expectedNonce ?? "";
  const expectedAudience = options?.expectedAudience ?? String(issuerId);
  const issuerPublicKeyJwk =
    options?.issuerPublicKeyJwk ?? DEMO_ISSUER_PUBLIC_JWK;

  const issuerClaims = PresentationUtils.decodeIssuerClaims(
    presentation.presentation,
  );
  const presentationIssuer = issuerClaims.iss ?? String(issuerId);
  const vct = issuerClaims.vct;

  const holderJwk =
    options?.holderPublicKeyJwk ??
    PresentationUtils.extractHolderJwk(presentation.presentation) ??
    issuerClaims.cnf?.jwk;

  const kb = PresentationUtils.extractKbJwtClaims(presentation.presentation);
  const holderThumbprint = holderJwk
    ? await ProofUtils.jwkThumbprint(holderJwk)
    : undefined;

  const missingClaims = policy.requiredClaims.filter(
    (claim) => !presentation.disclosedClaims.includes(claim),
  );
  const issuerAllowed = policy.allowedIssuers.some(
    (allowed) => allowed === presentationIssuer || allowed === issuerId,
  );

  for (const claim of missingClaims) {
    reasons.push(`Missing required claim: ${claim}`);
  }
  if (!issuerAllowed) {
    reasons.push(`Issuer not in allowed list: ${presentationIssuer}`);
  }
  if (!holderJwk) {
    reasons.push("Missing holder cnf.jwk in SD-JWT VC presentation");
  }

  let cryptoValid = false;
  let cryptoReasons: string[] = [];
  let payload: SdJwtVcPayload | undefined;

  if (holderJwk && expectedNonce) {
    const cryptoResult = await verifySdJwtVcPresentation({
      presentation: presentation.presentation,
      issuerPublicKeyJwk,
      holderPublicKeyJwk: holderJwk,
      nonce: expectedNonce,
      audience: expectedAudience,
    });
    cryptoValid = cryptoResult.valid;
    cryptoReasons = cryptoResult.reasons;
    payload = cryptoResult.payload;
    if (!cryptoValid) {
      reasons.push(...cryptoReasons);
    }
  } else if (!expectedNonce) {
    reasons.push("Missing expected presentation nonce");
  }

  const disclosedClaims = claimValuesFromPayload(
    payload,
    policy.requiredClaims,
  );
  for (const name of presentation.disclosedClaims) {
    if (!(name in disclosedClaims) && payload && name in payload) {
      disclosedClaims[name] = payload[name];
    }
  }

  const kbBindingOk =
    Boolean(expectedNonce) &&
    kb?.nonce === expectedNonce &&
    kb?.aud === expectedAudience;

  const custody: CustodyStep[] = [
    {
      id: "issuer_signature",
      label: "Issuer signed SD-JWT VC",
      ok: cryptoValid,
      detail: cryptoValid
        ? `Verified with demo issuer key (${presentationIssuer})`
        : (cryptoReasons.find((r) => !/audience|nonce/i.test(r)) ??
          (holderJwk
            ? "Issuer or presentation signature failed"
            : "Skipped — no holder key")),
    },
    {
      id: "issuer_allowed",
      label: "Issuer allowed by policy",
      ok: issuerAllowed,
      detail: issuerAllowed
        ? `${presentationIssuer} is on the allow list`
        : `${presentationIssuer} is not allowed`,
    },
    {
      id: "required_claims",
      label: "Required claims disclosed",
      ok: missingClaims.length === 0,
      detail:
        missingClaims.length === 0
          ? policy.requiredClaims.join(", ")
          : `Missing: ${missingClaims.join(", ")}`,
    },
    {
      id: "holder_cnf",
      label: "Holder bound via cnf.jwk",
      ok: Boolean(holderJwk),
      detail: holderThumbprint
        ? `thumbprint ${holderThumbprint}`
        : "No cnf.jwk in credential",
    },
    {
      id: "kb_signature",
      label: "kb+jwt verifies under cnf.jwk",
      ok: cryptoValid,
      detail: cryptoValid
        ? "Key-binding signature valid"
        : (cryptoReasons.find((r) => /kb|key.?binding|signature/i.test(r)) ??
          "Key-binding verification failed"),
    },
    {
      id: "kb_binding",
      label: "kb+jwt nonce and audience match request",
      ok: kbBindingOk,
      detail: kb
        ? `nonce=${kb.nonce ?? "—"} aud=${kb.aud ?? "—"} (expected nonce=${expectedNonce} aud=${expectedAudience})`
        : "Missing kb+jwt",
    },
  ];

  return {
    valid: reasons.length === 0 && custody.every((step) => step.ok),
    reasons,
    disclosedClaims,
    issuer: presentationIssuer,
    vct,
    format: presentation.format,
    holderJwk,
    holderThumbprint,
    kb: kb ? { nonce: kb.nonce, aud: kb.aud, iat: kb.iat } : undefined,
    custody,
  };
}
