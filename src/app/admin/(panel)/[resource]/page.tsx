import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus } from "lucide-react";
import { deleteRecordAction } from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { Flash } from "@/components/admin/Flash";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { requireStaff } from "@/server/auth/dal";
import { listRecords } from "@/server/admin/crud";
import { fieldLabel, getResource, type ResourceDef } from "@/server/admin/resources";

type Params = { params: Promise<{ resource: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const resource = getResource((await params).resource);
  return { title: resource?.label ?? "Not found" };
}

export default async function AdminResourceListPage({
  params,
  searchParams,
}: Params & { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireStaff();
  const resource = getResource((await params).resource);
  if (!resource) notFound();
  const rows = await listRecords(resource);

  return (
    <div className="mx-auto max-w-6xl">
      <Flash params={await searchParams} />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{resource.group}</p>
          <h1 className="text-2xl font-semibold text-ink">{resource.label}</h1>
        </div>
        <ButtonLink href={`/admin/${resource.key}/new`} size="sm">
          <Plus className="size-4" /> New {resource.singular.toLowerCase()}
        </ButtonLink>
      </div>

      <Card className="overflow-x-auto">
        {rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-body">Nothing here yet.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-canvas text-xs uppercase tracking-wide text-muted">
              <tr>
                {resource.listColumns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-semibold">{fieldLabel(resource, c)}</th>
                ))}
                <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row) => {
                const id = String(row.id);
                return (
                  <tr key={id} className="hover:bg-canvas/60">
                    {resource.listColumns.map((c, i) => (
                      <td key={c} className="max-w-xs truncate px-4 py-3 text-body">
                        {i === 0 ? (
                          <Link href={`/admin/${resource.key}/${id}`} className="font-medium text-ink hover:text-brand-600">
                            <Cell resource={resource} column={c} value={row[c]} />
                          </Link>
                        ) : (
                          <Cell resource={resource} column={c} value={row[c]} />
                        )}
                      </td>
                    ))}
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <Link href={`/admin/${resource.key}/${id}`} className="mr-4 text-sm font-medium text-brand-600 hover:underline">
                        Edit
                      </Link>
                      <form action={deleteRecordAction.bind(null, resource.key, id)} className="inline">
                        <ConfirmSubmit message={`Delete this ${resource.singular.toLowerCase()}? This can't be undone.`}>
                          Delete
                        </ConfirmSubmit>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

function Cell({ resource, column, value }: { resource: ResourceDef; column: string; value: unknown }) {
  const field = resource.fields.find((f) => f.name === column);
  if (field?.type === "checkbox") {
    return value ? <span className="font-medium text-verified">Yes</span> : <span className="text-muted">No</span>;
  }
  if (value === null || value === "") return <span className="text-muted">—</span>;
  return <>{String(value)}</>;
}
