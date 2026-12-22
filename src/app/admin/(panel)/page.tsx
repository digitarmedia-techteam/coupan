import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Flash } from "@/components/admin/Flash";
import { requireStaff } from "@/server/auth/dal";
import { countRecords } from "@/server/admin/crud";
import { RESOURCES } from "@/server/admin/resources";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireStaff();
  const params = await searchParams;

  const [counts, expiringDeals, endingCoupons, subscribers] = await Promise.all([
    Promise.all(RESOURCES.map((r) => countRecords(r.table))),
    countRecords("deals", "expiring_soon = 1"),
    countRecords("coupons", "ends_today = 1"),
    user.role === "admin" ? countRecords("newsletter_subscribers") : Promise.resolve(null),
  ]);

  const highlights = [
    { label: "Deals marked expiring soon", value: expiringDeals, href: "/admin/deals" },
    { label: "Coupons marked ending today", value: endingCoupons, href: "/admin/coupons" },
    ...(subscribers !== null ? [{ label: "Newsletter subscribers", value: subscribers, href: "/admin/subscribers" }] : []),
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <Flash params={params} />
      <h1 className="text-2xl font-semibold text-ink">Dashboard</h1>
      <p className="mt-1 text-sm text-body">Welcome back, {user.name ?? user.email}.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {highlights.map((h) => (
          <Link key={h.label} href={h.href}>
            <Card interactive className="p-5">
              <p className="text-3xl font-semibold text-ink">{h.value}</p>
              <p className="mt-1 text-sm text-body">{h.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-semibold text-ink">Content</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {RESOURCES.map((r, i) => (
          <Link key={r.key} href={`/admin/${r.key}`}>
            <Card interactive className="flex items-center justify-between p-4">
              <span>
                <span className="block text-sm font-medium text-ink">{r.label}</span>
                <span className="text-xs text-muted">{r.group}</span>
              </span>
              <span className="text-xl font-semibold text-ink">{counts[i]}</span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
