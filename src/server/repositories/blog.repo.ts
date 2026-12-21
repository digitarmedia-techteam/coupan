import type { RowDataPacket } from "mysql2";
import { query, queryOne } from "@/lib/db";
import type {
  Article, BlogCategory, ShoppingGuide, TrendingArticle, UpcomingSale,
} from "@/types";

interface ArticleRow extends RowDataPacket {
  slug: string; title: string; excerpt: string; category: string;
  category_tint: string; read_minutes: number; published_ago: string;
}
const toArticle = (r: ArticleRow): Article => ({
  slug: r.slug, title: r.title, excerpt: r.excerpt, category: r.category,
  categoryTint: r.category_tint, readMinutes: r.read_minutes, publishedAgo: r.published_ago,
});

export async function getFeaturedArticle(): Promise<Article | null> {
  const r = await queryOne<ArticleRow>(
    "SELECT slug, title, excerpt, category, category_tint, read_minutes, published_ago FROM articles WHERE kind='featured' ORDER BY sort_order LIMIT 1",
  );
  return r ? toArticle(r) : null;
}

export async function getLatestArticles(): Promise<Article[]> {
  const rows = await query<ArticleRow>(
    "SELECT slug, title, excerpt, category, category_tint, read_minutes, published_ago FROM articles WHERE kind='latest' ORDER BY sort_order",
  );
  return rows.map(toArticle);
}

interface GuideRow extends RowDataPacket { slug: string; title: string; description: string; icon: string; tint: string; }
export async function getShoppingGuides(): Promise<ShoppingGuide[]> {
  const rows = await query<GuideRow>("SELECT slug, title, description, icon, tint FROM shopping_guides ORDER BY sort_order");
  return rows.map((r) => ({ slug: r.slug, title: r.title, description: r.description, icon: r.icon, tint: r.tint }));
}

interface CatRow extends RowDataPacket { label: string; icon: string; }
export async function getBlogCategories(): Promise<BlogCategory[]> {
  const rows = await query<CatRow>("SELECT label, icon FROM blog_categories ORDER BY sort_order");
  return rows.map((r) => ({ label: r.label, icon: r.icon }));
}

interface TrendingRow extends RowDataPacket { rank_no: number; title: string; read_minutes: number; }
export async function getTrendingThisWeek(): Promise<TrendingArticle[]> {
  const rows = await query<TrendingRow>("SELECT rank_no, title, read_minutes FROM trending_articles ORDER BY rank_no");
  return rows.map((r) => ({ rank: r.rank_no, title: r.title, readMinutes: r.read_minutes }));
}

interface LabelRow extends RowDataPacket { label: string; }
export async function getBlogPopularTags(): Promise<string[]> {
  const rows = await query<LabelRow>("SELECT label FROM blog_popular_tags ORDER BY sort_order");
  return rows.map((r) => r.label);
}
export async function getBlogTags(): Promise<string[]> {
  const rows = await query<LabelRow>("SELECT label FROM blog_tags ORDER BY sort_order");
  return rows.map((r) => r.label);
}

interface SaleRow extends RowDataPacket { name: string; window_label: string; }
export async function getUpcomingSales(): Promise<UpcomingSale[]> {
  const rows = await query<SaleRow>("SELECT name, window_label FROM upcoming_sales ORDER BY sort_order");
  return rows.map((r) => ({ name: r.name, window: r.window_label }));
}
