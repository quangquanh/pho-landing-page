import { BookingStatus } from "@/src/generated/prisma/enums";
import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type { puppetBookingInputSchema } from "@/src/server/validation/content";

type PuppetBookingInput = z.infer<typeof puppetBookingInputSchema>;

export async function createPuppetBooking(input: PuppetBookingInput) {
  return prisma.$transaction(async (transaction) => {
    const branch = await transaction.branch.findFirst({
      where: {
        published: true,
        OR: [{ name: input.branch }, { slug: input.branch }],
      },
    });
    if (!branch) throw new ApiError(400, "Chi nhánh đã chọn không còn hoạt động.");

    const occupied = await transaction.puppetBooking.aggregate({
      where: {
        branch: branch.name,
        visitDate: input.visitDate,
        status: { in: [BookingStatus.pending, BookingStatus.confirmed] },
      },
      _sum: { guestCount: true },
    });
    const remaining = branch.capacity - (occupied._sum.guestCount ?? 0);
    if (input.guestCount > remaining) {
      throw new ApiError(
        409,
        remaining > 0
          ? `Suất diễn này chỉ còn ${remaining} chỗ. Vui lòng giảm số khách hoặc chọn ngày khác.`
          : "Suất diễn này đã đủ khách. Vui lòng chọn ngày khác.",
      );
    }

    return transaction.puppetBooking.create({
      data: { ...input, branch: branch.name },
    });
  });
}

export async function listPuppetBookings(
  limit: number,
  offset: number,
  status?: string,
) {
  const where = status ? { status: status as BookingStatus } : undefined;
  const [items, total] = await prisma.$transaction([
    prisma.puppetBooking.findMany({
      where,
      orderBy: [{ visitDate: "desc" }, { createdAt: "desc" }],
      take: limit,
      skip: offset,
    }),
    prisma.puppetBooking.count({ where }),
  ]);
  return { items, total };
}

export async function updatePuppetBookingStatus(id: number, status: BookingStatus) {
  const exists = await prisma.puppetBooking.findUnique({ where: { id }, select: { id: true } });
  if (!exists) return null;
  return prisma.puppetBooking.update({ where: { id }, data: { status } });
}

export async function deletePuppetBooking(id: number) {
  const result = await prisma.puppetBooking.deleteMany({ where: { id } });
  return result.count > 0;
}
