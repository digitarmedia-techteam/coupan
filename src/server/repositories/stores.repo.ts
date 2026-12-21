import type { RowDataPacket } from "mysql2";
import { query } from "@/lib/db";
import type { Store, TrendingBrand } from "@/types";

interface StoreRow extends RowDataPacket {
  slug: string; name: string; initials: string; brand_color: string;
  description: string; category: string; active_deals: number; verified: number;
}

export async function getStores(): Promise<Store[]> {
  const rows = await query<StoreRow>(
    "SELECT slug, name, initials, brand_color, description, category, active_deals, verified FROM stores ORDER BY sort_order",
  );
  return rows.map((r) => ({
    slug: r.slug, name: r.name, initials: r.initials, brandColor: r.brand_color,
    description: r.description, category: r.category, activeDeals: r.active_deals,
    verified: !!r.verified,
  }));
}

interface TrendingRow extends RowDataPacket { name: string; slug: string; coupon_count: number; }
export async function getTrendingBrands(): Promise<TrendingBrand[]> {
  const rows = await query<TrendingRow>(
    "SELECT name, slug, coupon_count FROM trending_brands ORDER BY sort_order",
  );
  return rows.map((r) => ({ name: r.name, slug: r.slug, couponCount: r.coupon_count }));
}

interface TrustedRow extends RowDataPacket { name: string; }
export async function getTrustedBrands(): Promise<string[]> {
  const rows = await query<TrustedRow>("SELECT name FROM trusted_brands ORDER BY sort_order");
  return rows.map((r) => r.name);
}
