import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { BrandWordmark } from "@/components/common/Logo";
import type { TrendingBrand } from "@/types";

export function TrendingBrandCard({ brand }: { brand: TrendingBrand }) {
  return (
    <Card interactive className="flex flex-col items-center p-4 text-center">
      <BrandWordmark name={brand.name} className="text-base" />
      <p className="mt-1 text-xs text-muted">{brand.couponCount} Coupons</p>
      <Link href="/stores" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700">
        View Store <ArrowRight className="size-3.5" />
      </Link>
    </Card>
  );
}
