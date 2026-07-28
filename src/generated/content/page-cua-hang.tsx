// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";
import { t, type Locale } from "@/src/i18n/dictionary";
import { translateBranch } from "@/src/i18n/en-content";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

const BRANCH_VI = {
  slug: "bau-cat-6",
  name: "BÚN QUÊ CÔ NGA - BÀU CÁT 6",
  address: "Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, phường Tân Bình, TP.HCM",
};

export default function CuaHangContent({ locale = "vi" }: { locale?: Locale }) {
  const branch = translateBranch(BRANCH_VI, locale);
  return h(
    Fragment,
    null,
    h(
      "div",
      {"className":"content_site store_site"},
      h(
        "div",
        {"className":"container"},
        h(
          "div",
          {"className":"row"},
          h(
            "div",
            {"className":"col-sm-5"},
            h(
              "div",
              {"className":"border_gray list_point_store"},
              h(
                "div",
                {"className":"title_red"},
                " ",
                t(locale, "storeHeading").split("\n")[0],
                " ",
                h(
                  "br",
                  null
                ),
                " ",
                t(locale, "storeHeading").split("\n")[1],
              ),
              h(
                "div",
                {"className":"inner_content"},
                h(
                  "ul",
                  {"className":"list-unstyled"},
                  h(
                    "li",
                    {"className":"clickshowmap"},
                    h(
                      "div",
                      {"className":"item","data-location":`<img src=''><div class='title_light text-center'>${branch.name}</div>|| 10.7905528|| 106.6422688|| 1`},
                      " ",
                      h(
                        "a",
                        {"id":"1","href":"#"},
                        " ",
                        h(
                          "span",
                          {"className":"title_gray"},
                          branch.name,
                        ),
                        " "
                      ),
                      h(
                        "p",
                        null,
                        `${t(locale, "addressLabel")} ${branch.address}`,
                      ),
                      h(
                        "p",
                        null,
                        `${t(locale, "phoneLabel")} 0945.753.168`,
                      )
                    )
                  )
                )
              )
            )
          ),
          h(
            "div",
            {"className":"col-sm-7"},
            h(
              "div",
              {"id":"map"}
            ),
          )
        )
      )
    )
  );
}
