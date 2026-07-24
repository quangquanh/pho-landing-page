import { Prisma } from "@/src/generated/prisma/client";
import { ApiError } from "@/src/server/api/errors";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type {
  productInputSchema,
  productPatchSchema,
} from "@/src/server/validation/content";

type ProductInput = z.infer<typeof productInputSchema> & { slug: string };
type ProductPatch = z.infer<typeof productPatchSchema>;

function productData(input: ProductInput | ProductPatch) {
  const { categorySlug, ...data } = input;
  return {
    ...data,
    currency: input.currency?.toUpperCase(),
    images: input.images as Prisma.InputJsonValue | undefined,
    categoryRecord:
      categorySlug === undefined
        ? undefined
        : categorySlug
          ? { connect: { slug: categorySlug } }
          : { disconnect: true },
  };
}

export async function listProducts(options: {
  limit: number;
  offset: number;
  query?: string;
  categorySlug?: string;
  published?: boolean;
  featured?: boolean;
}) {
  const where: Prisma.ProductWhereInput = {
    categoryRecord: options.categorySlug
      ? { is: { slug: options.categorySlug, published: true } }
      : undefined,
    published: options.published,
    featured: options.featured,
    OR: options.query
      ? [
          { name: { contains: options.query } },
          { description: { contains: options.query } },
          { sku: { contains: options.query } },
        ]
      : undefined,
  };

  const [items, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      take: options.limit,
      skip: options.offset,
    }),
    prisma.product.count({ where }),
  ]);
  return { items, total };
}

export function getProduct(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { categoryRecord: true },
  });
}

export function listRelatedProducts(options: {
  productId: number;
  categoryId: number | null;
  category: string;
  limit?: number;
}) {
  return prisma.product.findMany({
    where: {
      id: { not: options.productId },
      published: true,
      ...(options.categoryId
        ? { categoryId: options.categoryId }
        : options.category
          ? { category: options.category }
          : {}),
    },
    orderBy: [
      { featured: "desc" },
      { sortOrder: "asc" },
      { createdAt: "desc" },
    ],
    take: options.limit ?? 3,
  });
}

export function createProduct(input: ProductInput) {
  return prisma.product.create({ data: productData(input) as Prisma.ProductCreateInput });
}

export async function updateProduct(slug: string, patch: ProductPatch) {
  if (!Object.keys(patch).length) throw new ApiError(400, "Không có trường nào để cập nhật.");
  const exists = await prisma.product.findUnique({ where: { slug }, select: { id: true } });
  if (!exists) return null;
  return prisma.product.update({
    where: { slug },
    data: productData(patch) as Prisma.ProductUpdateInput,
  });
}

export async function deleteProduct(slug: string) {
  const result = await prisma.product.deleteMany({ where: { slug } });
  return result.count > 0;
}
