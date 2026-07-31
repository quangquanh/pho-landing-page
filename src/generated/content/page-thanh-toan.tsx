// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function ThanhToanContent() {
  return h(
    Fragment,
    null,
    h(
      "div",
      {"className":"space-top"}
    ),
    h(
      "div",
      {"className":"single_content"},
      h(
        "div",
        {"className":"container"},
        h(
          "div",
          {"className":"row justify-content-center"},
          h(
            "div",
            {"className":"col-sm-8"},
            h(
              "div",
              {"className":"border_gray"},
              h(
                "div",
                {"className":"border_line"}
              ),
              h(
                "article",
                {"id":"post-20","className":"post-20 page type-page status-publish hentry"},
                h(
                  "div",
                  {"className":"wrap_title"},
                  h(
                    "div",
                    {"className":"title_red none_meta"},
                    h(
                      "h1",
                      null,
                      "Giỏ hàng"
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"entry-content"},
                  h(
                    "div",
                    {"className":"woocommerce"},
                    h(
                      "div",
                      {"className":"woocommerce-notices-wrapper"}
                    ),
                    h(
                      "div",
                      {"className":"wc-empty-cart-message"},
                      h(
                        "div",
                        {"className":"cart-empty woocommerce-info"},
                        "Your cart is currently empty."
                      )
                    ),
                    h(
                      "p",
                      {"className":"return-to-shop"},
                      " ",
                      h(
                        "a",
                        {"className":"button wc-backward","href":"/menu/"},
                        " Return to shop "
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  );
}
