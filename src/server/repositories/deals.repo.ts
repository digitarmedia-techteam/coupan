import type { RowDataPacket } from "mysql2";
import { query } from "@/lib/db";
import type { Deal } from "@/types";

interface DealRow extends RowDataPacket {
  id: string; store_name: string; store_slug: string; variant_label: string | null;
  description: string; active_coupons: number; avg_discount: number; verified: number;
  category: Deal["category"]; coupon_type: Deal["couponType"]; featured: number;
  expiring_soon: number; banner_headline: string; banner_caption: string; banner_tint: string;
}

export async function getDeals(): Promise<Deal[]> {
  const rows = await query<DealRow>(
    `SELECT id, store_name, store_slug, variant_label, description, active_coupons,
            avg_discount, verified, category, coupon_type, featured, expiring_soon,
            banner_headline, banner_caption, banner_tint
     FROM deals ORDER BY sort_order`,
  );
  return rows.map((r) => ({
    id: r.id, storeName: r.store_name, storeSlug: r.store_slug,
    variantLabel: r.variant_label ?? undefined, description: r.description,
    activeCoupons: r.active_coupons, avgDiscount: r.avg_discount, verified: !!r.verified,
    category: r.category, couponType: r.coupon_type, featured: !!r.featured,
    expiringSoon: !!r.expiring_soon,
    banner: { headline: r.banner_headline, caption: r.banner_caption, tint: r.banner_tint },
  }));
}
