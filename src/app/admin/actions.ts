"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { RowDataPacket } from "mysql2";
import { getPool, queryOne } from "@/lib/db";
import { requireAdmin, requireStaff } from "@/server/auth/dal";
import { getDummyHash, verifyPassword } from "@/server/auth/password";
import { clearLoginFailures, isLoginBlocked, recordLoginFailure } from "@/server/auth/rate-limit";
import { createSession, deleteSession } from "@/server/auth/session";
import { DuplicateKeyError, deleteRecord, getRecord, parseForm, saveRecord } from "@/server/admin/crud";
import { getResource } from "@/server/admin/resources";
import { deleteSubscriber } from "@/server/repositories/newsletter.repo";

// Every action here is a public POST endpoint — each one checks auth itself.

export interface LoginState {
  error?: string;
  email?: string;
}

interface UserRow extends RowDataPacket {
  id: number; role: string; password_hash: string | null;
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "");

  if (!email || !password) return { error: "Enter your email and password.", email };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const keys = [`email:${email}`, `ip:${ip}`];
  if (keys.some(isLoginBlocked)) {
    return { error: "Too many failed attempts. Try again in 15 minutes.", email };
  }

  const user = await queryOne<UserRow>(
    "SELECT id, role, password_hash FROM users WHERE contact = ?",
    [email],
  );
  const isStaff = user?.password_hash && (user.role === "admin" || user.role === "editor");
  // Always run a hash comparison so response time doesn't reveal which emails exist.
  const ok = await verifyPassword(password, isStaff ? user.password_hash! : await getDummyHash());

  if (!isStaff || !ok) {
    keys.forEach(recordLoginFailure);
    return { error: "Incorrect email or password.", email };
  }

  keys.forEach(clearLoginFailures);
  await createSession(user.id, user.password_hash!);
  await getPool().query("UPDATE users SET last_login_at = CURRENT_TIMESTAMP WHERE id = ?", [user.id]);

  // Only allow same-site admin paths as the post-login destination.
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logoutAction(): Promise<void> {
  await deleteSession();
  redirect("/admin/login");
}

export interface SaveState {
  errors?: Record<string, string>;
  message?: string;
  values?: Record<string, string>;
}

export async function saveRecordAction(
  resourceKey: string,
  id: string | null,
  _prev: SaveState,
  formData: FormData,
): Promise<SaveState> {
  await requireStaff();
  const resource = getResource(resourceKey);
  if (!resource) return { message: "Unknown section." };
  if (id !== null && !(await getRecord(resource, id))) return { message: "This record no longer exists." };

  const submitted: Record<string, string> = {};
  for (const field of resource.fields) {
    const v = formData.get(field.name);
    if (typeof v === "string") submitted[field.name] = v;
  }

  const { values, errors } = await parseForm(resource, formData);
  if (Object.keys(errors).length > 0) {
    return { errors, values: submitted, message: "Please fix the highlighted fields." };
  }

  try {
    await saveRecord(resource, id, values);
  } catch (err) {
    if (err instanceof DuplicateKeyError) {
      return {
        errors: { [err.field]: "This value is already used by another record." },
        values: submitted,
        message: "Please fix the highlighted fields.",
      };
    }
    console.error(`admin save ${resourceKey}`, err);
    return { values: submitted, message: "Could not save. Please try again." };
  }

  revalidatePath("/", "layout");
  redirect(`/admin/${resource.key}?saved=1`);
}

export async function deleteRecordAction(resourceKey: string, id: string): Promise<void> {
  await requireStaff();
  const resource = getResource(resourceKey);
  if (!resource) redirect("/admin");
  await deleteRecord(resource, id);
  revalidatePath("/", "layout");
  redirect(`/admin/${resource.key}?deleted=1`);
}

export async function deleteSubscriberAction(id: number): Promise<void> {
  await requireAdmin();
  if (!Number.isInteger(id)) redirect("/admin/subscribers");
  await deleteSubscriber(id);
  revalidatePath("/admin/subscribers");
  redirect("/admin/subscribers?deleted=1");
}
