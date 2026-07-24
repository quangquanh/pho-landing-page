import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import { couponPatchSchema } from "@/src/server/validation/content";

type Context = { params: Promise<{ id: string }> };

function parseId(value: string) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw new ApiError(400, "ID không hợp lệ.");
  return id;
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = parseId((await params).id);
    const input = couponPatchSchema.parse(await request.json());
    const coupon = await prisma.coupon.update({
      where: { id },
      data: {
        ...input,
        code: input.code?.toUpperCase(),
        startsAt:
          input.startsAt === undefined
            ? undefined
            : input.startsAt
              ? new Date(input.startsAt)
              : null,
        endsAt:
          input.endsAt === undefined
            ? undefined
            : input.endsAt
              ? new Date(input.endsAt)
              : null,
      },
    });
    return Response.json({ data: coupon });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = parseId((await params).id);
    const result = await prisma.coupon.deleteMany({ where: { id } });
    if (!result.count) throw new ApiError(404, "Không tìm thấy mã giảm giá.");
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
