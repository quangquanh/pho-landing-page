import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { errorResponse } from "@/src/server/api/errors";
import { parseBoolean, slugify } from "@/src/server/api/query";
import { prisma } from "@/src/server/db/prisma";
import { listBranches } from "@/src/server/repositories/site";
import { branchInputSchema } from "@/src/server/validation/site";

export async function GET(request: Request) {
  try {
    const includeUnpublished =
      parseBoolean(new URL(request.url).searchParams.get("includeUnpublished")) ?? false;
    if (includeUnpublished) await requireAdmin(request);
    return Response.json({
      data: await listBranches({ published: includeUnpublished ? undefined : true }),
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin(request);
    const input = branchInputSchema.parse(await request.json());
    const branch = await prisma.branch.create({
      data: { ...input, slug: slugify(input.slug) },
    });
    revalidatePath("/cua-hang");
    return Response.json({ data: branch }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
