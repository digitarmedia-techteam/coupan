"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Globe, Search, ShieldCheck, Sparkles, Tag, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CouponCard } from "@/components/home/CouponCard";
import type { FeedicoFetchResult } from "@/server/services/feedico";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 16;

function formatProviderLabel(provider: string): string {
  return provider
    .replace(/_affiliate$/i, "")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function UsCouponsClient({ result }: { result: FeedicoFetchResult }) {
  const [query, setQuery] = useState("");
  const [selectedStore, setSelectedStore] = useState<string>("All");
  const [selectedProvider, setSelectedProvider] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const topStores = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of result.coupons) {
      counts.set(c.storeName, (counts.get(c.storeName) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name]) => name);
  }, [result.coupons]);

  const providers = useMemo(() => {
    const set = new Set<string>();
    for (const c of result.coupons) {
      if (c.provider) set.add(c.provider);
    }
    return [...set];
  }, [result.coupons]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return result.coupons.filter((c) => {
      if (selectedStore !== "All" && c.storeName !== selectedStore)
        return false;
      if (selectedProvider !== "All" && c.provider !== selectedProvider)
        return false;
      if (!q) return true;
      return (
        c.storeName.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
      );
    });
  }, [result.coupons, query, selectedStore, selectedProvider]);

  const shown = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <>
      {/* Dedicated US Hero */}
      <section className="border-b border-line bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 text-white">
        {/* <div className="border-b border-white/15 bg-black/15 py-2 text-xs">
          <Container className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-white/90">
              <Globe className="size-3.5" />
              cheaperbox.com United States (/us)
            </span>
            <Link href="/?region=global" className="font-semibold text-white underline-offset-4 hover:underline">
              Switch to Global Homepage (/)
            </Link>
          </Container>
        </div> */}

        <Container className="py-12 sm:py-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              <Sparkles className="size-3.5" />
              US Exclusive Feed
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Verified US Promo Codes &amp; Deals
            </h1>
            <p className="mt-3 max-w-2xl text-base text-brand-100">
              Live US coupon codes and tracked partner deals synced from
              Feedico. Copy any code or jump straight to the store offer.
            </p>

            {/* Live US search input */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted" />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search US brands, promo codes, or discounts..."
                  aria-label="Search US coupons"
                  className="h-12 w-full rounded-[var(--radius-btn)] bg-surface pl-11 pr-10 text-sm text-ink placeholder:text-muted shadow-sm focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-canvas hover:text-ink"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
              {result.status === "ok" && (
                <div className="flex items-center gap-4 rounded-[var(--radius-btn)] bg-white/10 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="size-3.5" />
                    {result.coupons.length} Live Codes
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5" />
                    {result.totalCount.toLocaleString("en-US")} Indexed
                  </span>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Main US Coupons Grid */}
      <section className="py-10 sm:py-12">
        <Container>
          {result.status === "ok" ? (
            <>
              {(topStores.length > 1 || providers.length > 1) && (
                <div className="mb-8 space-y-3">
                  {topStores.length > 1 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">
                        Top Stores:
                      </span>
                      {["All", ...topStores].map((store) => (
                        <button
                          key={store}
                          type="button"
                          onClick={() => {
                            setSelectedStore(store);
                            setVisibleCount(PAGE_SIZE);
                          }}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                            selectedStore === store
                              ? "border-brand-600 bg-brand-600 text-white"
                              : "border-line bg-surface text-body hover:border-brand-300 hover:text-ink",
                          )}
                        >
                          {store}
                        </button>
                      ))}
                    </div>
                  )}

                  {providers.length > 1 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">
                        Network:
                      </span>
                      {["All", ...providers].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => {
                            setSelectedProvider(p);
                            setVisibleCount(PAGE_SIZE);
                          }}
                          className={cn(
                            "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                            selectedProvider === p
                              ? "border-ink bg-ink text-white"
                              : "border-line bg-canvas text-body hover:text-ink",
                          )}
                        >
                          {p === "All"
                            ? "All Networks"
                            : formatProviderLabel(p)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-body">
                  Showing{" "}
                  <span className="font-semibold text-ink">{shown.length}</span>{" "}
                  of{" "}
                  <span className="font-semibold text-ink">
                    {filtered.length}
                  </span>{" "}
                  Feedico coupons
                </p>
                {(query ||
                  selectedStore !== "All" ||
                  selectedProvider !== "All") && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setSelectedStore("All");
                      setSelectedProvider("All");
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className="text-xs font-semibold text-brand-600 hover:underline"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              {shown.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {shown.map((coupon) => (
                    <CouponCard key={coupon.id} coupon={coupon} />
                  ))}
                </div>
              ) : (
                <div className="rounded-[var(--radius-card)] border border-line bg-surface p-10 text-center">
                  <p className="text-base font-bold text-ink">
                    No matching US coupons
                  </p>
                  <p className="mt-1 text-sm text-body">
                    Try clearing your search or store filter.
                  </p>
                </div>
              )}

              {hasMore && (
                <div className="mt-8 text-center">
                  <Button
                    variant="secondary"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load more US coupons ({filtered.length - shown.length}{" "}
                    remaining)
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-[var(--radius-card)] border border-line bg-surface p-10 text-center">
              <h2 className="text-lg font-bold text-ink">
                {result.status === "missing_token"
                  ? "Feedico API Token Required"
                  : result.status === "empty"
                    ? "No Feedico Coupons Returned"
                    : "Feedico Feed Unavailable"}
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-body">
                {result.status === "missing_token"
                  ? "Set FEEDICO_API_TOKEN (or FEEDICO_API) with your fdco_... token in .env to load live US coupons on /us."
                  : result.status === "empty"
                    ? "Feedico returned 0 coded coupons for your account and global catalogue."
                    : result.message}
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
