import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Edge proxy (Next 16's successor to middleware) — runs before every request
 * at the CDN edge. Adds hardened security headers without a server round-trip.
 */
export default function proxy(request: NextRequest): NextResponse {
  const response = NextResponse.next();

  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  response.headers.set("X-DNS-Prefetch-Control", "on");
  response.headers.set("X-Multibrawn-Edge", request.nextUrl.pathname);

  return response;
}

export const config = {
  // Skip static assets and Next internals; run on pages and API routes.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
