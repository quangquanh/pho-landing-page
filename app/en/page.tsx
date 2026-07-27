import SitePageEn from "@/components/site/site-page-en";
import HomeContentEn from "@/components/site/home-content-en";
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
    <SitePageEn>
      <HomeContentEn
        featuredProducts={featuredProducts}
        latestArticles={latestArticles}
      />
    </SitePageEn>
  );
}
