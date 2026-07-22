/** CORS headers for OID4 demo routes (wallet iframe on wallet.1shotapi.com). */
export function demoCorsHeaders(request?: Request): HeadersInit {
  const origin = request?.headers.get("origin");
  return {
    // Echo Origin when present — required for credentialed/PNA-style checks;
    // fall back to * for curl / same-origin tooling.
    "Access-Control-Allow-Origin": origin && origin !== "null" ? origin : "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Private-Network": "true",
    Vary: "Origin",
  };
}

export function corsJson(
  status: number,
  body: unknown,
  request?: Request,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...demoCorsHeaders(request),
      "content-type": "application/json",
    },
  });
}

export function corsOptions(request?: Request): Response {
  return new Response(null, {
    status: 204,
    headers: demoCorsHeaders(request),
  });
}
