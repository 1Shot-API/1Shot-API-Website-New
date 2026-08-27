/**
 * Playground-only x402 fetch proxy — forwards GET requests to third-party x402
 * resources so the browser playground can read 402 payment challenges without
 * CORS. Not a general-purpose open proxy: POST-only, upstream GET-only, x402
 * request headers only, response size capped.
 */
import { corsJson, corsOptions } from "../../oid4/cors";

const MAX_RESPONSE_BYTES = 5 * 1024 * 1024;

const ALLOWED_REQUEST_HEADERS = new Set([
  "payment-signature",
  "x-payment",
  "content-type",
  "accept",
]);

const FORWARDED_RESPONSE_HEADERS = [
  "payment-required",
  "payment-response",
  "x-payment-required",
  "x-payment-response",
  "content-type",
] as const;

function isAllowedTargetUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function pickRequestHeaders(
  headers: Record<string, string> | undefined,
): HeadersInit {
  const out = new Headers();
  if (!headers) {
    return out;
  }
  for (const [key, value] of Object.entries(headers)) {
    if (typeof value !== "string" || value.trim() === "") {
      continue;
    }
    if (ALLOWED_REQUEST_HEADERS.has(key.toLowerCase())) {
      out.set(key, value);
    }
  }
  return out;
}

function pickResponseHeaders(response: Response): Record<string, string> {
  const out: Record<string, string> = {};
  for (const name of FORWARDED_RESPONSE_HEADERS) {
    const value = response.headers.get(name);
    if (value) {
      out[name] = value;
    }
  }
  return out;
}

async function readBodyLimited(response: Response): Promise<{
  body: string | object;
  contentType: string;
  encoding: "text" | "json" | "base64";
}> {
  const contentType = response.headers.get("content-type") ?? "application/octet-stream";
  const buffer = await response.arrayBuffer();
  if (buffer.byteLength > MAX_RESPONSE_BYTES) {
    throw new Error(
      `Response exceeds ${MAX_RESPONSE_BYTES / (1024 * 1024)} MB playground limit.`,
    );
  }

  if (contentType.includes("application/json")) {
    const text = new TextDecoder().decode(buffer);
    try {
      return {
        body: JSON.parse(text) as object,
        contentType,
        encoding: "json",
      };
    } catch {
      return { body: text, contentType, encoding: "text" };
    }
  }

  if (contentType.startsWith("text/")) {
    return {
      body: new TextDecoder().decode(buffer),
      contentType,
      encoding: "text",
    };
  }

  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return {
    body: btoa(binary),
    contentType,
    encoding: "base64",
  };
}

export function OPTIONS(request: Request) {
  return corsOptions(request);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return corsJson(400, { error: "Invalid JSON body." }, request);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return corsJson(400, { error: "Body must be a JSON object." }, request);
  }

  const { url, headers } = payload as {
    url?: unknown;
    headers?: unknown;
  };

  if (typeof url !== "string" || url.trim() === "") {
    return corsJson(400, { error: "Missing or invalid url." }, request);
  }

  const target = isAllowedTargetUrl(url.trim());
  if (!target) {
    return corsJson(400, { error: "url must be http: or https:." }, request);
  }

  const forwardHeaders =
    headers && typeof headers === "object" && !Array.isArray(headers)
      ? pickRequestHeaders(headers as Record<string, string>)
      : new Headers();

  try {
    const upstream = await fetch(target.toString(), {
      method: "GET",
      headers: forwardHeaders,
      redirect: "manual",
    });

    if (upstream.status >= 300 && upstream.status < 400) {
      const location = upstream.headers.get("location");
      return corsJson(
        502,
        {
          error: "Upstream redirect not followed.",
          status: upstream.status,
          location,
        },
        request,
      );
    }

    const { body, contentType, encoding } = await readBodyLimited(upstream);

    return corsJson(
      200,
      {
        status: upstream.status,
        body,
        contentType,
        encoding,
        headers: pickResponseHeaders(upstream),
      },
      request,
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Upstream fetch failed.";
    return corsJson(502, { error: message }, request);
  }
}
