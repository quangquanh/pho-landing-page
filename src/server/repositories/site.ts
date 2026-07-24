import { Prisma } from "@/src/generated/prisma/client";
import { prisma } from "@/src/server/db/prisma";

export function listBranches(options: { published?: boolean } = {}) {
  return prisma.branch.findMany({
    where: { published: options.published },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export function listNavigation(
  placement = "primary",
  options: { published?: boolean } = {},
) {
  return prisma.navigationItem.findMany({
    where: { placement, published: options.published },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
}

export async function getSiteSettings(group?: string) {
  const rows = await prisma.siteSetting.findMany({
    where: group ? { group } : undefined,
    orderBy: { key: "asc" },
  });
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

export function upsertBranch(
  slug: string,
  data: Omit<Prisma.BranchUncheckedCreateInput, "slug">,
) {
  return prisma.branch.upsert({
    where: { slug },
    update: data,
    create: { slug, ...data },
  });
}
