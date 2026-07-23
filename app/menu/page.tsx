import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage } from "@/src/site/page-config";
import { listProductCategories } from "@/src/server/repositories/product-categories";
import { listProducts } from "@/src/server/repositories/products";

const page = getStaticPage("menu");

export const metadata: Metadata = { title: page.title };
export const revalidate = 3600;

type MenuPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const requestedCategory =
    typeof params.category === "string" ? params.category.trim() : undefined;
  const categories = await listProductCategories({ published: true });
  const activeCategory = categories.some(
    (category) => category.slug === requestedCategory,
  )
    ? requestedCategory
    : undefined;
  const { items } = await listProducts({
    limit: 100,
    offset: 0,
    published: true,
    categorySlug: activeCategory,
  });
  const Content = pageComponents.menu;

  return (
    <SitePage bodyClass={page.bodyClass}>
      <Content
        products={items}
        categories={categories}
        activeCategory={activeCategory}
      />
    </SitePage>
  );
}
