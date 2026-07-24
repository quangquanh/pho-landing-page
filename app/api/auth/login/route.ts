import { NextResponse } from "next/server";
import {
  createCustomerSession,
  customerSessionCookie,
} from "@/src/server/auth/customer-session";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import { verifyPassword } from "@/src/server/security/password";
import { loginSchema } from "@/src/server/validation/account";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const input = loginSchema.parse(await request.json());
    const user = await prisma.user.findUnique({ where: { email: input.email } });
    if (
      !user ||
      !user.active ||
      !(await verifyPassword(input.password, user.passwordHash))
    ) {
      throw new ApiError(401, "Email hoặc mật khẩu không đúng.");
    }
    const session = await createCustomerSession(
      user.id,
      request.headers.get("user-agent") ?? "",
    );
    const response = NextResponse.json({
      data: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
    response.cookies.set(customerSessionCookie(session.token, session.expiresAt));
    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
