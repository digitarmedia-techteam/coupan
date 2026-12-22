"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { SaveState } from "@/app/admin/actions";
import type { FieldDef } from "@/server/admin/resources";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const inputClass =
  "h-11 w-full rounded-[var(--radius-btn)] border border-line bg-surface px-4 text-sm text-ink placeholder:text-muted focus:border-brand-400 focus:outline-none";

export function RecordForm({
  action,
  fields,
  initialValues,
  storeOptions,
  cancelHref,
  submitLabel,
}: {
  action: (prev: SaveState, formData: FormData) => Promise<SaveState>;
  fields: FieldDef[];
  initialValues: Record<string, string>;
  storeOptions: { slug: string; name: string }[];
  cancelHref: string;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const values = state.values ?? initialValues;

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.message && (
        <p role="alert" className="rounded-[var(--radius-btn)] bg-danger-bg px-4 py-3 text-sm font-medium text-danger">
          {state.message}
        </p>
      )}

      {fields.map((field) => (
        <Field
          key={field.name}
          field={field}
          value={values[field.name] ?? ""}
          error={state.errors?.[field.name]}
          storeOptions={storeOptions}
        />
      ))}

      <div className="flex items-center gap-3 border-t border-line pt-5">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </Button>
        <Link href={cancelHref} className="text-sm font-medium text-body hover:text-ink">
          Cancel
        </Link>
      </div>
    </form>
  );
}

function Field({
  field,
  value,
  error,
  storeOptions,
}: {
  field: FieldDef;
  value: string;
  error?: string;
  storeOptions: { slug: string; name: string }[];
}) {
  const id = `f-${field.name}`;
  const describedBy = [field.help && `${id}-help`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name: field.name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };

  if (field.type === "checkbox") {
    return (
      <div>
        <label htmlFor={id} className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
          <input type="checkbox" {...common} defaultChecked={value === "1" || value === "on"} className="size-4 accent-brand-600" />
          {field.label}
        </label>
        <Hint id={id} help={field.help} error={error} />
      </div>
    );
  }

  let control: React.ReactNode;
  const cls = cn(inputClass, error && "border-danger");

  if (field.type === "textarea") {
    control = <textarea {...common} defaultValue={value} rows={4} className={cn(cls, "h-auto py-3")} />;
  } else if (field.type === "select") {
    control = (
      <select {...common} defaultValue={value} className={cls}>
        {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  } else if (field.type === "store") {
    const known = storeOptions.some((s) => s.slug === value);
    control = (
      <select {...common} defaultValue={value} className={cls}>
        <option value="" disabled>Choose a store…</option>
        {!known && value && <option value={value}>{value} (not in stores list)</option>}
        {storeOptions.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
      </select>
    );
  } else if (field.type === "color") {
    control = <ColorInput common={common} value={value} className={cls} />;
  } else {
    control = (
      <input
        {...common}
        type={field.type === "number" ? "number" : "text"}
        inputMode={field.type === "number" ? "numeric" : undefined}
        min={field.type === "number" ? 0 : undefined}
        maxLength={field.maxLength}
        defaultValue={value}
        className={cls}
      />
    );
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {field.label}
        {field.required && <span className="text-danger"> *</span>}
      </label>
      {control}
      <Hint id={id} help={field.help} error={error} />
    </div>
  );
}

function ColorInput({
  common,
  value,
  className,
}: {
  common: Record<string, unknown>;
  value: string;
  className: string;
}) {
  const [current, setCurrent] = useState(value);
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className="size-11 shrink-0 rounded-[var(--radius-btn)] border border-line"
        style={{ background: /^#[0-9a-fA-F]{3,8}$/.test(current) ? current : "transparent" }}
      />
      <input
        {...common}
        type="text"
        defaultValue={value}
        maxLength={9}
        placeholder="#2563eb"
        onChange={(e) => setCurrent(e.target.value.trim())}
        className={className}
      />
    </div>
  );
}

function Hint({ id, help, error }: { id: string; help?: string; error?: string }) {
  return (
    <>
      {help && <p id={`${id}-help`} className="mt-1.5 text-xs text-muted">{help}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 text-xs font-medium text-danger">{error}</p>}
    </>
  );
}
