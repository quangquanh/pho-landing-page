// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";
import type { Product, ProductCategory } from "@/src/generated/prisma/client";
import { ProductCategoryNav, ProductGrid } from "@/components/backend-content";
import type { Locale } from "@/src/i18n/dictionary";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function MenuContent({
  products = [],
  categories = [],
  activeCategory,
  locale = "vi",
}: {
  products?: Product[];
  categories?: ProductCategory[];
  activeCategory?: string;
  locale?: Locale;
}) {
  return h(
    Fragment,
    null,
    h(
      "div",
      {"id":"primary","className":"content-area"},
      h(
        "main",
        {"id":"main","className":"site-main","role":"main"},
        h(
          "div",
          {"className":"page_cate_shop"},
          h(
            "div",
            {"className":"container"},
            h(
              "div",
              {"className":"row"},
              h(ProductCategoryNav, { categories, activeCategory, locale }),
              h(ProductGrid, { products, locale })
            )
          )
        )
      )
    )
  );
}
