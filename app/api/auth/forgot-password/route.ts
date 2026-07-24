import { errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import { createOpaqueToken, hashToken } from "@/src/server/security/password";
import { forgotPasswordSchema } from "@/src/server/validation/account";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { email } = forgotPasswordSchema.parse(await request.json());
    const user = await prisma.user.findUnique({ where: { email } });
    let resetUrl: string | undefined;
    if (user?.active) {
      const token = createOpaqueToken();
      await prisma.passwordResetToken.create({
        data: {
          tokenHash: hashToken(token),
          userId: user.id,
          expiresAt: new Date(Date.now() + 60 * 60 * 1000),
        },
      });
      resetUrl = `/tai-khoan/reset-password?token=${encodeURIComponent(token)}`;
    }
    return Response.json({
      data: {
        message:
          "Nếu email tồn tại, hệ thống đã tạo liên kết đặt lại mật khẩu có hiệu lực trong 60 phút.",
        ...(process.env.NODE_ENV !== "production" && resetUrl ? { resetUrl } : {}),
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
