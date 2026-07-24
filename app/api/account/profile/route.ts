import { ApiError, errorResponse } from "@/src/server/api/errors";
import { getCustomerFromRequest } from "@/src/server/auth/customer-session";
import { prisma } from "@/src/server/db/prisma";
import { profileSchema } from "@/src/server/validation/account";

export const runtime = "nodejs";

export async function PATCH(request: Request) {
  try {
    const customer = await getCustomerFromRequest(request);
    if (!customer) throw new ApiError(401, "Vui lòng đăng nhập.");
    const input = profileSchema.parse(await request.json());
    const user = await prisma.user.update({
      where: { id: customer.id },
      data: input,
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });
    return Response.json({ data: user });
  } catch (error) {
    return errorResponse(error);
  }
}
