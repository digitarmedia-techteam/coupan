import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { saveRecordAction } from "@/app/admin/actions";
import { RecordForm } from "@/components/admin/RecordForm";
import { Card } from "@/components/ui/Card";
import { requireStaff } from "@/server/auth/dal";
import { listStoreOptions } from "@/server/admin/crud";
import { getResource } from "@/server/admin/resources";

type Params = { params: Promise<{ resource: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const resource = getResource((await params).resource);
  return { title: resource ? `New ${resource.singular.toLowerCase()}` : "Not found" };
}

export default async function AdminResourceNewPage({ params }: Params) {
  await requireStaff();
  const resource = getResource((await params).resource);
  if (!resource) notFound();

  const needsStores = resource.fields.some((f) => f.type === "store");
  const storeOptions = needsStores ? await listStoreOptions() : [];

  const initialValues: Record<string, string> = {};
  for (const f of resource.fields) {
    if (f.default !== undefined) initialValues[f.name] = String(f.default);
    else if (f.type === "number") initialValues[f.name] = "0";
    else if (f.type === "select") initialValues[f.name] = f.options?.[0] ?? "";
    else initialValues[f.name] = "";
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-ink">New {resource.singular.toLowerCase()}</h1>
      <Card className="p-6">
        <RecordForm
          action={saveRecordAction.bind(null, resource.key, null)}
          fields={resource.fields}
          initialValues={initialValues}
          storeOptions={storeOptions}
          cancelHref={`/admin/${resource.key}`}
          submitLabel={`Create ${resource.singular.toLowerCase()}`}
        />
      </Card>
    </div>
  );
}
