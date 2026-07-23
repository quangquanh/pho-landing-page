import detailPages from "@/src/content/detail-pages.json";

export const articleDetails = detailPages.articles;
export const productDetails = detailPages.products;

export type ArticleSlug = keyof typeof articleDetails;
export type ProductSlug = keyof typeof productDetails;

export function isArticleSlug(slug: string): slug is ArticleSlug {
  return slug in articleDetails;
}

export function isProductSlug(slug: string): slug is ProductSlug {
  return slug in productDetails;
}
