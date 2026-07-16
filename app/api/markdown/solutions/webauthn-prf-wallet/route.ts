import { NextResponse } from "next/server";

function redirectTo1ShotWallet(request: Request): Response {
  const url = new URL("/api/markdown/solutions/1shot-wallet", request.url);
  return NextResponse.redirect(url, 308);
}

export async function GET(request: Request): Promise<Response> {
  return redirectTo1ShotWallet(request);
}

export async function HEAD(request: Request): Promise<Response> {
  return redirectTo1ShotWallet(request);
}
