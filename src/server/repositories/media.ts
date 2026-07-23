import { prisma } from "@/src/server/db/prisma";

export async function listMedia(limit: number, offset: number) {
  const [items, total] = await prisma.$transaction([
    prisma.media.findMany({ orderBy: { createdAt: "desc" }, take: limit, skip: offset }),
    prisma.media.count(),
  ]);
  return { items, total };
}

export function createMedia(input: {
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  altText: string;
}) {
  return prisma.media.create({ data: input });
}

export function getMedia(id: number) {
  return prisma.media.findUnique({ where: { id } });
}

export async function deleteMedia(id: number) {
  const result = await prisma.media.deleteMany({ where: { id } });
  return result.count > 0;
}
