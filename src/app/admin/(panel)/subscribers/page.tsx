import { Download } from "lucide-react";
import { deleteSubscriberAction } from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { Flash } from "@/components/admin/Flash";
import { Card } from "@/components/ui/Card";
import { requireAdmin } from "@/server/auth/dal";
import { listSubscribers } from "@/server/repositories/newsletter.repo";

export const metadata = { title: "Subscribers" };

export default async function AdminSubscribersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const subscribers = await listSubscribers();

  return (
    <div className="mx-auto max-w-4xl">
      <Flash params={await searchParams} />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Audience</p>
          <h1 className="text-2xl font-semibold text-ink">Newsletter subscribers ({subscribers.length})</h1>
        </div>
        {/* Plain <a> on purpose: a CSV download from a Route Handler, not a page navigation. */}
        <a
          download
          href="/admin/subscribers/export"
          className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-btn)] border border-line bg-surface px-3.5 text-sm font-semibold text-ink hover:bg-canvas"
        >
          <Download className="size-4" /> Export CSV
        </a>
      </div>

      <Card className="overflow-x-auto">
        {subscribers.length === 0 ? (
          <p className="p-8 text-center text-sm text-body">No subscribers yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-canvas text-xs uppercase tracking-wide text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Email</th>
                <th scope="col" className="px-4 py-3 font-semibold">Subscribed</th>
                <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {subscribers.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-medium text-ink">{s.email}</td>
                  <td className="px-4 py-3 text-body">
                    {new Date(s.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <form action={deleteSubscriberAction.bind(null, s.id)}>
                      <ConfirmSubmit message={`Remove ${s.email} from the newsletter list?`}>Remove</ConfirmSubmit>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
