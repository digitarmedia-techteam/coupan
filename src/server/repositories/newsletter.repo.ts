import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getPool, query } from "@/lib/db";

/** Idempotent subscribe — returns true if a new row was inserted. */
export async function subscribeEmail(email: string): Promise<boolean> {
  const [res] = await getPool().query<ResultSetHeader>(
    "INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)",
    [email],
  );
  return res.affectedRows > 0;
}

// ---- Admin ----

export interface Subscriber { id: number; email: string; createdAt: Date; }
interface SubscriberRow extends RowDataPacket { id: number; email: string; created_at: Date; }

export async function listSubscribers(): Promise<Subscriber[]> {
  const rows = await query<SubscriberRow>(
    "SELECT id, email, created_at FROM newsletter_subscribers ORDER BY created_at DESC, id DESC",
  );
  return rows.map((r) => ({ id: r.id, email: r.email, createdAt: r.created_at }));
}

export async function deleteSubscriber(id: number): Promise<void> {
  await getPool().query("DELETE FROM newsletter_subscribers WHERE id = ?", [id]);
}
