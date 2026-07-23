import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { parsePagination } from "@/src/server/api/query";
import { cartTokenFromRequest } from "@/src/server/cart/session";
import {
  createOrderFromCart,
  listOrders,
} from "@/src/server/repositories/orders";
import {
  orderInputSchema,
  orderStatusValueSchema,
} from "@/src/server/validation/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    requireAdmin(request);
    const url = new URL(request.url);
    const pagination = parsePagination(url.searchParams);
    const rawStatus = url.searchParams.get("status")?.trim() || undefined;
    const status = rawStatus ? orderStatusValueSchema.parse(rawStatus) : undefined;
    const result = await listOrders(pagination.limit, pagination.offset, status);
    return Response.json({
      data: result.items,
      meta: {
        page: pagination.page,
        limit: pagination.limit,
        total: result.total,
        totalPages: Math.ceil(result.total / pagination.limit),
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const token = cartTokenFromRequest(request);
    if (!token) throw new ApiError(400, "Giỏ hàng đang trống.");
    const input = orderInputSchema.parse(await request.json());
    const order = await createOrderFromCart(token, input);
    return Response.json({ data: order }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
