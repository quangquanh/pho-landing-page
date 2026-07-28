// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";
import type { JobPosting } from "@/src/generated/prisma/client";
import { JobList } from "@/components/backend-content";
import { t, type Locale } from "@/src/i18n/dictionary";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function TuyenDungContent({
  jobs = [],
  locale = "vi",
}: {
  jobs?: JobPosting[];
  locale?: Locale;
}) {
  return h(
    Fragment,
    null,
    h(
      "div",
      {"className":"content_site page_recruitment"},
      h(
        "div",
        {"className":"container"},
        h(
          "div",
          {"className":"box_top"},
          h(
            "div",
            {"className":"row"},
            h(
              "div",
              {"className":"col-md-4"},
              h(
                "div",
                {"className":"title_gray text-center"},
                " ",
                t(locale, "careersCorner"),
              )
            ),
            h(
              "div",
              {"className":"col-md-8"},
              h(
                "p",
                null,
                t(locale, "careersIntro"),
              )
            )
          )
        ),
        h(
          "div",
          {"className":"border_gray"},
          h(
            "div",
            {"className":"dash_line"}
          ),
          h(
            "div",
            {"className":"row"},
            h(
              "div",
              {"className":"col-md-4"},
              h(
                "figure",
                {"className":"img_up"},
                " ",
                h(
                  "img",
                  {"src":"/apps/themes/bundau/img/tuyendung.png","className":"img-fluid","alt":""}
                )
              )
            )
          ),
          h(JobList, { jobs, locale })
        )
      )
    )
  );
}
