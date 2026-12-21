import { NextResponse } from "next/server";
import { getDeals } from "@/server/repositories/deals.repo";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ deals: await getDeals() });
  } catch (err) {
    console.error("GET /api/deals", err);
    return NextResponse.json({ error: "Failed to load deals" }, { status: 500 });
  }
}
