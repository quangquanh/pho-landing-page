import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { Pagination } from "@/components/site/pagination";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage } from "@/src/site/page-config";
import { listProductCategories } from "@/src/server/repositories/product-categories";
import { listProducts } from "@/src/server/repositories/products";
import { t } from "@/src/i18n/dictionary";
import { translateProduct } from "@/src/i18n/en-content";

const page = getStaticPage("menu");
const PAGE_SIZE = 24;

export const metadata: Metadata = {
  title: "Our Menu | Bún Quê Cô Nga",
  description: t("en", "menuDescription"),
  alternates: { canonical: "/en/menu", languages: { vi: "/menu", en: "/en/menu" } },
  openGraph: {
    type: "website",
    title: "Our Menu | Bún Quê Cô Nga",
    description: t("en", "menuDescription"),
    url: "/en/menu",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `/san-pham/${item.slug}/`,
      name: translateProduct(item, "en").name,
    })),
  };

  return (
    <SitePage bodyClass={page.bodyClass} locale="en">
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
