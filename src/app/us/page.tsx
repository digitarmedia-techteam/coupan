import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { UsCouponsClient } from "@/components/us/UsCouponsClient";
import { SITE_NAME } from "@/lib/site";
import { getUsFeedicoCoupons } from "@/server/services/feedico";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${SITE_NAME} US — Verified US Coupons & Exclusive Deals`,
  description:
    "Discover verified US promo codes and live affiliate offers powered by Feedico on CrazyOffers.",
  alternates: { canonical: "/us" },
};

export default async function UsPage() {
  const result = await getUsFeedicoCoupons();

  return (
    <>
      <UsCouponsClient result={result} />
      <Footer variant="full" />
    </>
  );
}
