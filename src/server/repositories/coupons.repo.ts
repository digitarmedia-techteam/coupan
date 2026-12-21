import type { RowDataPacket } from "mysql2";
import { query, queryOne } from "@/lib/db";
import type { Coupon, HeroCoupon } from "@/types";

interface CouponRow extends RowDataPacket {
  id: string; store_name: string; store_slug: string; title: string | null;
  description: string | null; headline: string | null; image_alt: string | null;
  code: string; verified: number; ends_today: number;
}

export async function getFeaturedCoupons(): Promise<Coupon[]> {
  const rows = await query<CouponRow>(
    "SELECT id, store_name, store_slug, title, description, code, verified, ends_today FROM coupons WHERE kind = 'featured' ORDER BY sort_order",
  );
  return rows.map((r) => ({
    id: r.id, storeName: r.store_name, storeSlug: r.store_slug,
    title: r.title ?? "", description: r.description ?? "",
    code: r.code, verified: !!r.verified, endsToday: !!r.ends_today,
  }));
}

export async function getHeroCoupon(): Promise<HeroCoupon | null> {
  const r = await queryOne<CouponRow>(
    "SELECT store_name, headline, image_alt, code, verified, ends_today FROM coupons WHERE kind = 'hero' LIMIT 1",
  );
  if (!r) return null;
  return {
    storeName: r.store_name, headline: r.headline ?? "", code: r.code,
    verified: !!r.verified, endsToday: !!r.ends_today, imageAlt: r.image_alt ?? "",
  };
}

interface TrustRow extends RowDataPacket { icon: string; title: string; caption: string; }
export async function getTrustBar() {
  const rows = await query<TrustRow>("SELECT icon, title, caption FROM trust_bar ORDER BY sort_order");
  return rows.map((r) => ({ icon: r.icon, title: r.title, caption: r.caption }));
}
