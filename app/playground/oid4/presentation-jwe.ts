import * as jose from "jose";

import { DEMO_VERIFIER_ENC_PRIVATE_JWK } from "./demo-keys";

/** Decrypt a compact JWE VP response (`direct_post.jwt`). */
export async function decryptPresentationResponse(jwe: string): Promise<string> {
  const key = await jose.importJWK(DEMO_VERIFIER_ENC_PRIVATE_JWK);
  const { plaintext } = await jose.compactDecrypt(jwe, key);
  return new TextDecoder().decode(plaintext);
}
