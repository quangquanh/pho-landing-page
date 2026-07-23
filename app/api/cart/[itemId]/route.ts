import { ApiError, errorResponse } from "@/src/server/api/errors";
import { cartTokenFromRequest } from "@/src/server/cart/session";
import {
  removeCartItem,
  serializeCart,
  updateCartItem,
} from "@/src/server/repositories/cart";
import { cartItemPatchSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

type Context = { params: Promise<{ itemId: string }> };

function itemId(value: string) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw new ApiError(400, "ID không hợp lệ.");
  return id;
}

function token(request: Request) {
  const value = cartTokenFromRequest(request);
  if (!value) throw new ApiError(404, "Không tìm thấy giỏ hàng.");
  return value;
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const input = cartItemPatchSchema.parse(await request.json());
    const cart = await updateCartItem(
      token(request),
      itemId((await params).itemId),
      input.quantity,
    );
    if (!cart) throw new ApiError(404, "Không tìm thấy món trong giỏ hàng.");
    return Response.json({ data: serializeCart(cart) });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const cart = await removeCartItem(token(request), itemId((await params).itemId));
    if (!cart) throw new ApiError(404, "Không tìm thấy món trong giỏ hàng.");
    return Response.json({ data: serializeCart(cart) });
  } catch (error) {
    return errorResponse(error);
  }
}
