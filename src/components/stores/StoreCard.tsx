"use client";

import { useState } from "react";
import { ExternalLink, Heart, BadgeCheck, ShoppingBag } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { BrandAvatar } from "@/components/ui/BrandAvatar";
import { cn } from "@/lib/utils";
import type { Store } from "@/types";

export function StoreCard({ store }: { store: Store }) {
  const [saved, setSaved] = useState(false);

  return (
    <Card interactive className="flex flex-col items-center p-6 text-center">
      <BrandAvatar initials={store.initials} color={store.brandColor} size="lg" />

      <div className="mt-4 flex items-center gap-1.5">
        <h3 className="text-lg font-bold text-ink">{store.name}</h3>
        {store.verified && <BadgeCheck className="size-4.5 text-brand-600" />}
      </div>

      <p className="mt-2 text-sm text-body">{store.description}</p>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-md border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-body">
          <ShoppingBag className="size-3.5" /> Active Deals
        </span>
        <span className="inline-flex items-center rounded-md border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-body">
          {store.category}
        </span>
      </div>

      <div className="mt-5 w-full space-y-2">
        <a
          href="#"
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-brand-600 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Visit Store <ExternalLink className="size-4" />
        </a>
        <button
          onClick={() => setSaved((v) => !v)}
          aria-pressed={saved}
          className={cn(
            "flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] border text-sm font-semibold transition-colors",
            saved ? "border-brand-200 bg-brand-50 text-brand-700" : "border-line bg-surface text-ink hover:bg-canvas",
          )}
        >
          <Heart className={cn("size-4", saved && "fill-brand-600 text-brand-600")} />
          {saved ? "Saved" : "Save Store"}
        </button>
      </div>
    </Card>
  );
}
