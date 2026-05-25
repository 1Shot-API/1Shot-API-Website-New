import {
  OAUTH_PROTECTED_RESOURCE,
} from "../../lib/oauth-discovery";
import { isWellKnownSegment } from "../../lib/well-known-skills-routes";

type Params = { params: Promise<{ wellKnown: string }> };

function createHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
  };
}

export async function GET(_: Request, ctx: Params): Promise<Response> {
  const { wellKnown } = await ctx.params;
  if (!isWellKnownSegment(wellKnown)) {
    return new Response("Not found.", { status: 404 });
  }

  return new Response(JSON.stringify(OAUTH_PROTECTED_RESOURCE, null, 2), {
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
