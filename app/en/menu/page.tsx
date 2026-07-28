import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { Pagination } from "@/components/site/pagination";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage } from "@/src/site/page-config";
import { listProductCategories } from "@/src/server/repositories/product-categories";
import { listProducts } from "@/src/server/repositories/products";

const page = getStaticPage("menu");
const PAGE_SIZE = 24;

export const metadata: Metadata = {
  title: "Our Menu | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/menu", en: "/en/menu" } },
};
export const revalidate = 3600;

type MenuPageProps = {
  searchParams: Promise<{ category?: string | string[]; page?: string | string[] }>;
};

export default async function MenuPageEn({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const requestedCategory =
    typeof params.category === "string" ? params.category.trim() : undefined;
  const categories = await listProductCategories({ published: true });
  const activeCategory = categories.some(
    (category) => category.slug === requestedCategory,
  )
    ? requestedCategory
    : undefined;
  const requestedPage = typeof params.page === "string" ? Number.parseInt(params.page, 10) : 1;
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const { items, total } = await listProducts({
    limit: PAGE_SIZE,
    offset: (currentPage - 1) * PAGE_SIZE,
    published: true,
    categorySlug: activeCategory,
  });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const Content = pageComponents.menu;

  return (
    <SitePage bodyClass={page.bodyClass} locale="en">
      <Content
        products={items}
        categories={categories}
        activeCategory={activeCategory}
        locale="en"
      />
      <Pagination
        basePath="/en/menu"
        page={currentPage}
        totalPages={totalPages}
        extraParams={{ category: activeCategory }}
      />
    </SitePage>
  );
}
