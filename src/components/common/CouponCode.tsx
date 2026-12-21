"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function CouponCode({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      onClick={copy}
      aria-label={`Copy code ${code}`}
      className={cn(
        "group flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] border border-dashed border-brand-300 bg-brand-50/40 px-3 py-2 text-sm font-semibold tracking-wide text-ink",
        className,
      )}
    >
      {code}
      {copied ? <Check className="size-4 text-verified" /> : <Copy className="size-4 text-muted group-hover:text-brand-600" />}
    </button>
  );
}
