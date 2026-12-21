import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Article } from "@/types";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Card interactive className="flex flex-col overflow-hidden">
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-brand-50 to-canvas">
        <span className="text-xs text-muted">Article image</span>
        <span
          className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white"
          style={{ backgroundColor: article.categoryTint }}
        >
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-ink">{article.title}</h3>
        <p className="mt-1.5 text-sm text-body">{article.excerpt}</p>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {article.readMinutes} min read</span>
          <span>{article.publishedAgo}</span>
        </div>
        <Link href="#" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
          Read More <ArrowRight className="size-4" />
        </Link>
      </div>
    </Card>
  );
}
