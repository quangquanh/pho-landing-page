import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type {
  productCategoryInputSchema,
  productCategoryPatchSchema,
} from "@/src/server/validation/content";

type ProductCategoryInput = z.infer<typeof productCategoryInputSchema> & { slug: string };
type ProductCategoryPatch = z.infer<typeof productCategoryPatchSchema>;

export function listProductCategories(options: { published?: boolean } = {}) {
  return prisma.productCategory.findMany({
    where: { published: options.published },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export function getProductCategory(slug: string) {
  return prisma.productCategory.findUnique({ where: { slug } });
}

export function createProductCategory(input: ProductCategoryInput) {
  return prisma.productCategory.create({ data: input });
}

export async function updateProductCategory(slug: string, patch: ProductCategoryPatch) {
  if (!Object.keys(patch).length) {
    throw new ApiError(400, "Không có trường nào để cập nhật.");
  }
  const exists = await prisma.productCategory.findUnique({
    where: { slug },
    select: { id: true },
  });
  if (!exists) return null;
  return prisma.productCategory.update({ where: { slug }, data: patch });
}

export async function deleteProductCategory(slug: string) {
  const result = await prisma.productCategory.deleteMany({ where: { slug } });
  return result.count > 0;
}
