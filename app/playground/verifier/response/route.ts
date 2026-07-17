import { corsJson, corsOptions } from "../../oid4/cors";
import { decryptPresentationResponse } from "../../oid4/presentation-jwe";

export function OPTIONS(request: Request) {
  return corsOptions(request);
}

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    const body = Object.fromEntries(new URLSearchParams(raw)) as Record<
      string,
      string
    >;

    let vpToken = body.vp_token;
    const encrypted = body.response;
    if (encrypted && !vpToken) {
      // Decrypt to validate the JWE; host re-validates via RPC PresentationResult.
      vpToken = await decryptPresentationResponse(encrypted);
    }
    if (!vpToken && !encrypted) {
      return corsJson(
        400,
        {
          error: "invalid_request",
          error_description: "Missing vp_token or response",
        },
        request,
      );
    }

    return corsJson(200, { status: "ok" }, request);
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
