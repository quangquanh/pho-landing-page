import { ApiError, errorResponse } from "@/src/server/api/errors";
import { getOrderForCustomer } from "@/src/server/repositories/orders";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const orderNumber = url.searchParams.get("orderNumber")?.trim() ?? "";
    const phone = url.searchParams.get("phone")?.trim() ?? "";
    if (!orderNumber || phone.length < 8) {
      throw new ApiError(400, "Vui lòng nhập mã đơn và số điện thoại.");
    }
    const order = await getOrderForCustomer(orderNumber, phone);
    if (!order) throw new ApiError(404, "Không tìm thấy đơn hàng phù hợp.");
    return Response.json({ data: order });
  } catch (error) {
    return errorResponse(error);
  }
}
