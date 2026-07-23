import staticPages from "@/src/content/static-pages.json";

export type StaticPageSlug = keyof typeof staticPages;

export function getStaticPage(slug: StaticPageSlug) {
  return staticPages[slug];
}
