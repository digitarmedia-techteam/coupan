"use client";

import { useEffect } from "react";
import { CO_REGION_COOKIE, isCrawlerUserAgent, isForceGlobalSearch, isUsTimeZone } from "@/lib/geo";

/**
 * Client-side US fallback when no CDN/proxy geo header is present on `/`.
 * Respects `?force=1`, `?noredirect=1`, `?stay=1`, `?region=global`, and the `co_region=global` cookie.
 */
export function UsAutoRedirect() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (isForceGlobalSearch(params)) return;
    if (document.cookie.split("; ").some((c) => c === `${CO_REGION_COOKIE}=global`)) return;
    if (isCrawlerUserAgent(navigator.userAgent)) return;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (isUsTimeZone(tz)) {
      window.location.replace("/us");
    }
  }, []);

  return null;
}
