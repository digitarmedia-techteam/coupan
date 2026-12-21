import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { ShoppingGuide } from "@/types";

export function ShoppingGuideCard({ guide }: { guide: ShoppingGuide }) {
  const Icon = (Icons[guide.icon as keyof typeof Icons] ?? Icons.BookOpen) as React.ElementType;
  return (
    <Card interactive className="flex gap-4 p-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: guide.tint }}>
        <Icon className="size-6 text-ink" />
      </span>
      <div>
        <h3 className="text-sm font-bold text-ink">{guide.title}</h3>
        <p className="mt-1 text-xs text-body">{guide.description}</p>
        <Link href="#" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700">
          Read Guide <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </Card>
  );
}
