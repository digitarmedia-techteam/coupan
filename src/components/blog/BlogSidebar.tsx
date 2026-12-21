import Link from "next/link";
import { Flame, Tag, CalendarDays, ArrowRight } from "lucide-react";
import type { TrendingArticle, UpcomingSale } from "@/types";

export function BlogSidebarColumns({
  trending, tags, sales,
}: {
  trending: TrendingArticle[];
  tags: string[];
  sales: UpcomingSale[];
}) {
  return (
    <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-3">
      <div>
        <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
          <Flame className="size-4 text-warning" /> Trending This Week
        </h3>
        <ol className="mt-4 space-y-3">
          {trending.map((t) => (
            <li key={t.rank} className="flex gap-3">
              <span className="text-sm font-bold text-brand-600">{t.rank}</span>
              <div>
                <p className="text-sm font-medium text-ink">{t.title}</p>
                <p className="text-xs text-muted">{t.readMinutes} min read</p>
              </div>
            </li>
          ))}
        </ol>
        <Link href="#" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
          View All Articles <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div>
        <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
          <Tag className="size-4 text-brand-600" /> Popular Tags
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-body hover:border-brand-200 hover:text-brand-700">
              {tag}
            </span>
          ))}
        </div>
        <Link href="#" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
          View All Tags <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div>
        <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
          <CalendarDays className="size-4 text-brand-600" /> Upcoming Sales
        </h3>
        <ul className="mt-4 space-y-3">
          {sales.map((s) => (
            <li key={s.name} className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-ink">{s.name}</span>
              <span className="shrink-0 text-xs text-muted">{s.window}</span>
            </li>
          ))}
        </ul>
        <Link href="#" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
          View All Sales <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
