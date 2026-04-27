import { fetchPublishedSkills } from "../../../lib/skills";

type Params = { params: Promise<{ wellKnown: string }> };

export async function GET(_: Request, ctx: Params): Promise<Response> {
  const { wellKnown } = await ctx.params;
  if (wellKnown !== ".well-known") {
    return new Response("Not found.", { status: 404 });
  }

  const skills = await fetchPublishedSkills();
  const index = skills.map(({ name, description, path }) => ({
    name,
    description,
    path,
  }));

  return new Response(JSON.stringify(index, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    },
  });
}
