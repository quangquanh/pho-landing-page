import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import { navigationPatchSchema } from "@/src/server/validation/site";

type Context = { params: Promise<{ id: string }> };

function idFrom(value: string) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw new ApiError(400, "ID menu không hợp lệ.");
  return id;
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = idFrom((await params).id);
    const result = await prisma.navigationItem.updateMany({
      where: { id },
      data: navigationPatchSchema.parse(await request.json()),
    });
    if (!result.count) throw new ApiError(404, "Không tìm thấy mục menu.");
    revalidatePath("/", "layout");
    return Response.json({
      data: await prisma.navigationItem.findUnique({ where: { id } }),
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = idFrom((await params).id);
    const result = await prisma.navigationItem.deleteMany({ where: { id } });
    if (!result.count) throw new ApiError(404, "Không tìm thấy mục menu.");
    revalidatePath("/", "layout");
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
