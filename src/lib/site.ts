/** Site-wide branding, canonical origin, and verification constants. */
export const SITE_NAME = "CrazyOffers";
export const SITE_URL = "https://crazyoffers.in";
export const SITE_DESCRIPTION =
  "Save more with verified coupons and exclusive deals from your favorite brands. Find the best promo codes, discounts, and cashback offers.";
export const FEEDICO_SITE_VERIFICATION =
  "73ac7dd9c146508b576357b2b69adfee25827d205e83a3c4";

export const PUBLIC_ROUTES = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/us", changeFrequency: "daily", priority: 0.9 },
  { path: "/deals", changeFrequency: "daily", priority: 0.9 },
  { path: "/stores", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/edge", changeFrequency: "daily", priority: 0.8 },
] as const;
