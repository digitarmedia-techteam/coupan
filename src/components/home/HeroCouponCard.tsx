import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { VerifiedBadge, Pill } from "@/components/ui/Badge";
import type { HeroCoupon } from "@/types";

export function HeroCouponCard({ coupon }: { coupon: HeroCoupon }) {
  return (
    <div className="relative">
      {/* Product image placeholder — swap for real imagery when available */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-t-[var(--radius-card)] bg-gradient-to-br from-brand-100 via-brand-50 to-white sm:h-64">
        <span className="text-sm font-medium text-brand-400">Featured product</span>
        {coupon.endsToday && <Pill tone="danger" className="absolute right-4 top-4">Ends Today</Pill>}
      </div>

      <Card className="-mt-8 rounded-t-none border-t-0 p-6 shadow-[var(--shadow-card-hover)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-ink">{coupon.headline}</h3>
            <p className="text-sm text-body">{coupon.storeName}</p>
          </div>
          {coupon.verified && <VerifiedBadge />}
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <span className="flex-1 rounded-[var(--radius-btn)] border border-dashed border-brand-400 bg-brand-50/40 px-4 py-2.5 text-center text-sm font-bold tracking-widest text-brand-700">
            {coupon.code}
          </span>
          <Button>Shop Now</Button>
        </div>
      </Card>
    </div>
  );
}
