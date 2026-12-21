import mysql from "mysql2/promise";

/**
 * Shared MySQL connection pool (mysql2/promise).
 * A singleton is stashed on globalThis so Next.js hot-reload in dev
 * doesn't open a new pool on every module reload.
 */
declare global {
  // eslint-disable-next-line no-var
  var __couponhubPool: mysql.Pool | undefined;
  var __couponhubPoolKey: string | undefined;
}

function getPoolKey(): string {
  return [
    process.env.DATABASE_HOST ?? "127.0.0.1",
    process.env.DATABASE_PORT ?? "3306",
    process.env.DATABASE_USER ?? "couponhub",
    process.env.DATABASE_NAME ?? "couponhub",
  ].join(":");
}

function createPool(): mysql.Pool {
  return mysql.createPool({
    host: process.env.DATABASE_HOST ?? "127.0.0.1",
    port: Number(process.env.DATABASE_PORT ?? 3306),
    user: process.env.DATABASE_USER ?? "couponhub",
    password: process.env.DATABASE_PASSWORD ?? "couponhub_pw",
    database: process.env.DATABASE_NAME ?? "couponhub",
    waitForConnections: true,
    connectionLimit: 10,
    namedPlaceholders: true,
    charset: "utf8mb4",
  });
}

/** Returns the active pool, recreating it in dev if env vars changed. */
export function getPool(): mysql.Pool {
  const key = getPoolKey();
  if (!globalThis.__couponhubPool || (process.env.NODE_ENV !== "production" && globalThis.__couponhubPoolKey !== key)) {
    const prev = globalThis.__couponhubPool;
    const next = createPool();
    globalThis.__couponhubPool = next;
    globalThis.__couponhubPoolKey = key;
    if (prev) void prev.end().catch(() => {});
  }
  return globalThis.__couponhubPool;
}

export const pool: mysql.Pool = getPool();

/** Typed query helper — returns rows as an array of T. */
export async function query<T>(sql: string, params?: unknown[] | Record<string, unknown>): Promise<T[]> {
  const [rows] = await getPool().query(sql, params as never);
  return rows as T[];
}

/** Convenience for single-row queries. */
export async function queryOne<T>(sql: string, params?: unknown[] | Record<string, unknown>): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}
