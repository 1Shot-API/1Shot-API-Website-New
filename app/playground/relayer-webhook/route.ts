/**
 * Undocumented playground helper — POST relayer webhook callbacks for local ngrok
 * or production smoke tests. Point wallet configure destinationUrl at:
 *   https://YOUR_ORIGIN/playground/relayer-webhook
 */
import { corsJson, corsOptions } from "../oid4/cors";

import {
  isValidWebhookBody,
  summarizeWebhook,
  verifyRelayerWebhook,
} from "./verify";

const RESPONSE_HEADERS = {
  "X-Robots-Tag": "noindex",
  "Cache-Control": "no-store",
} as const;

function jsonResponse(status: number, body: unknown, request?: Request): Response {
  const base = corsJson(status, body, request);
  const headers = new Headers(base.headers);
  for (const [key, value] of Object.entries(RESPONSE_HEADERS)) {
    headers.set(key, value);
  }
  return new Response(base.body, { status: base.status, headers });
}

export function OPTIONS(request: Request) {
  const base = corsOptions(request);
  const headers = new Headers(base.headers);
  for (const [key, value] of Object.entries(RESPONSE_HEADERS)) {
    headers.set(key, value);
  }
  return new Response(null, { status: base.status, headers });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(
      400,
      { ok: false, error: "Invalid webhook body." },
      request,
    );
  }

  if (!isValidWebhookBody(body)) {
    return jsonResponse(
      400,
      { ok: false, error: "Invalid webhook body." },
      request,
    );
  }

  let verified = false;
  try {
    verified = await verifyRelayerWebhook(body);
  } catch {
    return jsonResponse(
      401,
      { ok: false, verified: false, error: "Invalid signature." },
      request,
    );
  }

  if (!verified) {
    return jsonResponse(
      401,
      { ok: false, verified: false, error: "Invalid signature." },
      request,
    );
  }

  return jsonResponse(
    200,
    {
      ok: true,
      verified: true,
      receivedAt: new Date().toISOString(),
      ...summarizeWebhook(body),
    },
    request,
  );
}
