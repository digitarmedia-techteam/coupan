"use client";

import { Flame } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { Pill } from "@/components/ui/Badge";
import { HeroCouponCard } from "@/components/home/HeroCouponCard";
import type { HeroCoupon } from "@/types";

const POPULAR = ["Shoes", "Electronics", "Travel", "Fashion"];

export function HomeHero({ heroCoupon }: { heroCoupon: HeroCoupon }) {
  return (
    <section className="pt-10 pb-12 sm:pt-14">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Pill tone="warning" className="mb-5"><Flame className="size-3.5" /> Trending Now</Pill>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Save More With <span className="text-brand-600">Verified Coupons</span> &amp; Exclusive Deals
          </h1>
          <p className="mt-5 max-w-lg text-base text-body">
            Join thousands of smart shoppers saving money every day. Find the best promo codes,
            discounts, and cashback offers for your favorite brands.
          </p>

          <div className="mt-7 flex max-w-lg flex-col gap-2 sm:flex-row">
            <SearchInput placeholder="Search for brands (eg. Nike, Amazon...)" className="flex-1" />
            <Button size="lg">Find Deals</Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-ink">Popular:</span>
            {POPULAR.map((p) => (
              <button key={p} className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-body hover:border-brand-200 hover:text-brand-700">
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:pl-6">
          <HeroCouponCard coupon={heroCoupon} />
        </div>
      </Container>
    </section>
  );
}
