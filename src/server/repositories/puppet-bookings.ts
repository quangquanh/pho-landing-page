import { BookingStatus } from "@/src/generated/prisma/enums";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type { puppetBookingInputSchema } from "@/src/server/validation/content";

type PuppetBookingInput = z.infer<typeof puppetBookingInputSchema>;

export function createPuppetBooking(input: PuppetBookingInput) {
  return prisma.puppetBooking.create({ data: input });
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
