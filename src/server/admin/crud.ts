import { randomBytes } from "node:crypto";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool, query, queryOne } from "@/lib/db";
import type { FieldDef, FormValues, ResourceDef } from "./resources";

/**
 * Generic CRUD over the tables described in resources.ts.
 * Identifiers come only from that static config; all values are parameterised.
 */
export type AdminRow = Record<string, string | number | null>;

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const MAX_INT = 2_147_483_647;

const q = (identifier: string) => `\`${identifier}\``;

/** Every column the resource reads/writes (a "store" field also writes store_name). */
function columns(resource: ResourceDef): string[] {
  const cols = resource.fields.map((f) => f.name);
  if (resource.fields.some((f) => f.type === "store")) cols.push("store_name");
  return cols;
}

export async function listRecords(resource: ResourceDef): Promise<AdminRow[]> {
  const cols = ["id", ...columns(resource)].map(q).join(", ");
  return query<AdminRow & RowDataPacket>(
    `SELECT ${cols} FROM ${q(resource.table)} ORDER BY ${resource.orderBy}`,
  );
}

export async function getRecord(resource: ResourceDef, id: string): Promise<AdminRow | null> {
  const cols = ["id", ...columns(resource)].map(q).join(", ");
  return queryOne<AdminRow & RowDataPacket>(
    `SELECT ${cols} FROM ${q(resource.table)} WHERE id = ?`,
    [id],
  );
}

export async function countRecords(table: string, where = "1=1"): Promise<number> {
  const row = await queryOne<{ n: number } & RowDataPacket>(
    `SELECT COUNT(*) AS n FROM ${q(table)} WHERE ${where}`,
  );
  return Number(row?.n ?? 0);
}

export async function listStoreOptions(): Promise<{ slug: string; name: string }[]> {
  return query<{ slug: string; name: string } & RowDataPacket>(
    "SELECT slug, name FROM stores ORDER BY name",
  );
}

/** Validates and coerces submitted form data. Returns DB-ready values or field errors. */
export async function parseForm(
  resource: ResourceDef,
  formData: FormData,
): Promise<{ values: FormValues; errors: Record<string, string> }> {
  const values: FormValues = {};
  const errors: Record<string, string> = {};

  for (const field of resource.fields) {
    const raw = formData.get(field.name);
    const text = typeof raw === "string" ? raw.trim() : "";
    const error = await coerceField(field, text, values);
    if (error) errors[field.name] = error;
  }

  if (Object.keys(errors).length === 0 && resource.validate) {
    Object.assign(errors, resource.validate(values));
  }
  return { values, errors };
}

async function coerceField(field: FieldDef, text: string, values: FormValues): Promise<string | null> {
  switch (field.type) {
    case "checkbox":
      values[field.name] = text === "on" ? 1 : 0;
      return null;

    case "number": {
      if (text === "") {
        if (field.required) return `${field.label} is required.`;
        values[field.name] = 0;
        return null;
      }
      const n = Number(text);
      if (!Number.isInteger(n) || n < 0 || n > MAX_INT) return "Enter a whole number of 0 or more.";
      values[field.name] = n;
      return null;
    }

    case "store": {
      if (!text) return "Choose a store.";
      const store = await queryOne<{ name: string } & RowDataPacket>(
        "SELECT name FROM stores WHERE slug = ?",
        [text],
      );
      if (!store) return "That store no longer exists.";
      values[field.name] = text;
      values.store_name = store.name;
      return null;
    }

    default: {
      if (text === "") {
        if (field.required) return `${field.label.replace(/ \(.*\)$/, "")} is required.`;
        values[field.name] = field.nullable ? null : "";
        return null;
      }
      if (field.maxLength && text.length > field.maxLength) {
        return `Must be ${field.maxLength} characters or fewer.`;
      }
      if (field.type === "select" && !field.options?.includes(text)) return "Choose one of the listed options.";
      if (field.type === "color" && !COLOR_RE.test(text)) return "Use a hex colour like #2563eb.";
      if (field.slug && !SLUG_RE.test(text)) return "Use lowercase letters, numbers and single dashes.";
      values[field.name] = text;
      return null;
    }
  }
}

export class DuplicateKeyError extends Error {
  constructor(public field: string) {
    super(`Duplicate value for ${field}`);
  }
}

/** Inserts (id = null) or updates a row. Returns the row id. */
export async function saveRecord(resource: ResourceDef, id: string | null, values: FormValues): Promise<string> {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();

    let rowId = id;
    const cols = Object.keys(values);
    if (id === null) {
      const insertCols = [...cols];
      const params: unknown[] = cols.map((c) => values[c]);
      if (resource.pk.kind === "string") {
        rowId = resource.pk.prefix + randomBytes(5).toString("hex");
        insertCols.unshift("id");
        params.unshift(rowId);
      }
      const [res] = await conn.query<ResultSetHeader>(
        `INSERT INTO ${q(resource.table)} (${insertCols.map(q).join(", ")}) VALUES (${insertCols.map(() => "?").join(", ")})`,
        params,
      );
      if (resource.pk.kind === "auto") rowId = String(res.insertId);
    } else {
      await conn.query(
        `UPDATE ${q(resource.table)} SET ${cols.map((c) => `${q(c)} = ?`).join(", ")} WHERE id = ?`,
        [...cols.map((c) => values[c]), id],
      );
    }

    const ex = resource.exclusive;
    if (ex && values[ex.field] === ex.value) {
      await conn.query(
        `UPDATE ${q(resource.table)} SET ${q(ex.field)} = ? WHERE ${q(ex.field)} = ? AND id <> ?`,
        [ex.fallback, ex.value, rowId],
      );
    }

    await conn.commit();
    return rowId!;
  } catch (err) {
    await conn.rollback().catch(() => {});
    if ((err as { code?: string }).code === "ER_DUP_ENTRY") {
      const message = String((err as Error).message);
      const field = resource.unique?.find((c) => message.includes(`'${c}'`) || message.includes(`.${c}'`)) ?? resource.unique?.[0];
      if (field) throw new DuplicateKeyError(field);
    }
    throw err;
  } finally {
    conn.release();
  }
}

export async function deleteRecord(resource: ResourceDef, id: string): Promise<void> {
  await getPool().query(`DELETE FROM ${q(resource.table)} WHERE id = ?`, [id]);
}
