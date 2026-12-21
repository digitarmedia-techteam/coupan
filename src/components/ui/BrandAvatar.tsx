import { cn } from "@/lib/utils";

/** Circular initial-based brand avatar used on the Stores grid. */
export function BrandAvatar({
  initials,
  color,
  size = "md",
  className,
}: {
  initials: string;
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "size-9 text-xs", md: "size-12 text-sm", lg: "size-16 text-lg" };
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-bold text-white",
        sizes[size],
        className,
      )}
      style={{ backgroundColor: color }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

/** Square logo tile used on the Deals rows. */
export function BrandTile({
  initials,
  variantLabel,
  color,
  className,
}: {
  initials: string;
  variantLabel?: string;
  color: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex size-16 shrink-0 flex-col items-center justify-center rounded-xl border border-line bg-surface font-bold leading-none",
        className,
      )}
      style={{ color }}
      aria-hidden
    >
      <span className="text-2xl">{initials}</span>
      {variantLabel && <span className="mt-0.5 text-[0.6rem] font-semibold tracking-wide">{variantLabel}</span>}
    </span>
  );
}
