const UPSTREAM = "https://business-api.1shotapi.com";

type Params = { params: Promise<{ path: string[] }> };

async function forward(request: Request, params: Params["params"]) {
  const { path } = await params;
  const url = new URL(request.url);
  const target = `${UPSTREAM}/v0/${path.join("/")}${url.search}`;

  const init: RequestInit = {
    method: request.method,
    headers: {
      accept: request.headers.get("accept") || "application/json",
      "content-type":
        request.headers.get("content-type") || "application/json",
    },
  };

  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  try {
    const upstream = await fetch(target, init);
    const body = await upstream.arrayBuffer();

    return new Response(body, {
      status: upstream.status,
      headers: {
        "content-type":
          upstream.headers.get("content-type") || "application/json",
        "cache-control":
          upstream.headers.get("cache-control") || "public, max-age=60",
      },
    });
  } catch (err) {
    console.error(`[prompts-proxy] failed ${request.method} ${target}`, err);
    return new Response(
      JSON.stringify({ error: "Upstream request failed" }),
      {
        status: 502,
        headers: { "content-type": "application/json" },
      },
    );
  }
}

export async function GET(request: Request, ctx: Params) {
  return forward(request, ctx.params);
}

export async function POST(request: Request, ctx: Params) {
  return forward(request, ctx.params);
}
