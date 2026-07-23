import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "node:path";
import { PrismaClient } from "@/src/generated/prisma/client";

const globalPrisma = globalThis as typeof globalThis & {
  __dauPrisma?: PrismaClient;
};

function createPrismaClient() {
  const localDatabaseUrl = `file:${path.resolve("data/dau-homemade.sqlite")}`;
  const adapter = new PrismaLibSql({
    url: process.env.DATABASE_URL ?? localDatabaseUrl,
    authToken: process.env.DATABASE_AUTH_TOKEN,
  });

  return new PrismaClient({ adapter });
}

export const prisma = globalPrisma.__dauPrisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalPrisma.__dauPrisma = prisma;
