import { requireAdmin } from "@/src/server/api/auth";
import { errorResponse } from "@/src/server/api/errors";
import { parsePagination } from "@/src/server/api/query";
import { prisma } from "@/src/server/db/prisma";
import { couponInputSchema } from "@/src/server/validation/content";

export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const pagination = parsePagination(new URL(request.url).searchParams);
    const [items, total] = await prisma.$transaction([
      prisma.coupon.findMany({
        orderBy: { createdAt: "desc" },
        take: pagination.limit,
        skip: pagination.offset,
      }),
      prisma.coupon.count(),
    ]);
    return Response.json({
      data: items,
      meta: { ...pagination, total, totalPages: Math.ceil(total / pagination.limit) },
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin(request);
    const input = couponInputSchema.parse(await request.json());
    const coupon = await prisma.coupon.create({
      data: {
        ...input,
        code: input.code.toUpperCase(),
        startsAt: input.startsAt ? new Date(input.startsAt) : null,
        endsAt: input.endsAt ? new Date(input.endsAt) : null,
      },
    });
    return Response.json({ data: coupon }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
