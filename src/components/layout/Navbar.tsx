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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-[var(--container-page)] items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "relative text-sm font-medium transition-colors",
                  isActive(link.href) ? "text-brand-600" : "text-body hover:text-ink",
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-[29px] left-0 h-0.5 w-full rounded-full bg-brand-600" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden max-w-xs flex-1 lg:block">
          <SearchInput placeholder="Search stores or deals..." aria-label="Search stores or deals" />
        </div>

        <Button className="ml-auto hidden md:inline-flex lg:ml-0" onClick={openLogin}>
          Login / Sign Up
        </Button>

        <button
          className="ml-auto rounded-lg p-2 text-ink md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-line bg-surface md:hidden">
          <div className="space-y-1 px-4 py-4">
            <div className="pb-2">
              <SearchInput placeholder="Search stores or deals..." />
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-sm font-medium",
                  isActive(link.href) ? "bg-brand-50 text-brand-700" : "text-body hover:bg-canvas",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button className="mt-2 w-full" onClick={() => { setMobileOpen(false); openLogin(); }}>
              Login / Sign Up
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
