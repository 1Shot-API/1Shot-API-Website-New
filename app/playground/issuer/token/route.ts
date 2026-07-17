import { mintAccessToken } from "../../oid4/access-token";
import { corsJson, corsOptions } from "../../oid4/cors";
import { PRE_AUTH_CODE } from "../../oid4/constants";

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
    const body = await readBody(request);
    if (
      body.grant_type !==
        "urn:ietf:params:oauth:grant-type:pre-authorized_code" ||
      body["pre-authorized_code"] !== PRE_AUTH_CODE
    ) {
      return corsJson(400, { error: "invalid_grant" }, request);
    }

    const cNonce = `cnonce_${crypto.randomUUID()}`;
    const expiresIn = 3600;
    const accessToken = mintAccessToken(cNonce, expiresIn);

    return corsJson(
      200,
      {
        access_token: accessToken,
        token_type: "bearer",
        expires_in: expiresIn,
        c_nonce: cNonce,
        c_nonce_expires_in: 300,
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
