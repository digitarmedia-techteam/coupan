import type { Metadata } from "next";
import { OfferWallClient } from "@/components/edge/OfferWallClient";

export const metadata: Metadata = {
  title: "Offer Wall",
  description: "Explore offers and rewards on CrazyOffers.",
  alternates: { canonical: "/edge" },
};

export default function EdgeOfferWallPage() {
  return <OfferWallClient />;
}
