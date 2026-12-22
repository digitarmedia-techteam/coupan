import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LogoMark } from "@/components/common/Logo";
import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/components/admin/LoginForm";
import { getStaffUser } from "@/server/auth/dal";

export const metadata: Metadata = { title: "Sign in" };

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  if (await getStaffUser()) redirect("/admin");
  const { next } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-sm p-8">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <LogoMark className="h-10" />
          <h1 className="text-xl font-semibold text-ink">Admin sign in</h1>
        </div>
        <LoginForm next={typeof next === "string" ? next : "/admin"} />
      </Card>
    </div>
  );
}
