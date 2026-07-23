import { errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return Response.json({ data: { status: "ok", database: "connected" } });
  } catch (error) {
    return errorResponse(error);
  }
}
