import { ZodError } from "zod";
import { Prisma } from "@/src/generated/prisma/client";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
  }
}

export function errorResponse(error: unknown) {
  if (error instanceof ApiError) {
    return Response.json(
      { error: { message: error.message, details: error.details } },
      { status: error.status },
    );
  }

  if (error instanceof ZodError) {
    return Response.json(
      {
        error: {
          message: "Dữ liệu không hợp lệ.",
          details: error.flatten(),
        },
      },
      { status: 400 },
    );
  }

  if (
    (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") ||
    (error instanceof Error && error.message.includes("UNIQUE constraint failed"))
  ) {
    return Response.json(
      { error: { message: "Slug hoặc giá trị duy nhất này đã tồn tại." } },
      { status: 409 },
    );
  }

  console.error(error);
  return Response.json(
    { error: { message: "Đã xảy ra lỗi phía máy chủ." } },
    { status: 500 },
  );
}
