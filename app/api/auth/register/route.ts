import { NextResponse } from "next/server";
import { Prisma } from "@/src/generated/prisma/client";
import {
  createCustomerSession,
  customerSessionCookie,
} from "@/src/server/auth/customer-session";
import { errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import { hashPassword } from "@/src/server/security/password";
import { registerSchema } from "@/src/server/validation/account";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const input = registerSchema.parse(await request.json());
    const { password, ...profile } = input;
    const user = await prisma.user.create({
      data: {
        ...profile,
        passwordHash: await hashPassword(password),
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });
    const session = await createCustomerSession(
      user.id,
      request.headers.get("user-agent") ?? "",
    );
    const response = NextResponse.json({ data: user }, { status: 201 });
    response.cookies.set(customerSessionCookie(session.token, session.expiresAt));
    return response;
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: { message: "Email này đã được đăng ký." } },
        { status: 409 },
      );
    }
    return errorResponse(error);
  }
}
