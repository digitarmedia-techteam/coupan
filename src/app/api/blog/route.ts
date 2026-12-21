import { NextResponse } from "next/server";
import {
  getFeaturedArticle, getLatestArticles, getShoppingGuides, getBlogCategories,
  getTrendingThisWeek, getBlogPopularTags, getBlogTags, getUpcomingSales,
} from "@/server/repositories/blog.repo";
import { getTrendingBrands } from "@/server/repositories/stores.repo";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [
      featuredArticle, latestArticles, guides, categories,
      trendingThisWeek, popularTags, tags, sales, trendingBrands,
    ] = await Promise.all([
      getFeaturedArticle(), getLatestArticles(), getShoppingGuides(), getBlogCategories(),
      getTrendingThisWeek(), getBlogPopularTags(), getBlogTags(), getUpcomingSales(), getTrendingBrands(),
    ]);
    return NextResponse.json({
      featuredArticle, latestArticles, guides, categories,
      trendingThisWeek, popularTags, tags, sales, trendingBrands,
    });
  } catch (err) {
    console.error("GET /api/blog", err);
    return NextResponse.json({ error: "Failed to load blog" }, { status: 500 });
  }
}
