import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function VerifiedBadge({ label = "Verified", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-verified-bg px-2 py-0.5 text-xs font-semibold text-verified",
        className,
      )}
    >
      <Check className="size-3" strokeWidth={3} />
      {label}
    </span>
  );
}

export function Pill({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "danger" | "warning" | "brand";
}) {
  const tones = {
    neutral: "bg-canvas text-body border border-line",
    danger: "bg-danger-bg text-danger",
    warning: "bg-warning-bg text-warning",
    brand: "bg-brand-50 text-brand-700",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}
