// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";
import type { Article } from "@/src/generated/prisma/client";
import { ArticleList, FeaturedArticle } from "@/components/backend-content";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function TinTucContent({ articles = [] }: { articles?: Article[] }) {
  return h(
    Fragment,
    null,
    h(
      "div",
      {"className":"news_page"},
      h(
        "div",
        {"className":"container"},
        h(FeaturedArticle, { article: articles[0] }),
        h(ArticleList, { articles: articles.slice(1) })
      )
    )
  );
}
