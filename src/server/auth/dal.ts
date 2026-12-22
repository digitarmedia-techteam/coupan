import { cache } from "react";
import { redirect } from "next/navigation";
import type { RowDataPacket } from "mysql2";
import { queryOne } from "@/lib/db";
import { passwordFingerprint, readSession } from "./session";

/**
 * Data Access Layer for admin auth. Every admin page, Server Action and
 * Route Handler must call one of these — the proxy redirect is only a
 * convenience, not a security boundary (Server Actions are plain POSTs).
 */
export type StaffRole = "admin" | "editor";

export interface StaffUser {
  id: number;
  email: string;
  name: string | null;
  role: StaffRole;
}

interface UserRow extends RowDataPacket {
  id: number; contact: string; name: string | null; role: string; password_hash: string | null;
}

/** Current signed-in staff user, or null. Memoised per request. */
export const getStaffUser = cache(async (): Promise<StaffUser | null> => {
  const session = await readSession();
  if (!session) return null;
  const row = await queryOne<UserRow>(
    "SELECT id, contact, name, role, password_hash FROM users WHERE id = ?",
    [session.uid],
  );
  if (!row?.password_hash || (row.role !== "admin" && row.role !== "editor")) return null;
  if (passwordFingerprint(row.password_hash) !== session.pwv) return null;
  return { id: row.id, email: row.contact, name: row.name, role: row.role };
});

/** Editors and admins — content management. Redirects to login otherwise. */
export async function requireStaff(): Promise<StaffUser> {
  const user = await getStaffUser();
  if (!user) redirect("/admin/login");
  return user;
}

/** Admins only — subscriber data. */
export async function requireAdmin(): Promise<StaffUser> {
  const user = await requireStaff();
  if (user.role !== "admin") redirect("/admin?denied=1");
  return user;
}
