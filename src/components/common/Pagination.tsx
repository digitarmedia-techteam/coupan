"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({ pages = 3, current = 1 }: { pages?: number; current?: number }) {
  return (
    <nav className="flex items-center justify-between gap-2" aria-label="Pagination">
      <button className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-line bg-surface px-3 py-2 text-sm font-medium text-body hover:bg-canvas disabled:opacity-50" disabled={current === 1}>
        <ChevronLeft className="size-4" /> Previous
      </button>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            aria-current={p === current ? "page" : undefined}
            className={cn(
              "size-9 rounded-[var(--radius-btn)] text-sm font-medium transition-colors",
              p === current ? "bg-brand-600 text-white" : "border border-line bg-surface text-body hover:bg-canvas",
            )}
          >
            {p}
          </button>
        ))}
        <span className="px-1 text-muted">…</span>
      </div>

      <button className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-line bg-surface px-3 py-2 text-sm font-medium text-body hover:bg-canvas">
        Next <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
