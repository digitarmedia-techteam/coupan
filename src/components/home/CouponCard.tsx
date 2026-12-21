import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { VerifiedBadge } from "@/components/ui/Badge";
import { CouponCode } from "@/components/common/CouponCode";
import { BrandWordmark } from "@/components/common/Logo";
import type { Coupon } from "@/types";

export function CouponCard({ coupon }: { coupon: Coupon }) {
  return (
    <Card interactive className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <BrandWordmark name={coupon.storeName} className="text-base" />
        {coupon.verified && <VerifiedBadge />}
      </div>

      <h3 className="mt-4 text-base font-bold text-ink">{coupon.title}</h3>
      <p className="mt-1 text-sm text-body">{coupon.description}</p>

      <div className="mt-4">
        <CouponCode code={coupon.code} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-4">
        <span className="text-xs font-medium text-muted">
          {coupon.endsLabel ?? (coupon.endsToday ? "Ends Today" : "Limited time")}
        </span>
        {coupon.offerUrl ? (
          <a
            href={coupon.offerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center rounded-[var(--radius-btn)] bg-brand-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Get Deal
          </a>
        ) : (
          <Button size="sm">Show Coupon</Button>
        )}
      </div>
    </Card>
  );
}
