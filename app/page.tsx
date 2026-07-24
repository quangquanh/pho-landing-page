import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { HomeContent } from "@/src/generated/content";
import { listArticles } from "@/src/server/repositories/articles";
import { listProducts } from "@/src/server/repositories/products";

export const metadata: Metadata = {
  alternates: { languages: { vi: "/", en: "/en" } },
};
export const revalidate = 3600;

export default async function HomePage() {
  const [
    { items: configuredFeaturedProducts },
    { items: latestProducts },
    { items: latestArticles },
  ] =
    await Promise.all([
      listProducts({
        limit: 3,
        offset: 0,
        published: true,
        featured: true,
      }),
      listProducts({ limit: 3, offset: 0, published: true }),
      listArticles({ limit: 3, offset: 0, published: true }),
    ]);
  const featuredProducts = [
    ...configuredFeaturedProducts,
    ...latestProducts.filter(
      (product) =>
        !configuredFeaturedProducts.some(
          (featured) => featured.id === product.id,
        ),
    ),
  ].slice(0, 3);

  return (
    <SitePage>
      <HomeContent
        featuredProducts={featuredProducts}
        latestArticles={latestArticles}
      />
    </SitePage>
  );
}
