import { WELL_KNOWN_AGENT_SKILLS_PREFIX } from "../../../lib/skills";
import {
  handleSkillsIndex,
  isWellKnownSegment,
} from "../../../lib/well-known-skills-routes";

type Params = { params: Promise<{ wellKnown: string }> };

export async function GET(_: Request, ctx: Params): Promise<Response> {
  const { wellKnown } = await ctx.params;
  if (!isWellKnownSegment(wellKnown)) {
    return new Response("Not found.", { status: 404 });
  }
  return handleSkillsIndex(WELL_KNOWN_AGENT_SKILLS_PREFIX);
}
