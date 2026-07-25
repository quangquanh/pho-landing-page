import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/src/generated/prisma/client";

const globalPrisma = globalThis as typeof globalThis & {
  __dauPrisma?: PrismaClient;
};

function createPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    connectionTimeoutMillis: 10000,
  });
  return new PrismaClient({
    adapter,
    transactionOptions: { timeout: 15000, maxWait: 15000 },
  });
}

export const prisma = globalPrisma.__dauPrisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalPrisma.__dauPrisma = prisma;
