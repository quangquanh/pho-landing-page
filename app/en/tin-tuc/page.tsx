import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { Pagination } from "@/components/site/pagination";
import { ArticleList, FeaturedArticle } from "@/components/backend-content";
import { getStaticPage } from "@/src/site/page-config";
import { listArticles } from "@/src/server/repositories/articles";
import { t } from "@/src/i18n/dictionary";
import { translateArticle } from "@/src/i18n/en-content";

const page = getStaticPage("tin-tuc");
const PAGE_SIZE = 12;

export const metadata: Metadata = {
  title: "News & Events | Bún Quê Cô Nga",
  description: t("en", "newsDescription"),
  alternates: { canonical: "/en/tin-tuc", languages: { vi: "/tin-tuc", en: "/en/tin-tuc" } },
  openGraph: {
    type: "website",
    title: "News & Events | Bún Quê Cô Nga",
    description: t("en", "newsDescription"),
    url: "/en/tin-tuc",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};
export const revalidate = 3600;

type NewsPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function NewsPageEn({ searchParams }: NewsPageProps) {
  const params = await searchParams;
  const requestedPage = typeof params.page === "string" ? Number.parseInt(params.page, 10) : 1;
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const isFirstPage = currentPage === 1;
  const { items, total } = await listArticles({
    limit: PAGE_SIZE,
    offset: isFirstPage ? 0 : (currentPage - 1) * PAGE_SIZE,
    published: true,
  });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `/${item.slug}/`,
      name: translateArticle(item, "en").title,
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
      <div className="news_page">
        <div className="container">
          <h1 className="screen-reader-text">
            {t("en", "newsMasthead").replace("\n", " ")}
          </h1>
          {isFirstPage ? (
            <>
              <FeaturedArticle article={items[0]} locale="en" />
              <ArticleList articles={items.slice(1)} locale="en" />
            </>
          ) : (
            <ArticleList articles={items} locale="en" />
          )}
        </div>
      </div>
      <Pagination basePath="/en/tin-tuc" page={currentPage} totalPages={totalPages} />
    </SitePage>
  );
}
