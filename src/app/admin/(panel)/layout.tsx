import Link from "next/link";
import { LogOut } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { AdminSidebar, type SidebarGroup } from "@/components/admin/AdminSidebar";
import { LogoMark } from "@/components/common/Logo";
import { requireStaff } from "@/server/auth/dal";
import { RESOURCE_GROUPS, RESOURCES } from "@/server/admin/resources";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();

  const groups: SidebarGroup[] = [
    { title: "Overview", links: [{ href: "/admin", label: "Dashboard" }] },
    ...RESOURCE_GROUPS.map((group) => ({
      title: group,
      links: RESOURCES.filter((r) => r.group === group).map((r) => ({ href: `/admin/${r.key}`, label: r.label })),
    })),
  ];
  if (user.role === "admin") {
    groups.push({ title: "Audience", links: [{ href: "/admin/subscribers", label: "Subscribers" }] });
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="border-b border-line bg-surface lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 px-5 py-4 lg:block">
          <Link href="/admin" className="inline-flex items-center gap-2">
            <LogoMark className="h-8" />
            <span className="text-sm font-semibold text-ink">Admin</span>
          </Link>
        </div>
        <div className="px-2 pb-6">
          <AdminSidebar groups={groups} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-end gap-4 border-b border-line bg-surface px-6 py-3">
          <Link href="/" target="_blank" className="mr-auto text-sm font-medium text-brand-600 hover:underline">
            View site ↗
          </Link>
          <span className="text-sm text-body">
            {user.name ?? user.email}
            <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold capitalize text-brand-700">{user.role}</span>
          </span>
          <form action={logoutAction}>
            <button type="submit" className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-body hover:text-ink">
              <LogOut className="size-4" /> Sign out
            </button>
          </form>
        </header>
        <main className="flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
