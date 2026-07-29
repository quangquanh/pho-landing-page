import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { HomeContent } from "@/src/generated/content";
import { listArticles } from "@/src/server/repositories/articles";
import { listProducts } from "@/src/server/repositories/products";
import { t } from "@/src/i18n/dictionary";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Bún Quê Cô Nga | Bún mắm, bún nước lèo, bánh tráng cuốn - gỏi",
  description: t("en", "homeDescription"),
  alternates: { canonical: "/en", languages: { vi: "/", en: "/en" } },
  openGraph: {
    type: "website",
    title: "Bún Quê Cô Nga",
    description: t("en", "homeDescription"),
    url: "/en",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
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
