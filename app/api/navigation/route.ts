import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { errorResponse } from "@/src/server/api/errors";
import { parseBoolean } from "@/src/server/api/query";
import { prisma } from "@/src/server/db/prisma";
import { listNavigation } from "@/src/server/repositories/site";
import { navigationInputSchema } from "@/src/server/validation/site";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const placement = url.searchParams.get("placement") || "primary";
    const includeUnpublished =
      parseBoolean(url.searchParams.get("includeUnpublished")) ?? false;
    if (includeUnpublished) await requireAdmin(request);
    return Response.json({
      data: await listNavigation(placement, {
        published: includeUnpublished ? undefined : true,
      }),
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin(request);
    const item = await prisma.navigationItem.create({
      data: navigationInputSchema.parse(await request.json()),
    });
    revalidatePath("/", "layout");
    return Response.json({ data: item }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
