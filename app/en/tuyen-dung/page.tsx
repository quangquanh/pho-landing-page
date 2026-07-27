import type { Metadata } from "next";
import SitePageEn from "@/components/site/site-page-en";
import { Pagination } from "@/components/site/pagination";
import TuyenDungContentEn from "@/components/site/tuyen-dung-content-en";
import { getStaticPage } from "@/src/site/page-config";
import { listJobs } from "@/src/server/repositories/jobs";

const page = getStaticPage("tuyen-dung");
const PAGE_SIZE = 12;

export const metadata: Metadata = {
  title: "Careers | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/tuyen-dung", en: "/en/tuyen-dung" } },
};
export const revalidate = 3600;

type RecruitmentPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function RecruitmentPageEn({ searchParams }: RecruitmentPageProps) {
  const params = await searchParams;
  const requestedPage = typeof params.page === "string" ? Number.parseInt(params.page, 10) : 1;
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const { items, total } = await listJobs({
    limit: PAGE_SIZE,
    offset: (currentPage - 1) * PAGE_SIZE,
    published: true,
  });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <SitePageEn bodyClass={page.bodyClass}>
      <TuyenDungContentEn jobs={items} />
      <Pagination basePath="/en/tuyen-dung" page={currentPage} totalPages={totalPages} />
    </SitePageEn>
  );
}
