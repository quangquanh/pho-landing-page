import "dotenv/config";
import { createClient } from "@libsql/client/node";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const migrationsDirectory = path.resolve("prisma/migrations");
const databaseUrl =
  process.env.DATABASE_URL ?? `file:${path.resolve("data/dau-homemade.sqlite")}`;
async function main() {
  const client = createClient({
    url: databaseUrl,
    authToken: process.env.DATABASE_AUTH_TOKEN,
  });

  try {
    await client.execute(`CREATE TABLE IF NOT EXISTS "BackendMigration" (
      "name" TEXT NOT NULL PRIMARY KEY,
      "appliedAt" TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`);

    const directories = (await readdir(migrationsDirectory, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    for (const name of directories) {
      const existing = await client.execute({
        sql: 'SELECT "name" FROM "BackendMigration" WHERE "name" = ?',
        args: [name],
      });
      if (existing.rows.length) continue;

      const source = await readFile(path.join(migrationsDirectory, name, "migration.sql"), "utf8");
      const statements = source
        .split(/;\s*(?:\r?\n|$)/)
        .map((statement) => statement.trim())
        .filter(Boolean);
      await client.batch(
        [
          ...statements,
          {
            sql: 'INSERT INTO "BackendMigration" ("name") VALUES (?)',
            args: [name],
          },
        ],
        "write",
      );
      console.log(`Đã áp dụng migration: ${name}`);
    }
  } finally {
    client.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
