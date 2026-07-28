import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { Pagination } from "@/components/site/pagination";
import { ArticleList, FeaturedArticle } from "@/components/backend-content";
import { getStaticPage } from "@/src/site/page-config";
import { listArticles } from "@/src/server/repositories/articles";

const page = getStaticPage("tin-tuc");
const PAGE_SIZE = 12;

export const metadata: Metadata = {
  title: page.title,
  alternates: { languages: { vi: "/tin-tuc", en: "/en/tin-tuc" } },
};
export const revalidate = 3600;

type NewsPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function NewsPage({ searchParams }: NewsPageProps) {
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

  return (
    <SitePage bodyClass={page.bodyClass}>
      <div className="news_page">
        <div className="container">
          {isFirstPage ? (
            <>
              <FeaturedArticle article={items[0]} />
              <ArticleList articles={items.slice(1)} />
            </>
          ) : (
            <ArticleList articles={items} />
          )}
        </div>
      </div>
      <Pagination basePath="/tin-tuc" page={currentPage} totalPages={totalPages} />
    </SitePage>
  );
}
