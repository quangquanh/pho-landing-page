import { OrderStatus } from "@/src/generated/prisma/enums";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import {
  deleteOrder,
  updateOrderStatus,
} from "@/src/server/repositories/orders";
import { orderStatusSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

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
    const input = orderStatusSchema.parse(await request.json());
    const order = await updateOrderStatus(id, input.status as OrderStatus);
    if (!order) throw new ApiError(404, "Không tìm thấy đơn hàng.");
    return Response.json({ data: order });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = parseId((await params).id);
    if (!(await deleteOrder(id))) throw new ApiError(404, "Không tìm thấy đơn hàng.");
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
