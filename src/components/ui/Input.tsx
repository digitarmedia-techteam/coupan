"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-[var(--radius-btn)] border border-line bg-surface px-4 text-sm text-ink placeholder:text-muted focus:border-brand-400 focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

export function SearchInput({
  className,
  rounded = "lg",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { rounded?: "lg" | "full" }) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted" />
      <input
        className={cn(
          "h-11 w-full border border-line bg-surface pl-11 pr-4 text-sm text-ink placeholder:text-muted focus:border-brand-400 focus:outline-none",
          rounded === "full" ? "rounded-full" : "rounded-[var(--radius-btn)]",
        )}
        {...props}
      />
    </div>
  );
}
