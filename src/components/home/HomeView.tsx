import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HomeHero } from "@/components/home/HomeHero";
import { TrustBar } from "@/components/home/TrustBar";
import { CouponCard } from "@/components/home/CouponCard";
import { Footer } from "@/components/layout/Footer";
import { BrandWordmark } from "@/components/common/Logo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { buildOfferListSchema, GLOBAL_FAQS } from "@/lib/seo";
import { getFeaturedCoupons, getHeroCoupon, getTrustBar } from "@/server/repositories/coupons.repo";
import { getTrustedBrands } from "@/server/repositories/stores.repo";

export async function HomeView() {
  const [heroCoupon, featuredCoupons, trustBar, trustedBrands] = await Promise.all([
    getHeroCoupon(),
    getFeaturedCoupons(),
    getTrustBar(),
    getTrustedBrands(),
  ]);

  return (
    <>
      <JsonLd
        data={buildOfferListSchema({
          name: "Featured Coupons on cheaperbox.com",
          path: "/",
          coupons: featuredCoupons,
        })}
      />
      {heroCoupon && <HomeHero heroCoupon={heroCoupon} />}

      <Container className="pb-4">
        <TrustBar items={trustBar} />
      </Container>

      <section className="py-14">
        <Container>
          <SectionHeader
            title="Featured Coupons"
            subtitle="Discover verified coupon codes and exclusive discounts from top brands."
            action={{ label: "View All Coupons", href: "/deals" }}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCoupons.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/deals" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
              Load more coupons <ChevronDown className="size-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="rounded-[var(--radius-card)] border border-line bg-surface px-6 py-8">
            <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted">
              Trusted by millions at these top stores
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {trustedBrands.map((name) => (
                <BrandWordmark key={name} name={name} className="text-base text-muted" />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FaqSection faqs={GLOBAL_FAQS} />

      <Footer variant="full" />
    </>
  );
}
