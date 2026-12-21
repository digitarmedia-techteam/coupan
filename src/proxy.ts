import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  CO_REGION_COOKIE,
  extractGeoCountry,
  isCrawlerUserAgent,
  isForceGlobalSearch,
} from "@/lib/geo";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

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
  matcher: ["/", "/us", "/US"],
};
