// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function ChinhSachDoiTraContent() {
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
                {"id":"post-956","className":"post-956 page type-page status-publish hentry"},
                h(
                  "div",
                  {"className":"wrap_title"},
                  h(
                    "div",
                    {"className":"time_box"},
                    " 19 ",
                    h(
                      "span",
                      null,
                      "Tháng"
                    ),
                    " 01"
                  ),
                  h(
                    "div",
                    {"className":"title_red "},
                    " ",
                    h(
                      "span",
                      null,
                      "BÀI VIẾT"
                    ),
                    h(
                      "h1",
                      null,
                      "Chính sách đổi trả"
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"entry-content"},
                  h(
                    "h2",
                    null,
                    "1. Làm thế nào để trả hàng"
                  ),
                  h(
                    "ol",
                    null,
                    h(
                      "li",
                      null,
                      "Liên hệ với quán về việc tạm dừng đơn đặt hàng theo ",
                      h(
                        "strong",
                        null,
                        "hotline: (028) 62885577"
                      )
                    ),
                    h(
                      "li",
                      null,
                      "Thông báo lý do"
                    ),
                    h(
                      "li",
                      null,
                      "Cập nhật thông tin"
                    )
                  ),
                  h(
                    "h2",
                    null,
                    "2.  Trường hợp được trả hàng"
                  ),
                  h(
                    "ol",
                    null,
                    h(
                      "li",
                      null,
                      "Thông báo cho quán trước khi đơn hàng được giao"
                    ),
                    h(
                      "li",
                      null,
                      "Trong vòng 30 phút ngay khi đặt hàng"
                    )
                  )
                )
              ),
              h(
                "div",
                {"className":"text-center"},
                h(
                  "ul",
                  {"className":"list-inline share_social"},
                  h(
                    "li",
                    {"className":"active list-inline-item"},
                    h(
                      "a",
                      {"href":"#"},
                      h(
                        "i",
                        {"className":"fa fa-share-alt","aria-hidden":"true"}
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"list-inline-item"},
                    h(
                      "a",
                      {"className":"share-social","href":"http://www.facebook.com/sharer.php?u=/chinh-sach-doi-tra/","target":"_blank"},
                      h(
                        "i",
                        {"className":"fa fa-facebook","aria-hidden":"true"}
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"list-inline-item"},
                    h(
                      "a",
                      {"className":"share-social","href":"https://twitter.com/share?url=/chinh-sach-doi-tra/"},
                      h(
                        "i",
                        {"className":"fa fa-twitter","aria-hidden":"true"}
                      )
                    )
                  ),
                  h(
                    "li",
                    {"className":"list-inline-item"},
                    h(
                      "a",
                      {"className":"share-social","href":"https://plus.google.com/share?&hl=en&url=/chinh-sach-doi-tra/"},
                      h(
                        "i",
                        {"className":"fa fa-google-plus","aria-hidden":"true"}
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
