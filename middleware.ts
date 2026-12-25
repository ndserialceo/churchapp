import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("host") || "";
  const hostname = new URL(req.url).hostname;

  // Extract subdomain for tenant resolution
  const parts = hostname.split(".");
  const subdomain =
    parts.length > 2 &&
    !(parts[0] === "www" || parts[0] === "app")
      ? parts[0]
      : null;

  const response = NextResponse.next();

  // If there's a tenant subdomain, attach it as a header for route handlers
  if (subdomain) {
    response.headers.set("x-tenant-subdomain", subdomain);
  }

  // Protect the church app routes — redirect to login if no auth cookie
  const protectedPaths = ["/app", "/dashboard", "/admin"];
  const isProtected = protectedPaths.some((p) =>
    pathname.startsWith(p)
  );
  const authCookie = req.cookies.get("auth_token");
  const adminCookie = req.cookies.get("super_admin");

  if (isProtected && !authCookie && !adminCookie) {
    const loginUrl = new URL("/login", req.url);
    if (subdomain) {
      loginUrl.searchParams.set("tenant", subdomain);
    }
    return NextResponse.redirect(loginUrl);
  }

  return response;
}

export const config = {
  matcher: [
    // Run on all routes except static files
    "/((?!api|_next/static|_next/image|favicon.ico|manifest.json).*)",
  ],
};
