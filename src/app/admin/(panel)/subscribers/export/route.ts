import { getStaffUser } from "@/server/auth/dal";
import { listSubscribers } from "@/server/repositories/newsletter.repo";

export const dynamic = "force-dynamic";

/** Quote a CSV cell and neutralise spreadsheet formula injection. */
function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET() {
  const user = await getStaffUser();
  if (!user || user.role !== "admin") {
    return new Response("Forbidden", { status: 403 });
  }

  const subscribers = await listSubscribers();
  const lines = [
    "email,subscribed_at",
    ...subscribers.map((s) => `${csvCell(s.email)},${csvCell(new Date(s.createdAt).toISOString())}`),
  ];
  const date = new Date().toISOString().slice(0, 10);

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="subscribers-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
