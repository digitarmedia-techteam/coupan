import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  CO_REGION_COOKIE,
  extractGeoCountry,
  isCrawlerUserAgent,
  isForceGlobalSearch,
} from "@/lib/geo";
import { ADMIN_SESSION_COOKIE } from "@/server/auth/constants";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Admin: optimistic redirect when there is no session cookie at all. The real
  // check (signature, expiry, role) happens in src/server/auth/dal.ts.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === "/admin/login" || request.cookies.has(ADMIN_SESSION_COOKIE)) {
      return NextResponse.next();
    }
    const login = new URL("/admin/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  if (pathname === "/US") {
    return NextResponse.redirect(new URL("/us", request.url));
  }

  if (pathname === "/us") {
    if (searchParams.get("region")?.toLowerCase() === "us") {
      const response = NextResponse.next();
      response.cookies.set(CO_REGION_COOKIE, "us", { path: "/", maxAge: COOKIE_MAX_AGE, sameSite: "lax" });
      return response;
    }
    return NextResponse.next();
  }

  if (pathname !== "/") return NextResponse.next();

  // Allow users to forcefully visit `/` via ?force=1, ?noredirect=1, ?stay=1, or ?region=global.
  if (isForceGlobalSearch(searchParams)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-co-force-global", "1");
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.cookies.set(CO_REGION_COOKIE, "global", { path: "/", maxAge: COOKIE_MAX_AGE, sameSite: "lax" });
    return response;
  }

  // Respect explicit global preference cookie.
  if (request.cookies.get(CO_REGION_COOKIE)?.value === "global") {
    return NextResponse.next();
  }

  // Never geo-redirect search crawlers so `/` remains directly indexable.
  if (isCrawlerUserAgent(request.headers.get("user-agent"))) {
    return NextResponse.next();
  }

  const country = extractGeoCountry(request.headers);
  if (country === "US") {
    return NextResponse.redirect(new URL("/us", request.url));
  }

  if (country) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-co-geo-country", country);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/us", "/US", "/admin", "/admin/:path*"],
};
