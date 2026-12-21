import type { ResultSetHeader } from "mysql2";
import { getPool } from "@/lib/db";

/** Idempotent subscribe — returns true if a new row was inserted. */
export async function subscribeEmail(email: string): Promise<boolean> {
  const [res] = await getPool().query<ResultSetHeader>(
    "INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)",
    [email],
  );
  return res.affectedRows > 0;
}
