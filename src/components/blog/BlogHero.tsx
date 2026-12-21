"use client";

import { Container } from "@/components/ui/Container";
import { SearchInput } from "@/components/ui/Input";

export function BlogHero({ popularTags }: { popularTags: string[] }) {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-canvas">
      <Container className="grid items-center gap-8 py-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Shopping Tips &amp; Saving Guides
          </h1>
          <p className="mt-4 max-w-md text-base text-body">
            Smart shopping starts here! Discover expert tips, latest trends and exclusive guides to
            help you save more on every order.
          </p>
          <div className="mt-6 max-w-md">
            <SearchInput placeholder="Search blogs..." rounded="full" aria-label="Search blogs" />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-ink">Popular:</span>
            {popularTags.map((t) => (
              <button key={t} className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-body hover:border-brand-200 hover:text-brand-700">
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="hidden h-56 items-center justify-center rounded-[var(--radius-card)] bg-gradient-to-br from-brand-100 to-brand-50 lg:flex">
          <span className="text-sm text-brand-400">Hero illustration</span>
        </div>
      </Container>
    </section>
  );
}
