import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { Pagination } from "@/components/site/pagination";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage } from "@/src/site/page-config";
import { listProductCategories } from "@/src/server/repositories/product-categories";
import { listProducts } from "@/src/server/repositories/products";
import { t } from "@/src/i18n/dictionary";

const page = getStaticPage("menu");
const PAGE_SIZE = 24;

export const metadata: Metadata = {
  title: page.title,
  description: t("vi", "menuDescription"),
  alternates: { canonical: "/menu", languages: { vi: "/menu", en: "/en/menu" } },
  openGraph: {
    type: "website",
    title: page.title,
    description: t("vi", "menuDescription"),
    url: "/menu",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};
export const revalidate = 3600;

type MenuPageProps = {
  searchParams: Promise<{ category?: string | string[]; page?: string | string[] }>;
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `/san-pham/${item.slug}/`,
      name: item.name,
    })),
  };

  return (
    <SitePage bodyClass={page.bodyClass}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Content
        products={items}
        categories={categories}
        activeCategory={activeCategory}
      />
      <Pagination
        basePath="/menu"
        page={currentPage}
        totalPages={totalPages}
        extraParams={{ category: activeCategory }}
      />
    </SitePage>
  );
}
