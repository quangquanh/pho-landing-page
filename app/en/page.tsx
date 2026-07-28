import SitePage from "@/components/site/site-page";
import { HomeContent } from "@/src/generated/content";
import { listArticles } from "@/src/server/repositories/articles";
import { listProducts } from "@/src/server/repositories/products";

export const revalidate = 3600;

export const metadata = {
  title: "Bún Quê Cô Nga | Bún Đậu Mắm Tôm — Vietnamese Home-style Cuisine",
  description:
    "Bún Quê Cô Nga brings you bún đậu mắm tôm and other authentic Hanoi home-style dishes, served in a modern, fresh, and convenient space.",
  alternates: { languages: { vi: "/", en: "/en" } },
};

export default async function HomePageEn() {
  const [{ items: allProducts }, { items: hotProducts }, { items: latestArticles }] =
    await Promise.all([
      listProducts({ limit: 50, offset: 0, published: true }),
      listProducts({ limit: 3, offset: 0, published: true, featured: true }),
      listArticles({ limit: 4, offset: 0, published: true }),
    ]);

  return (
    <SitePage locale="en">
      <HomeContent
        featuredProducts={allProducts}
        hotProducts={hotProducts}
        latestArticles={latestArticles}
        locale="en"
      />
    </SitePage>
  );
}
