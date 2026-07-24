import { requireAdmin } from "@/src/server/api/auth";
import { errorResponse } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";

export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const [
      products,
      articles,
      jobs,
      branches,
      reservations,
      pendingReservations,
      puppetBookings,
      orders,
      pendingOrders,
      media,
      lowStock,
    ] = await prisma.$transaction([
      prisma.product.count(),
      prisma.article.count(),
      prisma.jobPosting.count(),
      prisma.branch.count(),
      prisma.reservation.count(),
      prisma.reservation.count({ where: { status: "pending" } }),
      prisma.puppetBooking.count(),
      prisma.order.count(),
      prisma.order.count({ where: { status: "pending" } }),
      prisma.media.count(),
      prisma.product.count({
        where: { trackInventory: true, stock: { lte: 10 } },
      }),
    ]);
    return Response.json({
      data: {
        products,
        articles,
        jobs,
        branches,
        reservations,
        pendingReservations,
        puppetBookings,
        orders,
        pendingOrders,
        media,
        lowStock,
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
