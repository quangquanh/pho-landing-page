import { requireAdmin } from "@/src/server/api/auth";
import { errorResponse } from "@/src/server/api/errors";
import { parsePagination } from "@/src/server/api/query";
import {
  createReservation,
  listReservations,
} from "@/src/server/repositories/reservations";
import {
  reservationInputSchema,
  reservationStatusValueSchema,
} from "@/src/server/validation/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const url = new URL(request.url);
    const pagination = parsePagination(url.searchParams);
    const rawStatus = url.searchParams.get("status")?.trim() || undefined;
    const status = rawStatus ? reservationStatusValueSchema.parse(rawStatus) : undefined;
    const query = url.searchParams.get("q")?.trim() || undefined;
    const result = await listReservations(pagination.limit, pagination.offset, status, query);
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
    const input = reservationInputSchema.parse(await request.json());
    const reservation = await createReservation(input);
    return Response.json({ data: reservation }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
