"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { NAV_LINKS } from "@/data/navigation";
import { useAuthModal } from "@/components/providers/AuthModalProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { openLogin } = useAuthModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // The admin panel has its own chrome.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-8">
      <nav className="liquid-glass pointer-events-auto mx-auto flex h-[68px] max-w-[var(--container-page)] items-center gap-3 rounded-full px-3 sm:px-4">
        {/* Left curved logo pill */}
        <div className="flex shrink-0 items-center rounded-full bg-white/80 px-3.5 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-white/85">
          <Logo imageClassName="h-10" />
        </div>

        {/* Navigation links inside curved glass pill track */}
        <ul className="hidden items-center gap-1 rounded-full bg-ink/[0.045] p-1 ring-1 ring-white/70 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-150",
                  isActive(link.href)
                    ? "bg-white/95 font-semibold text-brand-600 shadow-[0_2px_8px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-brand-100/80"
                    : "text-body hover:bg-white/60 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right curved search & CTA pill buttons */}
        <div className="ml-auto hidden max-w-xs flex-1 lg:block">
          <SearchInput
            rounded="full"
            placeholder="Search stores or deals..."
            aria-label="Search stores or deals"
            className="[&_input]:h-10 [&_input]:border-white/80 [&_input]:bg-white/70 [&_input]:shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] [&_input]:backdrop-blur-md"
          />
        </div>

        <Button
          className="ml-auto hidden rounded-full px-5 shadow-[0_6px_16px_rgba(37,99,235,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] md:inline-flex lg:ml-0"
          onClick={openLogin}
        >
          Login / Sign Up
        </Button>

        <button
          className="ml-auto rounded-full bg-white/75 p-2.5 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-white/85 transition hover:bg-white md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="liquid-glass pointer-events-auto mx-auto mt-2 max-w-[var(--container-page)] rounded-3xl p-4 md:hidden">
          <div className="space-y-1.5">
            <div className="pb-2">
              <SearchInput
                rounded="full"
                placeholder="Search stores or deals..."
                className="[&_input]:border-white/80 [&_input]:bg-white/75"
              />
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-white/95 font-semibold text-brand-600 shadow-sm"
                    : "text-body hover:bg-white/60 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button
              className="mt-2 w-full rounded-full shadow-[0_6px_16px_rgba(37,99,235,0.28),inset_0_1px_0_rgba(255,255,255,0.35)]"
              onClick={() => {
                setMobileOpen(false);
                openLogin();
              }}
            >
              Login / Sign Up
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
