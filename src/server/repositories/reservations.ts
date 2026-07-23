import { ReservationStatus } from "@/src/generated/prisma/enums";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type { reservationInputSchema } from "@/src/server/validation/content";

type ReservationInput = z.infer<typeof reservationInputSchema>;

export function createReservation(input: ReservationInput) {
  return prisma.reservation.create({ data: input });
}

export async function listReservations(limit: number, offset: number, status?: string) {
  const where = status ? { status: status as ReservationStatus } : undefined;
  const [items, total] = await prisma.$transaction([
    prisma.reservation.findMany({
      where,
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
  return prisma.reservation.update({ where: { id }, data: { status } });
}

export async function deleteReservation(id: number) {
  const result = await prisma.reservation.deleteMany({ where: { id } });
  return result.count > 0;
}
