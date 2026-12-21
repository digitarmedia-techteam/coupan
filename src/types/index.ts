// ============================================================
// CouponHub — shared domain types
// ============================================================

export interface Store {
  slug: string;
  name: string;
  initials: string;
  /** Tailwind-friendly hex used for the avatar background */
  brandColor: string;
  description: string;
  category: string;
  activeDeals: number;
  verified: boolean;
}

export interface Coupon {
  id: string;
  storeName: string;
  storeSlug: string;
  /** e.g. "20% OFF Electronics" */
  title: string;
  description: string;
  code: string;
  verified: boolean;
  endsToday: boolean;
  offerUrl?: string;
  endsLabel?: string;
  provider?: string;
}

export interface HeroCoupon {
  storeName: string;
  headline: string; // "50% OFF Storewide"
  code: string;
  verified: boolean;
  endsToday: boolean;
  imageAlt: string;
}

export interface Deal {
  id: string;
  storeName: string;
  storeSlug: string;
  variantLabel?: string; // "FWD", "Now", "Luxury", "Wallet"
  description: string;
  activeCoupons: number;
  avgDiscount: number; // percent
  verified: boolean;
  category: "Fashion" | "Lifestyle" | "Home";
  couponType: "Promo Code" | "Sale";
  featured: boolean;
  expiringSoon: boolean;
  banner: {
    headline: string; // "FLAT 20% OFF"
    caption: string; // "On Top Brands"
    tint: string; // background hex for the promo banner
  };
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryTint: string;
  readMinutes: number;
  publishedAgo: string;
}

export interface ShoppingGuide {
  slug: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  tint: string;
}

export interface TrendingArticle {
  rank: number;
  title: string;
  readMinutes: number;
}

export interface UpcomingSale {
  name: string;
  window: string; // "10 Aug – 15 Aug"
}

export interface BlogCategory {
  label: string;
  icon: string; // lucide icon name
}

export interface TrendingBrand {
  name: string;
  slug: string;
  couponCount: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}
