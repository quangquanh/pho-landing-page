// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import { createElement, Fragment, type ElementType, type ReactNode } from "react";
import type { JobPosting } from "@/src/generated/prisma/client";
import { JobList } from "@/components/backend-content";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

export default function TuyenDungContent({ jobs = [] }: { jobs?: JobPosting[] }) {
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
                " Góc tuyển dụng"
              )
            ),
            h(
              "div",
              {"className":"col-md-8"},
              h(
                "p",
                null,
                "Chúng tôi luôn trăn trở trong việc tìm kiếm những người đồng nghiệp chia sẻ chung đam mê. Nếu bạn đang tìm kiếm cho mình một công việc ổn định, hoặc có mong muốn được làm việc trong một môi trường chuyên nghiệp nhưng vẫn đầm ấm tình thương như gia đình, hoặc có khát vọng mang Bún Quê Cô Nga và nền văn hoá Việt Nam đi xa hơn nữa, chúng tôi xin đón chào!"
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
          h(JobList, { jobs })
        )
      )
    )
  );
}
