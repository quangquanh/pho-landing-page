import { errorResponse } from "@/src/server/api/errors";
import { getReservationAvailability } from "@/src/server/repositories/reservations";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const branch = url.searchParams.get("branch")?.trim() ?? "";
    const date = url.searchParams.get("date")?.trim() ?? "";
    if (!branch || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return Response.json(
        { error: { message: "Vui lòng chọn chi nhánh và ngày hợp lệ." } },
        { status: 400 },
      );
    }
    return Response.json({
      data: await getReservationAvailability(branch, date),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
