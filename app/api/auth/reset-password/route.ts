import { ApiError, errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import { hashPassword, hashToken } from "@/src/server/security/password";
import { resetPasswordSchema } from "@/src/server/validation/account";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const input = resetPasswordSchema.parse(await request.json());
    const reset = await prisma.passwordResetToken.findUnique({
      where: { tokenHash: hashToken(input.token) },
    });
    if (!reset || reset.usedAt || reset.expiresAt <= new Date()) {
      throw new ApiError(400, "Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.");
    }
    await prisma.$transaction([
      prisma.user.update({
        where: { id: reset.userId },
        data: { passwordHash: await hashPassword(input.password) },
      }),
      prisma.passwordResetToken.update({
        where: { id: reset.id },
        data: { usedAt: new Date() },
      }),
      prisma.customerSession.deleteMany({ where: { userId: reset.userId } }),
    ]);
    return Response.json({
      data: { message: "Mật khẩu đã được cập nhật. Bạn có thể đăng nhập lại." },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
