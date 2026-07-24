import { ApiError, errorResponse } from "@/src/server/api/errors";
import { cartTokenFromRequest } from "@/src/server/cart/session";
import { getCheckoutQuote } from "@/src/server/repositories/orders";
import { checkoutQuoteSchema } from "@/src/server/validation/content";

export async function POST(request: Request) {
  try {
    const token = cartTokenFromRequest(request);
    if (!token) throw new ApiError(400, "Giỏ hàng đang trống.");
    const input = checkoutQuoteSchema.parse(await request.json());
    return Response.json({ data: await getCheckoutQuote(token, input) });
  } catch (error) {
    return errorResponse(error);
  }
}
