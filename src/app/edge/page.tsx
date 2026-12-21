import type { Metadata } from "next";
import { OfferWallClient } from "@/components/edge/OfferWallClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Offer Wall",
  description: "Explore curated rewards and partner offers on the cheaperbox.com offer wall.",
  path: "/edge",
  keywords: ["offer wall", "rewards", "cheaperbox.com offers"],
});

export default function EdgeOfferWallPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Offer Wall", path: "/edge" },
        ])}
      />
      <OfferWallClient />
    </>
  );
}
