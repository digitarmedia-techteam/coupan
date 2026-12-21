"use client";

import { useState } from "react";
import { DEAL_FILTERS } from "@/data/deals";
import { cn } from "@/lib/utils";

function CheckRow({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-body">
      <span
        onClick={() => setChecked((v) => !v)}
        className={cn(
          "flex size-4.5 items-center justify-center rounded border transition-colors",
          checked ? "border-brand-600 bg-brand-600" : "border-line bg-surface",
        )}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="size-3 text-white" fill="none">
            <path d="M2.5 6.2 5 8.5l4.5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}

function Toggle({ label, defaultOn = false }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium text-ink">{label}</span>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn((v) => !v)}
        className={cn("relative h-6 w-11 rounded-full transition-colors", on ? "bg-brand-600" : "bg-line")}
      >
        <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform", on ? "translate-x-5" : "translate-x-0.5")} />
      </button>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line pb-5">
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{title}</h4>
      {children}
    </div>
  );
}

export function DealsFilterSidebar() {
  return (
    <aside className="space-y-5 rounded-[var(--radius-card)] border border-line bg-surface p-6 lg:sticky lg:top-24">
      <Group title="Category">
        {DEAL_FILTERS.categories.map((c) => <CheckRow key={c} label={c} />)}
      </Group>
      <Group title="Discount">
        {DEAL_FILTERS.discounts.map((d) => <CheckRow key={d} label={d} defaultChecked={d === "20% Off"} />)}
      </Group>
      <Group title="Coupon Type">
        {DEAL_FILTERS.couponTypes.map((t) => <CheckRow key={t} label={t} defaultChecked={t === "Promo Code"} />)}
      </Group>
      <Toggle label="Expiring Soon" />
      <Toggle label="Featured Deals" defaultOn />
    </aside>
  );
}
