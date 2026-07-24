import { BookingStatus } from "@/src/generated/prisma/enums";
import { requireAdmin } from "@/src/server/api/auth";
import { ApiError, errorResponse } from "@/src/server/api/errors";
import {
  deletePuppetBooking,
  updatePuppetBookingStatus,
} from "@/src/server/repositories/puppet-bookings";
import { bookingStatusSchema } from "@/src/server/validation/content";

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
    const input = bookingStatusSchema.parse(await request.json());
    const booking = await updatePuppetBookingStatus(id, input.status as BookingStatus);
    if (!booking) throw new ApiError(404, "Không tìm thấy đăng ký múa rối.");
    return Response.json({ data: booking });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    await requireAdmin(request);
    const id = parseId((await params).id);
    if (!(await deletePuppetBooking(id))) {
      throw new ApiError(404, "Không tìm thấy đăng ký múa rối.");
    }
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
