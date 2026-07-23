import { Prisma } from "@/src/generated/prisma/client";
import { ApiError } from "@/src/server/api/errors";
import { sanitizeRichHtml } from "@/src/server/content/sanitize-rich-html";
import { prisma } from "@/src/server/db/prisma";
import type { z } from "zod";
import type {
  articleInputSchema,
  articlePatchSchema,
} from "@/src/server/validation/content";

type ArticleInput = z.infer<typeof articleInputSchema> & { slug: string };
type ArticlePatch = z.infer<typeof articlePatchSchema>;

function articleData(input: ArticleInput | ArticlePatch) {
  return {
    ...input,
    content:
      input.content === undefined
        ? undefined
        : sanitizeRichHtml(input.content),
    publishedAt:
      input.publishedAt === undefined
        ? undefined
        : input.publishedAt === null
          ? null
          : new Date(input.publishedAt),
  };
}

export async function listArticles(options: {
  limit: number;
  offset: number;
  query?: string;
  published?: boolean;
}) {
  const where: Prisma.ArticleWhereInput = {
    published: options.published,
    OR: options.query
      ? [
          { title: { contains: options.query } },
          { excerpt: { contains: options.query } },
          { content: { contains: options.query } },
        ]
      : undefined,
  };
  const [items, total] = await prisma.$transaction([
    prisma.article.findMany({
      where,
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: options.limit,
      skip: options.offset,
    }),
    prisma.article.count({ where }),
  ]);
  return { items, total };
}

export function getArticle(slug: string) {
  return prisma.article.findUnique({ where: { slug } });
}

export function createArticle(input: ArticleInput) {
  return prisma.article.create({
    data: articleData(input) as Prisma.ArticleCreateInput,
  });
}

export async function updateArticle(slug: string, patch: ArticlePatch) {
  if (!Object.keys(patch).length) throw new ApiError(400, "Không có trường nào để cập nhật.");
  const exists = await prisma.article.findUnique({ where: { slug }, select: { id: true } });
  if (!exists) return null;
  return prisma.article.update({
    where: { slug },
    data: articleData(patch) as Prisma.ArticleUpdateInput,
  });
}

export async function deleteArticle(slug: string) {
  const result = await prisma.article.deleteMany({ where: { slug } });
  return result.count > 0;
}
