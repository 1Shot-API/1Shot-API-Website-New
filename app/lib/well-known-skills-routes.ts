import { fetchPublishedSkills, SKILLS_RAW_BASE } from "./skills";

export function isWellKnownSegment(wellKnown: string): boolean {
  return wellKnown === ".well-known";
}

export async function handleSkillsIndex(skillsPrefix: string): Promise<Response> {
  const skills = await fetchPublishedSkills();
  const index = skills.map(({ name, description, slug }) => ({
    name,
    description,
    path: `${skillsPrefix}/${slug}/SKILL.md`,
  }));

  return new Response(JSON.stringify(index, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
    },
  });
}

function validateSegments(segments: string[]): boolean {
  if (!segments.length) return false;
  return segments.every((segment) => {
    if (!segment || segment === "." || segment === "..") return false;
    if (segment.includes("/") || segment.includes("\\")) return false;
    if (segment.includes("\0")) return false;
    return true;
  });
}

function passthroughHeaders(upstream: Response): Headers {
  const headers = new Headers();
  const contentType = upstream.headers.get("content-type");
  const cacheControl = upstream.headers.get("cache-control");
  const etag = upstream.headers.get("etag");
  const lastModified = upstream.headers.get("last-modified");

  if (contentType) headers.set("content-type", contentType);
  if (cacheControl) headers.set("cache-control", cacheControl);
  if (etag) headers.set("etag", etag);
  if (lastModified) headers.set("last-modified", lastModified);
  return headers;
}

export async function handleSkillsProxy(
  request: Request,
  path: string[],
): Promise<Response> {
  if (!validateSegments(path)) {
    return new Response("Invalid skill path.", { status: 400 });
  }

  const encodedPath = path.map((segment) => encodeURIComponent(segment)).join("/");
  const target = `${SKILLS_RAW_BASE}/${encodedPath}`;

  try {
    const upstream = await fetch(target, {
      method: request.method,
      headers: {
        Accept:
          request.headers.get("accept") ||
          "text/markdown, text/plain;q=0.9, */*;q=0.8",
      },
      next: { revalidate: 3600 },
    });

    if (request.method === "HEAD") {
      return new Response(null, {
        status: upstream.status,
        headers: passthroughHeaders(upstream),
      });
    }

    const body = await upstream.arrayBuffer();
    return new Response(body, {
      status: upstream.status,
      headers: passthroughHeaders(upstream),
    });
  } catch (err) {
    console.error(`[dvs-skills-proxy] failed ${request.method} ${target}`, err);
    return new Response("Upstream request failed.", {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
}
