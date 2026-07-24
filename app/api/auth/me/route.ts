import { ApiError, errorResponse } from "@/src/server/api/errors";
import { getCustomerFromRequest } from "@/src/server/auth/customer-session";
import { prisma } from "@/src/server/db/prisma";
import { profileSchema } from "@/src/server/validation/account";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const customer = await getCustomerFromRequest(request);
    if (!customer) throw new ApiError(401, "Bạn chưa đăng nhập.");
    const user = await prisma.user.findUnique({
      where: { id: customer.id },
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        createdAt: true,
        orders: {
          include: { items: true },
          orderBy: { createdAt: "desc" },
          take: 50,
        },
      },
    });
    return Response.json({ data: user });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const customer = await getCustomerFromRequest(request);
    if (!customer) throw new ApiError(401, "Bạn chưa đăng nhập.");
    const input = profileSchema.parse(await request.json());
    const user = await prisma.user.update({
      where: { id: customer.id },
      data: input,
      select: { id: true, email: true, fullName: true, phone: true, createdAt: true },
    });
    return Response.json({ data: user });
  } catch (error) {
    return errorResponse(error);
  }
}
