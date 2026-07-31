import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { HomeContent } from "@/src/generated/content";
import { listArticles } from "@/src/server/repositories/articles";
import { listProducts } from "@/src/server/repositories/products";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  description: t("vi", "homeDescription"),
  alternates: { canonical: "/", languages: { vi: "/", en: "/en" } },
  openGraph: {
    type: "website",
    title: "Bún Quê Cô Nga",
    description: t("vi", "homeDescription"),
    url: "/",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};
export const revalidate = 3600;

export default async function HomePage() {
  const [{ items: allProducts }, { items: hotProducts }, { items: latestArticles }] =
    await Promise.all([
      // "Đặc sản miền Trung" hiển thị nguyên thực đơn, theo đúng thứ tự menu.
      listProducts({ limit: 50, offset: 0, published: true }),
      listProducts({ limit: 3, offset: 0, published: true, featured: true }),
      listArticles({ limit: 4, offset: 0, published: true }),
    ]);

  return (
    <SitePage>
      <HomeContent
        featuredProducts={allProducts}
        hotProducts={hotProducts}
        latestArticles={latestArticles}
      />
    </SitePage>
  );
}
