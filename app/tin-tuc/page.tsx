import type { Metadata } from "next";
import SitePage from "@/components/site/site-page";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage } from "@/src/site/page-config";
import { listArticles } from "@/src/server/repositories/articles";

const page = getStaticPage("tin-tuc");

export const metadata: Metadata = { title: page.title };
export const revalidate = 3600;

export default async function NewsPage() {
  const { items } = await listArticles({ limit: 100, offset: 0, published: true });
  const Content = pageComponents["tin-tuc"];

  return (
    <SitePage bodyClass={page.bodyClass}>
      <Content articles={items} />
    </SitePage>
  );
}
