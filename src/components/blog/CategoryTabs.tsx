"use client";

import { useState } from "react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlogCategory } from "@/types";

export function CategoryTabs({ categories }: { categories: BlogCategory[] }) {
  const [active, setActive] = useState(categories[0]?.label ?? "All");
  return (
    <div className="flex flex-wrap gap-2.5">
      {categories.map((cat) => {
        const Icon = (Icons[cat.icon as keyof typeof Icons] ?? Icons.Circle) as React.ElementType;
        const isActive = active === cat.label;
        return (
          <button
            key={cat.label}
            onClick={() => setActive(cat.label)}
            className={cn(
              "flex min-w-20 flex-col items-center gap-1.5 rounded-xl border px-4 py-3 text-xs font-medium transition-colors",
              isActive ? "border-brand-200 bg-brand-50 text-brand-700" : "border-line bg-surface text-body hover:bg-canvas",
            )}
          >
            <Icon className="size-5" />
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
