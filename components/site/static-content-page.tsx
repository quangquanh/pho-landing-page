import type { ElementType } from "react";
import { pageComponents } from "@/src/generated/content";
import { getStaticPage, type StaticPageSlug } from "@/src/site/page-config";
import type { Locale } from "@/src/i18n/dictionary";
import SitePage from "./site-page";

export default function StaticContentPage({
  slug,
  locale = "vi",
}: {
  slug: StaticPageSlug;
  locale?: Locale;
}) {
  const Content = pageComponents[slug] as ElementType;
  const page = getStaticPage(slug);

  return (
    <SitePage bodyClass={page.bodyClass} locale={locale}>
      <Content locale={locale} />
    </SitePage>
  );
}
