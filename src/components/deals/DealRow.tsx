import { Card } from "@/components/ui/Card";
import { BrandTile } from "@/components/ui/BrandAvatar";
import { VerifiedBadge } from "@/components/ui/Badge";
import type { Deal } from "@/types";

// Brand accent for the square logo tile (cosmetic — deals are Myntra-family here).
const TILE_COLORS: Record<string, string> = { Myntra: "#ec4899" };
function tileColor(storeName: string) {
  return TILE_COLORS[storeName] ?? "#2563eb";
}

/** Choose readable text color depending on the banner tint darkness. */
function isDark(hex: string) {
  const c = hex.replace("#", "");
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

export function DealRow({ deal }: { deal: Deal }) {
  const dark = isDark(deal.banner.tint);
  const displayName = deal.variantLabel ? `${deal.storeName} ${deal.variantLabel}` : deal.storeName;

  return (
    <Card interactive className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
      <BrandTile initials="M" variantLabel={deal.variantLabel} color={tileColor(deal.storeName)} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold text-ink">{displayName}</h3>
          {deal.verified && <VerifiedBadge label="Verified Store" />}
        </div>
        <p className="mt-1 text-sm text-body">{deal.description}</p>
        <p className="mt-3 text-sm text-body">
          <span className="font-semibold text-ink">{deal.activeCoupons} Active Coupons</span>
          <span className="mx-2 text-muted">•</span>
          Avg. Discount: {deal.avgDiscount}%
        </p>
      </div>

      <div
        className="flex h-24 w-full items-center rounded-xl px-5 sm:w-64"
        style={{ backgroundColor: deal.banner.tint, color: dark ? "#ffffff" : "#111827" }}
      >
        <div>
          <p className="text-lg font-extrabold leading-tight">{deal.banner.headline}</p>
          <p className="text-xs opacity-80">{deal.banner.caption}</p>
        </div>
      </div>
    </Card>
  );
}
