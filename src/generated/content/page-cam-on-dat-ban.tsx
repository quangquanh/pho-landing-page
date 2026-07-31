// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function CamOnDatBanContent() {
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
                {"id":"post-770","className":"post-770 page type-page status-publish hentry"},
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
                    " 05"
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
                      "Đặt bàn thành công"
                    )
                  )
                ),
                h(
                  "div",
                  {"className":"entry-content"},
                  h(
                    "h2",
                    {"style":{"textAlign":"center"}},
                    "Cám ơn bạn đã đặt bàn tại"
                  ),
                  h(
                    "h2",
                    {"style":{"textAlign":"center"}},
                    "Bún Quê Cô Nga"
                  ),
                  h(
                    "p",
                    {"style":{"textAlign":"center"}},
                    "Hẹn gặp bạn tại quán."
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
                      {"className":"share-social","href":"http://www.facebook.com/sharer.php?u=/cam-on-dat-ban/","target":"_blank"},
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
                      {"className":"share-social","href":"https://twitter.com/share?url=/cam-on-dat-ban/"},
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
                      {"className":"share-social","href":"https://plus.google.com/share?&hl=en&url=/cam-on-dat-ban/"},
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
