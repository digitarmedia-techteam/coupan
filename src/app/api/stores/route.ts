import { NextResponse } from "next/server";
import { getStores, getTrendingBrands, getTrustedBrands } from "@/server/repositories/stores.repo";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [stores, trendingBrands, trustedBrands] = await Promise.all([
      getStores(), getTrendingBrands(), getTrustedBrands(),
    ]);
    return NextResponse.json({ stores, trendingBrands, trustedBrands });
  } catch (err) {
    console.error("GET /api/stores", err);
    return NextResponse.json({ error: "Failed to load stores" }, { status: 500 });
  }
}
