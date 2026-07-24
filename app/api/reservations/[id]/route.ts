import { ReservationStatus } from "@/src/generated/prisma/enums";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import {
  deleteReservation,
  updateReservationStatus,
} from "@/src/server/repositories/reservations";
import { reservationStatusSchema } from "@/src/server/validation/content";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

function parseId(value: string) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw new ApiError(400, "ID không hợp lệ.");
  return id;
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = parseId((await params).id);
    const input = reservationStatusSchema.parse(await request.json());
    const reservation = await updateReservationStatus(id, input.status as ReservationStatus);
    if (!reservation) throw new ApiError(404, "Không tìm thấy yêu cầu đặt bàn.");
    return Response.json({ data: reservation });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = parseId((await params).id);
    if (!(await deleteReservation(id))) {
      throw new ApiError(404, "Không tìm thấy yêu cầu đặt bàn.");
    }
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
