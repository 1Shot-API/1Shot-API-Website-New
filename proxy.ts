import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const HOMEPAGE_LINK_HEADERS = [
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</openrpc/openrpc.json>; rel="service-desc"; type="application/openrpc+json"',
  '</openapi/m2mGatewaySpec.yaml>; rel="service-desc"; type="application/yaml"',
  '</docs/api-reference/public-relayer>; rel="service-doc"; type="text/html"',
  '</docs/api-reference/dev-platform>; rel="service-doc"; type="text/html"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
];

export function proxy(request: NextRequest): NextResponse {
  if (request.nextUrl.pathname !== "/") {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  for (const linkValue of HOMEPAGE_LINK_HEADERS) {
    response.headers.append("Link", linkValue);
  }
  return response;
}

export const config = {
  matcher: "/",
};
