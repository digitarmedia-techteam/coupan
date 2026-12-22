import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteRecordAction, saveRecordAction } from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { RecordForm } from "@/components/admin/RecordForm";
import { Card } from "@/components/ui/Card";
import { requireStaff } from "@/server/auth/dal";
import { getRecord, listStoreOptions } from "@/server/admin/crud";
import { getResource } from "@/server/admin/resources";

type Params = { params: Promise<{ resource: string; id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const resource = getResource((await params).resource);
  return { title: resource ? `Edit ${resource.singular.toLowerCase()}` : "Not found" };
}

export default async function AdminResourceEditPage({ params }: Params) {
  await requireStaff();
  const { resource: key, id } = await params;
  const resource = getResource(key);
  if (!resource) notFound();
  const record = await getRecord(resource, id);
  if (!record) notFound();

  const needsStores = resource.fields.some((f) => f.type === "store");
  const storeOptions = needsStores ? await listStoreOptions() : [];

  const initialValues: Record<string, string> = {};
  for (const f of resource.fields) {
    const v = record[f.name];
    initialValues[f.name] = v === null || v === undefined ? "" : String(v);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-ink">Edit {resource.singular.toLowerCase()}</h1>
        <form action={deleteRecordAction.bind(null, resource.key, String(record.id))}>
          <ConfirmSubmit message={`Delete this ${resource.singular.toLowerCase()}? This can't be undone.`}>
            Delete {resource.singular.toLowerCase()}
          </ConfirmSubmit>
        </form>
      </div>
      <Card className="p-6">
        <RecordForm
          action={saveRecordAction.bind(null, resource.key, String(record.id))}
          fields={resource.fields}
          initialValues={initialValues}
          storeOptions={storeOptions}
          cancelHref={`/admin/${resource.key}`}
          submitLabel="Save changes"
        />
      </Card>
    </div>
  );
}
