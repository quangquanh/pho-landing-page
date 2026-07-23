import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage } from "@/src/site/page-config";
import { listJobs } from "@/src/server/repositories/jobs";

const page = getStaticPage("tuyen-dung");

export const metadata: Metadata = { title: page.title };
export const revalidate = 3600;

export default async function RecruitmentPage() {
  const { items } = await listJobs({ limit: 100, offset: 0, published: true });
  const Content = pageComponents["tuyen-dung"];

  return (
    <SitePage bodyClass={page.bodyClass}>
      <Content jobs={items} />
    </SitePage>
  );
}
