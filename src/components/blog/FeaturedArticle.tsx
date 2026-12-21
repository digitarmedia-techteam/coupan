import { Clock, RefreshCw, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Badge";
import type { Article } from "@/types";

export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <Card className="grid overflow-hidden md:grid-cols-2">
      <div className="flex min-h-56 items-center justify-center bg-gradient-to-br from-brand-100 to-brand-50">
        <span className="text-sm text-brand-400">Featured image</span>
      </div>
      <div className="flex flex-col justify-center p-8">
        <Pill tone="brand" className="w-fit">{article.category}</Pill>
        <h3 className="mt-4 text-2xl font-bold text-ink">{article.title}</h3>
        <p className="mt-2 text-sm text-body">{article.excerpt}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {article.readMinutes} min read</span>
          <span className="inline-flex items-center gap-1"><RefreshCw className="size-3.5" /> {article.publishedAgo}</span>
        </div>
        <Button className="mt-6 w-fit">Read Article <ArrowRight className="size-4" /></Button>
      </div>
    </Card>
  );
}
