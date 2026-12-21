export const CO_REGION_COOKIE = "co_region";
export const FORCE_GLOBAL_PARAMS = ["force", "noredirect", "stay"] as const;

export const GEO_COUNTRY_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "cloudfront-viewer-country",
  "x-country-code",
  "x-geo-country",
  "x-appengine-country",
] as const;

const US_TIMEZONES = new Set([
  "America/New_York",
  "America/Detroit",
  "America/Kentucky/Louisville",
  "America/Kentucky/Monticello",
  "America/Indiana/Indianapolis",
  "America/Indiana/Vincennes",
  "America/Indiana/Winamac",
  "America/Indiana/Marengo",
  "America/Indiana/Petersburg",
  "America/Indiana/Vevay",
  "America/Indiana/Tell_City",
  "America/Indiana/Knox",
  "America/Chicago",
  "America/Menominee",
  "America/North_Dakota/Center",
  "America/North_Dakota/New_Salem",
  "America/North_Dakota/Beulah",
  "America/Denver",
  "America/Boise",
  "America/Phoenix",
  "America/Los_Angeles",
  "America/Anchorage",
  "America/Juneau",
  "America/Sitka",
  "America/Metlakatla",
  "America/Yakutat",
  "America/Nome",
  "America/Adak",
  "Pacific/Honolulu",
  "US/Eastern",
  "US/Central",
  "US/Mountain",
  "US/Pacific",
  "US/Alaska",
  "US/Hawaii",
  "US/Arizona",
]);

const CRAWLER_UA_RE =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|twitterbot|linkedinbot|feedico|applebot|duckduckbot|yandex|baiduspider|gptbot|oai-searchbot|chatgpt-user|perplexitybot|claudebot|anthropic-ai|google-extended|bytespider|ccbot|meta-externalagent/i;

export function isCrawlerUserAgent(userAgent: string | null | undefined): boolean {
  return !!userAgent && CRAWLER_UA_RE.test(userAgent);
}

export function isUsTimeZone(timeZone: string | null | undefined): boolean {
  return !!timeZone && US_TIMEZONES.has(timeZone);
}

export function isForceGlobalSearch(searchParams: URLSearchParams): boolean {
  if (searchParams.get("region")?.toLowerCase() === "global") return true;
  return FORCE_GLOBAL_PARAMS.some((k) => {
    const v = searchParams.get(k);
    return v === "1" || v === "true";
  });
}

export function extractGeoCountry(headers: Headers): string | null {
  for (const name of GEO_COUNTRY_HEADERS) {
    const raw = headers.get(name)?.trim().toUpperCase();
    if (raw && raw !== "XX" && raw !== "T1" && /^[A-Z]{2}$/.test(raw)) {
      return raw;
    }
  }
  return null;
}
