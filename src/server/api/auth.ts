import { timingSafeEqual } from "node:crypto";
import { ApiError } from "@/src/server/api/errors";

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function requireAdmin(request: Request) {
  const expectedKey = process.env.ADMIN_API_KEY?.trim();

  if (!expectedKey) {
    if (process.env.NODE_ENV !== "production") return;
    throw new ApiError(503, "ADMIN_API_KEY chưa được cấu hình trên máy chủ.");
  }

  const authorization = request.headers.get("authorization");
  const bearerKey = authorization?.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length).trim()
    : "";
  const providedKey = request.headers.get("x-api-key")?.trim() || bearerKey;

  if (!providedKey || !safeEqual(providedKey, expectedKey)) {
    throw new ApiError(401, "Khóa quản trị không hợp lệ.");
  }
}
