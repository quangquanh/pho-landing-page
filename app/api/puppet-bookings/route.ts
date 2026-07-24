import { requireAdmin } from "@/src/server/api/auth";
import { errorResponse } from "@/src/server/api/errors";
import { parsePagination } from "@/src/server/api/query";
import {
  createPuppetBooking,
  listPuppetBookings,
} from "@/src/server/repositories/puppet-bookings";
import {
  bookingStatusValueSchema,
  puppetBookingInputSchema,
} from "@/src/server/validation/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const url = new URL(request.url);
    const pagination = parsePagination(url.searchParams);
    const rawStatus = url.searchParams.get("status")?.trim() || undefined;
    const status = rawStatus ? bookingStatusValueSchema.parse(rawStatus) : undefined;
    const result = await listPuppetBookings(pagination.limit, pagination.offset, status);
    return Response.json({
      data: result.items,
      meta: {
        page: pagination.page,
        limit: pagination.limit,
        total: result.total,
        totalPages: Math.ceil(result.total / pagination.limit),
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = puppetBookingInputSchema.parse(await request.json());
    const booking = await createPuppetBooking(input);
    return Response.json({ data: booking }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
