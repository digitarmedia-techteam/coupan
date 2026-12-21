import type { Coupon } from "@/types";

const FEEDICO_API_BASE = (process.env.FEEDICO_API_URL ?? "https://api.feedico.io").replace(/\/+$/, "");
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes — preserves monthly Feedico API quota
const FEEDICO_PAGE_SIZE = 60;

interface FeedicoMeCouponRow {
  id: string;
  networkName?: string | null;
  provider?: string;
  externalMerchantKey?: string;
  code?: string | null;
  title?: string | null;
  description?: string | null;
  endsAt?: string | null;
  offerUrl?: string | null;
}

interface FeedicoCatalogCouponRow {
  id: string;
  brandName?: string;
  provider?: string;
  code?: string;
  title?: string | null;
  description?: string | null;
  endsAt?: string | null;
  merchantWebsiteUrl?: string | null;
  goUrl?: string | null;
}

interface FeedicoCouponsResponse<T> {
  ok?: boolean;
  recordCount?: number;
  availableProviders?: string[];
  coupons?: T[];
  error?: string;
  message?: string;
}

export type FeedicoFetchResult =
  | {
      status: "ok";
      endpoint: "me" | "catalog";
      coupons: Coupon[];
      totalCount: number;
      providers: string[];
    }
  | { status: "missing_token"; coupons: []; totalCount: 0; providers: [] }
  | { status: "empty"; endpoint: "me" | "catalog"; coupons: []; totalCount: 0; providers: string[] }
  | {
      status: "error";
      reason: "unauthorized" | "rate_limited" | "unavailable";
      message: string;
      coupons: [];
      totalCount: 0;
      providers: [];
    };

declare global {
  var __feedicoUsCouponsResultCache:
    | { key: string; expiresAt: number; result: Extract<FeedicoFetchResult, { status: "ok" }> }
    | undefined;
}

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "store"
  );
}

function safeHttpUrl(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  try {
    const u = new URL(raw);
    return u.protocol === "http:" || u.protocol === "https:" ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

function formatExpiry(endsAt: string | null | undefined): { endsToday: boolean; endsLabel: string } {
  if (!endsAt) return { endsToday: false, endsLabel: "Limited time" };
  const parsed = new Date(endsAt);
  if (Number.isNaN(parsed.getTime()) || parsed.getUTCFullYear() >= 2035) {
    return { endsToday: false, endsLabel: "Limited time" };
  }
  const diffMs = parsed.getTime() - Date.now();
  if (diffMs >= 0 && diffMs <= 24 * 60 * 60 * 1000) {
    return { endsToday: true, endsLabel: "Ends Today" };
  }
  if (diffMs < 0) {
    return { endsToday: false, endsLabel: "Limited time" };
  }
  return {
    endsToday: false,
    endsLabel: `Ends ${parsed.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`,
  };
}

function mapMeCoupon(row: FeedicoMeCouponRow): Coupon | null {
  const code = row.code?.trim();
  if (!code) return null;
  const storeName = (row.networkName || row.externalMerchantKey || row.provider || "Featured Store").trim();
  const expiry = formatExpiry(row.endsAt);

  return {
    id: `feedico-me-${row.id}`,
    storeName,
    storeSlug: slugify(storeName),
    title: row.title?.trim() || `${storeName} Promo Code`,
    description: row.description?.trim() || `Apply code ${code} at ${storeName} checkout.`,
    code,
    verified: true,
    endsToday: expiry.endsToday,
    endsLabel: expiry.endsLabel,
    offerUrl: safeHttpUrl(row.offerUrl),
    provider: row.provider,
  };
}

function mapCatalogCoupon(row: FeedicoCatalogCouponRow): Coupon | null {
  const code = row.code?.trim();
  if (!code) return null;
  const storeName = (row.brandName || row.provider || "Featured Store").trim();
  const expiry = formatExpiry(row.endsAt);
  const website = safeHttpUrl(row.merchantWebsiteUrl);
  let fallbackDesc = `Apply code ${code} at ${storeName} checkout.`;
  if (website) {
    fallbackDesc = `Verified promo code for ${new URL(website).hostname.replace(/^www\./, "")}.`;
  }

  return {
    id: `feedico-cat-${row.id}`,
    storeName,
    storeSlug: slugify(storeName),
    title: row.title?.trim() || `${storeName} Promo Code`,
    description: row.description?.trim() || fallbackDesc,
    code,
    verified: true,
    endsToday: expiry.endsToday,
    endsLabel: expiry.endsLabel,
    offerUrl: safeHttpUrl(row.goUrl) ?? website,
    provider: row.provider,
  };
}

async function postFeedicoCoupons<T>(
  path: "/api/v1/me/coupons" | "/api/v1/catalog/coupons",
  token: string,
): Promise<{
  status: number;
  coupons: T[];
  recordCount: number;
  providers: string[];
  errorMessage?: string;
}> {
  const res = await fetch(`${FEEDICO_API_BASE}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ page: 1, pageSize: FEEDICO_PAGE_SIZE, includeInactive: false }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  let data: FeedicoCouponsResponse<T> = {};
  try {
    data = (await res.json()) as FeedicoCouponsResponse<T>;
  } catch {
    /* ignore non-JSON body */
  }

  if (!res.ok) {
    return {
      status: res.status,
      coupons: [],
      recordCount: 0,
      providers: [],
      errorMessage: data.message ?? data.error ?? `HTTP ${res.status}`,
    };
  }

  return {
    status: res.status,
    coupons: Array.isArray(data.coupons) ? data.coupons : [],
    recordCount: typeof data.recordCount === "number" ? data.recordCount : 0,
    providers: Array.isArray(data.availableProviders) ? data.availableProviders : [],
  };
}

/**
 * Fetches US coupons exclusively from Feedico: tries `/api/v1/me/coupons` first,
 * then falls back to `/api/v1/catalog/coupons` if empty.
 */
export async function getUsFeedicoCoupons(): Promise<FeedicoFetchResult> {
  const token = (process.env.FEEDICO_API_TOKEN ?? process.env.FEEDICO_API)?.trim();
  if (!token) {
    return { status: "missing_token", coupons: [], totalCount: 0, providers: [] };
  }

  const cacheKey = `${FEEDICO_API_BASE}:${token.slice(-8)}`;
  const cached = globalThis.__feedicoUsCouponsResultCache;
  if (cached && cached.key === cacheKey && cached.expiresAt > Date.now()) {
    return cached.result;
  }

  try {
    const meRes = await postFeedicoCoupons<FeedicoMeCouponRow>("/api/v1/me/coupons", token);
    if (meRes.status === 401) {
      return {
        status: "error",
        reason: "unauthorized",
        message: meRes.errorMessage ?? "Invalid Feedico API token.",
        coupons: [],
        totalCount: 0,
        providers: [],
      };
    }
    if (meRes.status === 429) {
      return {
        status: "error",
        reason: "rate_limited",
        message: meRes.errorMessage ?? "Monthly Feedico API quota exceeded.",
        coupons: [],
        totalCount: 0,
        providers: [],
      };
    }

    const meCoupons = meRes.coupons.map(mapMeCoupon).filter((c): c is Coupon => c !== null);
    if (meCoupons.length > 0) {
      const result: Extract<FeedicoFetchResult, { status: "ok" }> = {
        status: "ok",
        endpoint: "me",
        coupons: meCoupons,
        totalCount: meRes.recordCount || meCoupons.length,
        providers: meRes.providers,
      };
      globalThis.__feedicoUsCouponsResultCache = {
        key: cacheKey,
        expiresAt: Date.now() + CACHE_TTL_MS,
        result,
      };
      return result;
    }

    const catRes = await postFeedicoCoupons<FeedicoCatalogCouponRow>("/api/v1/catalog/coupons", token);
    if (catRes.status === 401) {
      return {
        status: "error",
        reason: "unauthorized",
        message: catRes.errorMessage ?? "Invalid Feedico API token.",
        coupons: [],
        totalCount: 0,
        providers: [],
      };
    }
    if (catRes.status === 429) {
      return {
        status: "error",
        reason: "rate_limited",
        message: catRes.errorMessage ?? "Monthly Feedico API quota exceeded.",
        coupons: [],
        totalCount: 0,
        providers: [],
      };
    }
    if (catRes.status >= 400) {
      return {
        status: "error",
        reason: "unavailable",
        message: catRes.errorMessage ?? "Feedico API is temporarily unavailable.",
        coupons: [],
        totalCount: 0,
        providers: [],
      };
    }

    const catCoupons = catRes.coupons.map(mapCatalogCoupon).filter((c): c is Coupon => c !== null);
    if (catCoupons.length > 0) {
      const result: Extract<FeedicoFetchResult, { status: "ok" }> = {
        status: "ok",
        endpoint: "catalog",
        coupons: catCoupons,
        totalCount: catRes.recordCount || catCoupons.length,
        providers: catRes.providers,
      };
      globalThis.__feedicoUsCouponsResultCache = {
        key: cacheKey,
        expiresAt: Date.now() + CACHE_TTL_MS,
        result,
      };
      return result;
    }

    return {
      status: "empty",
      endpoint: "catalog",
      coupons: [],
      totalCount: 0,
      providers: catRes.providers,
    };
  } catch (err) {
    console.error("Feedico coupon fetch failed:", err);
    return {
      status: "error",
      reason: "unavailable",
      message: "Unable to reach Feedico API right now.",
      coupons: [],
      totalCount: 0,
      providers: [],
    };
  }
}
