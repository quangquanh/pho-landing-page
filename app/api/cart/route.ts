import { errorResponse } from "@/src/server/api/errors";
import {
  CART_COOKIE_NAME,
  cartCookie,
  cartTokenFromRequest,
  createCartToken,
} from "@/src/server/cart/session";
import {
  addCartItem,
  clearCart,
  getCart,
  serializeCart,
} from "@/src/server/repositories/cart";
import { cartItemInputSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

function session(request: Request) {
  const existing = cartTokenFromRequest(request);
  return { token: existing ?? createCartToken(), isNew: !existing };
}

export async function GET(request: Request) {
  try {
    const current = session(request);
    const response = Response.json(
      { data: serializeCart(await getCart(current.token)) },
      {
        headers: current.isNew ? { "Set-Cookie": cartCookie(current.token) } : undefined,
      },
    );
    return response;
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const current = session(request);
    const input = cartItemInputSchema.parse(await request.json());
    const cart = await addCartItem(current.token, input.productSlug, input.quantity);
    return Response.json(
      { data: serializeCart(cart) },
      {
        status: 201,
        headers: current.isNew ? { "Set-Cookie": cartCookie(current.token) } : undefined,
      },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const token = cartTokenFromRequest(request);
    if (token) await clearCart(token);
    return new Response(null, {
      status: 204,
      headers: {
        "Set-Cookie": `${CART_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
