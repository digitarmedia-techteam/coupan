// Usage: node scripts/db-setup.mjs   (loads .env.local, applies schema + seed)
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import mysql from "mysql2/promise";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

// Minimal .env.local / .env loader (no dependency; .env.local takes precedence)
for (const file of [".env.local", ".env"]) {
  try {
    const env = readFileSync(join(root, file), "utf8");
    for (const line of env.split("\n")) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
    }
  } catch { /* env file optional */ }
}

const conn = await mysql.createConnection({
  host: process.env.DATABASE_HOST ?? "127.0.0.1",
  port: Number(process.env.DATABASE_PORT ?? 3306),
  user: process.env.DATABASE_USER ?? "couponhub",
  password: process.env.DATABASE_PASSWORD ?? "",
  database: process.env.DATABASE_NAME ?? "couponhub",
  multipleStatements: true,
});

for (const file of ["db/schema.sql", "db/seed.sql"]) {
  const sql = readFileSync(join(root, file), "utf8");
  await conn.query(sql);
  console.log(`✓ applied ${file}`);
}
await conn.end();
console.log("Database ready.");
