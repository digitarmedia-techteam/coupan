import { NextResponse } from "next/server";
import { getFeaturedCoupons, getHeroCoupon, getTrustBar } from "@/server/repositories/coupons.repo";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [featured, hero, trustBar] = await Promise.all([
      getFeaturedCoupons(), getHeroCoupon(), getTrustBar(),
    ]);
    return NextResponse.json({ hero, featured, trustBar });
  } catch (err) {
    console.error("GET /api/coupons", err);
    return NextResponse.json({ error: "Failed to load coupons" }, { status: 500 });
  }
}
