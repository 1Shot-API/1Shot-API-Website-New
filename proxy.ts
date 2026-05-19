import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

function shouldReturnMarkdown(request: NextRequest): boolean {
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  return accept.includes("text/markdown");
}

export function proxy(request: NextRequest): NextResponse {
  if (request.nextUrl.pathname !== "/") {
    return NextResponse.next();
  }

  if (
    (request.method === "GET" || request.method === "HEAD") &&
    shouldReturnMarkdown(request)
  ) {
    const target = new URL("/api/markdown/home", request.url);
    return NextResponse.rewrite(target);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
