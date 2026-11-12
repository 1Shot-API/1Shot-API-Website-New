import { SITE_URL, absoluteUrl } from "../../lib/site";
import { isWellKnownSegment } from "../../lib/well-known-skills-routes";

type Params = { params: Promise<{ wellKnown: string }> };

const APIS_BASE = absoluteUrl("/api/1shot/v0");
const OPENRPC_URL = absoluteUrl("/openrpc/openrpc.json");
const OPENAPI_URL = absoluteUrl("/openapi/m2mGatewaySpec.yaml");
const PUBLIC_RELAYER_DOC_URL = absoluteUrl("/docs/api-reference/public-relayer");
const DEV_PLATFORM_DOC_URL = absoluteUrl("/docs/api-reference/dev-platform");

function buildApiCatalogLinkset() {
  return {
    linkset: [
      {
        anchor: SITE_URL,
        "api-catalog": absoluteUrl("/.well-known/api-catalog"),
        item: [APIS_BASE],
      },
      {
        anchor: APIS_BASE,
        "service-desc": [OPENRPC_URL, OPENAPI_URL],
        "service-doc": [PUBLIC_RELAYER_DOC_URL, DEV_PLATFORM_DOC_URL],
      },
    ],
  };
}

function createHeaders(): HeadersInit {
  return {
    "Content-Type":
      'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"; charset=utf-8',
    "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    Link: `</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
  };
}

export async function GET(_: Request, ctx: Params): Promise<Response> {
  const { wellKnown } = await ctx.params;
  if (!isWellKnownSegment(wellKnown)) {
    return new Response("Not found.", { status: 404 });
  }

  return new Response(JSON.stringify(buildApiCatalogLinkset(), null, 2), {
    headers: createHeaders(),
  });
}

export async function HEAD(_: Request, ctx: Params): Promise<Response> {
  const { wellKnown } = await ctx.params;
  if (!isWellKnownSegment(wellKnown)) {
    return new Response("Not found.", { status: 404 });
  }

  return new Response(null, { headers: createHeaders() });
}
