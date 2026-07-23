import type { ElementType } from "react";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage, type StaticPageSlug } from "@/src/site/page-config";
import SitePage from "./site-page";

export default function StaticContentPage({ slug }: { slug: StaticPageSlug }) {
  const Content = pageComponents[slug] as ElementType;
  const page = getStaticPage(slug);

  return (
    <SitePage bodyClass={page.bodyClass}>
      <Content />
    </SitePage>
  );
}
