import { ApiError, errorResponse } from "@/src/server/api/errors";
import { getCustomerFromRequest } from "@/src/server/auth/customer-session";
import { prisma } from "@/src/server/db/prisma";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const customer = await getCustomerFromRequest(request);
    if (!customer) throw new ApiError(401, "Vui lòng đăng nhập.");
    const orders = await prisma.order.findMany({
      where: { userId: customer.id },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    return Response.json({ data: orders });
  } catch (error) {
    return errorResponse(error);
  }
}
