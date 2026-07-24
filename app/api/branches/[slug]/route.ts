import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { slugify } from "@/src/server/api/query";
import { prisma } from "@/src/server/db/prisma";
import { branchPatchSchema } from "@/src/server/validation/site";

type Context = { params: Promise<{ slug: string }> };

export async function GET(_: Request, { params }: Context) {
  try {
    const branch = await prisma.branch.findUnique({ where: await params });
    if (!branch?.published) throw new ApiError(404, "Không tìm thấy chi nhánh.");
    return Response.json({ data: branch });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const { slug } = await params;
    const patch = branchPatchSchema.parse(await request.json());
    const result = await prisma.branch.updateMany({
      where: { slug },
      data: {
        ...patch,
        slug: patch.slug ? slugify(patch.slug) : undefined,
      },
    });
    if (!result.count) throw new ApiError(404, "Không tìm thấy chi nhánh.");
    const branch = await prisma.branch.findFirst({
      where: patch.slug ? { slug: slugify(patch.slug) } : { slug },
    });
    revalidatePath("/cua-hang");
    return Response.json({ data: branch });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const result = await prisma.branch.deleteMany({ where: await params });
    if (!result.count) throw new ApiError(404, "Không tìm thấy chi nhánh.");
    revalidatePath("/cua-hang");
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
