import { type NextRequest, NextResponse } from "next/server";

/**
 * Proxy function runs on the Edge before every request.
 * Used here for:
 *  1. Redirect www → non-www
 *  2. Add HSTS header in production
 *  3. Block common bot paths
 */
export function proxy(req: NextRequest): NextResponse {
  const { pathname, hostname } = req.nextUrl;

  // ── 1. www redirect ─────────────────────────────────────────────
  if (hostname.startsWith("www.")) {
    const url = req.nextUrl.clone();
    url.hostname = hostname.replace(/^www\./, "");
    return NextResponse.redirect(url, 301);
  }

  // ── 2. Block common attack paths ────────────────────────────────
  const blockedPaths = [
    "/wp-admin",
    "/wp-login.php",
    "/.env",
    "/admin",
    "/phpmyadmin",
    "/xmlrpc.php",
  ];
  if (blockedPaths.some((p) => pathname.startsWith(p))) {
    return new NextResponse(null, { status: 404 });
  }

  const response = NextResponse.next();

  // ── 3. HSTS (production only) ────────────────────────────────────
  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload",
    );
  }

  return response;
}

export const config = {
  matcher: [
    // Run on all paths except Next.js internals and static files
    "/((?!_next/static|_next/image|favicon.ico|apple-touch-icon.png).*)",
  ],
};
