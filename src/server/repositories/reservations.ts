import { ReservationStatus } from "@/src/generated/prisma/enums";
import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type { reservationInputSchema } from "@/src/server/validation/content";

type ReservationInput = z.infer<typeof reservationInputSchema>;

function minutes(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  return hour * 60 + minute;
}

function validateSlot(
  branch: { openingTime: string; closingTime: string; slotMinutes: number },
  time: string,
) {
  const value = minutes(time);
  const opening = minutes(branch.openingTime);
  const closing = minutes(branch.closingTime);
  if (value < opening || value >= closing) {
    throw new ApiError(
      400,
      `Chi nhánh nhận khách từ ${branch.openingTime} đến ${branch.closingTime}.`,
    );
  }
  if ((value - opening) % branch.slotMinutes !== 0) {
    throw new ApiError(
      400,
      `Vui lòng chọn khung giờ cách nhau ${branch.slotMinutes} phút.`,
    );
  }
}

export async function createReservation(input: ReservationInput) {
  return prisma.$transaction(async (transaction) => {
    const branch = await transaction.branch.findFirst({
      where: {
        published: true,
        OR: [{ name: input.branch }, { slug: input.branch }],
      },
    });
    if (!branch) throw new ApiError(400, "Chi nhánh đã chọn không còn hoạt động.");
    validateSlot(branch, input.reservationTime);

    const occupied = await transaction.reservation.aggregate({
      where: {
        branchId: branch.id,
        reservationDate: input.reservationDate,
        reservationTime: input.reservationTime,
        status: { in: [ReservationStatus.pending, ReservationStatus.confirmed] },
      },
      _sum: { guestCount: true },
    });
    const remaining = branch.capacity - (occupied._sum.guestCount ?? 0);
    if (input.guestCount > remaining) {
      throw new ApiError(
        409,
        remaining > 0
          ? `Khung giờ này chỉ còn ${remaining} chỗ. Vui lòng giảm số khách hoặc chọn giờ khác.`
          : "Khung giờ này đã đủ khách. Vui lòng chọn giờ khác.",
      );
    }

    return transaction.reservation.create({
      data: { ...input, branch: branch.name, branchId: branch.id },
      include: { branchRecord: true },
    });
  });
}

export async function getReservationAvailability(
  branchSlug: string,
  reservationDate: string,
) {
  const branch = await prisma.branch.findFirst({
    where: {
      published: true,
      OR: [{ slug: branchSlug }, { name: branchSlug }],
    },
  });
  if (!branch) throw new ApiError(404, "Không tìm thấy chi nhánh.");

  const reservations = await prisma.reservation.groupBy({
    by: ["reservationTime"],
    where: {
      branchId: branch.id,
      reservationDate,
      status: { in: [ReservationStatus.pending, ReservationStatus.confirmed] },
    },
    _sum: { guestCount: true },
  });
  const occupied = new Map(
    reservations.map((row) => [row.reservationTime, row._sum.guestCount ?? 0]),
  );
  const slots = [];
  for (
    let value = minutes(branch.openingTime);
    value < minutes(branch.closingTime);
    value += branch.slotMinutes
  ) {
    const time = `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
    slots.push({
      time,
      remaining: Math.max(0, branch.capacity - (occupied.get(time) ?? 0)),
    });
  }
  return { branch, date: reservationDate, slots };
}

export async function listReservations(limit: number, offset: number, status?: string) {
  const where = status ? { status: status as ReservationStatus } : undefined;
  const [items, total] = await prisma.$transaction([
    prisma.reservation.findMany({
      where,
      include: { branchRecord: true },
      orderBy: [{ reservationDate: "desc" }, { reservationTime: "desc" }],
      take: limit,
      skip: offset,
    }),
    prisma.reservation.count({ where }),
  ]);
  return { items, total };
}

export async function updateReservationStatus(id: number, status: ReservationStatus) {
  const exists = await prisma.reservation.findUnique({ where: { id }, select: { id: true } });
  if (!exists) return null;
  return prisma.reservation.update({
    where: { id },
    data: { status },
    include: { branchRecord: true },
  });
}

export async function deleteReservation(id: number) {
  const result = await prisma.reservation.deleteMany({ where: { id } });
  return result.count > 0;
}
