import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { UsCouponsClient } from "@/components/us/UsCouponsClient";
import { buildBreadcrumbSchema, buildOfferListSchema, US_FAQS } from "@/lib/seo";
import { buildPageMetadata, SITE_NAME } from "@/lib/site";
import { getUsFeedicoCoupons } from "@/server/services/feedico";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_NAME} US — Verified US Coupons & Exclusive Deals`,
  description:
    "Discover verified US promo codes, affiliate discounts, and live deals powered by Feedico on cheaperbox.com.",
  path: "/us",
  keywords: ["US promo codes", "US coupons", "cheaperbox.com US", "verified discount codes USA"],
  languages: {
    "en-US": "/us",
    "x-default": "/",
  },
});

export default async function UsPage() {
  const result = await getUsFeedicoCoupons();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "US Coupons", path: "/us" },
        ])}
      />
      {result.status === "ok" && (
        <JsonLd
          data={buildOfferListSchema({
            name: "Verified US Coupons on cheaperbox.com",
            path: "/us",
            coupons: result.coupons,
          })}
        />
      )}
      <UsCouponsClient result={result} />
      <FaqSection
        title="US Coupons FAQ"
        subtitle="Answers about finding and applying US promo codes on cheaperbox.com."
        faqs={US_FAQS}
      />
      <Footer variant="full" />
    </>
  );
}
