import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { Pagination } from "@/components/site/pagination";
import { pageComponents } from "@/src/generated/content";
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
  const Content = pageComponents["tuyen-dung"];

  return (
    <SitePage bodyClass={page.bodyClass} locale="en">
      <Content jobs={items} locale="en" />
      <Pagination basePath="/en/tuyen-dung" page={currentPage} totalPages={totalPages} />
    </SitePage>
  );
}
