import {
  handleSkillsProxy,
  isWellKnownSegment,
} from "../../../lib/well-known-skills-routes";

type Params = { params: Promise<{ wellKnown: string; path: string[] }> };

export async function GET(request: Request, ctx: Params) {
  const { wellKnown, path } = await ctx.params;
  if (!isWellKnownSegment(wellKnown)) {
    return new Response("Not found.", { status: 404 });
  }
  return handleSkillsProxy(request, path);
}

export async function HEAD(request: Request, ctx: Params) {
  const { wellKnown, path } = await ctx.params;
  if (!isWellKnownSegment(wellKnown)) {
    return new Response("Not found.", { status: 404 });
  }
  return handleSkillsProxy(request, path);
}
