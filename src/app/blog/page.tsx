import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedArticle } from "@/components/blog/FeaturedArticle";
import { CategoryTabs } from "@/components/blog/CategoryTabs";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { TrendingBrandCard } from "@/components/blog/TrendingBrandCard";
import { ShoppingGuideCard } from "@/components/blog/ShoppingGuideCard";
import { BlogSidebarColumns } from "@/components/blog/BlogSidebar";
import { Newsletter } from "@/components/common/Newsletter";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBlogSchema, buildBreadcrumbSchema } from "@/lib/seo";
import { buildPageMetadata } from "@/lib/site";
import {
  getFeaturedArticle, getLatestArticles, getShoppingGuides, getBlogCategories,
  getTrendingThisWeek, getBlogPopularTags, getBlogTags, getUpcomingSales,
} from "@/server/repositories/blog.repo";
import { getTrendingBrands } from "@/server/repositories/stores.repo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = buildPageMetadata({
  title: "Blog",
  description: "Shopping guides, money-saving tips, and sale alerts from cheaperbox.com.",
  path: "/blog",
  keywords: ["shopping guides", "saving tips", "sale alerts", "cheaperbox.com blog"],
});

export default async function BlogPage() {
  const [
    featuredArticle, latestArticles, guides, categories,
    trendingThisWeek, popularTags, tags, sales, trendingBrands,
  ] = await Promise.all([
    getFeaturedArticle(), getLatestArticles(), getShoppingGuides(), getBlogCategories(),
    getTrendingThisWeek(), getBlogPopularTags(), getBlogTags(), getUpcomingSales(), getTrendingBrands(),
  ]);

  const allArticles = [...(featuredArticle ? [featuredArticle] : []), ...latestArticles];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <JsonLd data={buildBlogSchema(allArticles)} />
      <BlogHero popularTags={popularTags} />

      <section className="py-12">
        <Container className="space-y-14">
          {featuredArticle && (
            <div>
              <SectionHeader title="Featured Article" action={{ label: "View All", href: "#" }} />
              <FeaturedArticle article={featuredArticle} />
            </div>
          )}

          <div>
            <SectionHeader title="Explore by Category" action={{ label: "View All Categories", href: "#" }} />
            <CategoryTabs categories={categories} />
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Latest Articles</h2>
              <span className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-line bg-surface px-3 py-2 text-sm text-body">
                Latest <ChevronDown className="size-4" />
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {latestArticles.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </div>

          <div>
            <SectionHeader title="Trending Brands" action={{ label: "View All Stores", href: "/stores" }} />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {trendingBrands.map((b) => <TrendingBrandCard key={b.slug} brand={b} />)}
            </div>
          </div>

          <div>
            <SectionHeader title="Shopping Guides" action={{ label: "View All Guides", href: "#" }} />
            <div className="grid gap-5 md:grid-cols-3">
              {guides.map((g) => <ShoppingGuideCard key={g.slug} guide={g} />)}
            </div>
          </div>

          <BlogSidebarColumns trending={trendingThisWeek} tags={tags} sales={sales} />
        </Container>
      </section>

      <Newsletter />
      <Footer variant="full" />
    </>
  );
}
