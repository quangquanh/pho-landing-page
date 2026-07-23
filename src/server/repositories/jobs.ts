import { Prisma } from "@/src/generated/prisma/client";
import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type { jobInputSchema, jobPatchSchema } from "@/src/server/validation/content";

type JobInput = z.infer<typeof jobInputSchema> & { slug: string };
type JobPatch = z.infer<typeof jobPatchSchema>;

function jobData(input: JobInput | JobPatch) {
  return {
    ...input,
    closesAt:
      input.closesAt === undefined
        ? undefined
        : input.closesAt === null
          ? null
          : new Date(input.closesAt),
  };
}

export async function listJobs(options: {
  limit: number;
  offset: number;
  query?: string;
  published?: boolean;
}) {
  const where: Prisma.JobPostingWhereInput = {
    published: options.published,
    OR: options.query
      ? [
          { title: { contains: options.query } },
          { description: { contains: options.query } },
          { department: { contains: options.query } },
          { location: { contains: options.query } },
        ]
      : undefined,
  };
  const [items, total] = await prisma.$transaction([
    prisma.jobPosting.findMany({
      where,
      orderBy: { id: "asc" },
      take: options.limit,
      skip: options.offset,
    }),
    prisma.jobPosting.count({ where }),
  ]);
  return { items, total };
}

export function getJob(slug: string) {
  return prisma.jobPosting.findUnique({ where: { slug } });
}

export function createJob(input: JobInput) {
  return prisma.jobPosting.create({ data: jobData(input) as Prisma.JobPostingCreateInput });
}

export async function updateJob(slug: string, patch: JobPatch) {
  if (!Object.keys(patch).length) throw new ApiError(400, "Không có trường nào để cập nhật.");
  const exists = await prisma.jobPosting.findUnique({ where: { slug }, select: { id: true } });
  if (!exists) return null;
  return prisma.jobPosting.update({
    where: { slug },
    data: jobData(patch) as Prisma.JobPostingUpdateInput,
  });
}

export async function deleteJob(slug: string) {
  const result = await prisma.jobPosting.deleteMany({ where: { slug } });
  return result.count > 0;
}
