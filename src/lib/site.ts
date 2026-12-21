import type { Metadata } from "next";

/** Site-wide branding, canonical origin, and verification constants. */
export const SITE_NAME = "CrazyOffers";
export const SITE_URL = "https://crazyoffers.in";
export const SITE_DESCRIPTION =
  "Save more with verified coupons, promo codes, and exclusive deals from top brands on CrazyOffers.";
export const FEEDICO_SITE_VERIFICATION =
  "73ac7dd9c146508b576357b2b69adfee25827d205e83a3c4";

export const SITE_KEYWORDS = [
  "CrazyOffers",
  "verified coupons",
  "promo codes",
  "discount codes",
  "online deals",
  "cashback offers",
  "US coupon codes",
  "shopping discounts",
];

export const PUBLIC_ROUTES = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/us", changeFrequency: "daily", priority: 0.9 },
  { path: "/deals", changeFrequency: "daily", priority: 0.9 },
  { path: "/stores", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/edge", changeFrequency: "daily", priority: 0.8 },
] as const;

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  languages,
}: {
  title?: string;
  description: string;
  path: string;
  keywords?: string[];
  languages?: Record<string, string>;
}): Metadata {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Verified Coupons & Exclusive Deals`;
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;

  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url,
      title: fullTitle,
      description,
      images: [{ url: "/crazyoffers-logo.png", width: 1024, height: 512, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/crazyoffers-logo.png"],
    },
  };
}
