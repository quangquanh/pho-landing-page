import { ApiError } from "@/src/server/api/errors";
import { getCustomerFromRequest } from "@/src/server/auth/customer-session";

export async function requireAdmin(request: Request) {
  const user = await getCustomerFromRequest(request);
  if (!user || user.role !== "admin") {
    throw new ApiError(401, "Bạn cần đăng nhập bằng tài khoản quản trị.");
  }
  return user;
}
