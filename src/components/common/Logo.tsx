import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/site";

/** Brand image mark shared across navbar, footer, and auth modal. */
export function LogoMark({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/crazyoffers-logo.png"
      alt={SITE_NAME}
      width={1024}
      height={512}
      priority={priority}
      className={cn("h-16 w-auto object-contain", className)}
    />
  );
}

export function Logo({
  className,
  imageClassName,
  inverted = false,
}: {
  className?: string;
  imageClassName?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_NAME} home`}
      className={cn(
        "inline-flex shrink-0 items-center",
        inverted && "rounded-xl bg-surface px-3 py-1.5 shadow-sm",
        className,
      )}
    >
      <LogoMark priority className={imageClassName} />
    </Link>
  );
}

/** Small text wordmark used inside coupon/store cards in place of trademarked logos. */
export function BrandWordmark({ name, className }: { name: string; className?: string }) {
  return <span className={cn("text-lg font-extrabold tracking-tight text-ink", className)}>{name}</span>;
}
