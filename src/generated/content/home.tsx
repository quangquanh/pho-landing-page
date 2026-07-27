// File được tạo tự động từ snapshot bằng npm run generate:tsx.
import {
  createElement,
  Fragment,
  type ElementType,
  type ReactNode,
} from "react";

const h = (
  type: ElementType,
  props: Record<string, unknown> | null,
  ...children: ReactNode[]
) => createElement(type, props, ...children);

type HomeProduct = {
  slug: string;
  name: string;
  imageUrl: string;
};

type HomeArticle = {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  publishedAt: Date | string | null;
  createdAt: Date | string;
};

const fallbackProducts: HomeProduct[] = [
  {
    slug: "cha-muc",
    name: "Chả Mực",
    imageUrl: "/apps/uploads/2025/09/DauHomemade-13-05-20250406-400x400.jpg",
  },
  {
    slug: "bun-dau-homemade-2",
    name: "Bún đậu Homemade đặc biệt",
    imageUrl:
      "/apps/uploads/2021/10/dặc-biệt-1-scaled-e1672555436164-400x400.jpg",
  },
  {
    slug: "bun-dau-homemade-1",
    name: "Bún đậu Homemade",
    imageUrl: "/apps/uploads/2021/10/DSC5806-1-400x400.jpg",
  },
];

const fallbackArticles: HomeArticle[] = [
  {
    slug: "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon",
    title:
      "ĐẬU 42 NGUYỄN TRƯỜNG TỘ – KHÔNG GIAN HÀ NỘI HERITAGE GIỮA LÒNG SÀI GÒN",
    excerpt:
      "Ngôi nhà mới của Đậu mang một dáng vẻ rất riêng và gần Hà Nội hơn.",
    imageUrl: "/apps/uploads/2026/07/IMG_9941-400x270.jpg",
    publishedAt: "2026-07-13T07:00:00+07:00",
    createdAt: "2026-07-13T07:00:00+07:00",
  },
  {
    slug: "nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi",
    title: "NHÀ MỚI 42 NGUYỄN TRƯỜNG TỘ MỜI CẢ NHÀ GHÉ CHƠI",
    excerpt:
      "Sau những ngày tất bật chuẩn bị, căn nhà mới của Đậu đã chính thức mở cửa.",
    imageUrl: "/apps/uploads/2026/07/DSC03158-400x270.jpg",
    publishedAt: "2026-07-11T07:10:00+07:00",
    createdAt: "2026-07-11T07:10:00+07:00",
  },
  {
    slug: "quay-nong-ha-noi-mon-ngon-moi-nha-dau",
    title: "QUẨY NÓNG HÀ NỘI – MÓN NGON MỚI NHÀ ĐẬU",
    excerpt: "Có những món ăn không chỉ để no mà còn để nhớ.",
    imageUrl: "/apps/uploads/2026/07/Untitled-3-01-400x270.png",
    publishedAt: "2026-07-01T07:12:00+07:00",
    createdAt: "2026-07-01T07:12:00+07:00",
  },
];

function homeDate(article: HomeArticle) {
  const date = new Date(article.publishedAt || article.createdAt);
  return new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  })
    .format(date)
    .toUpperCase();
}

export default function HomeContent({
  featuredProducts = fallbackProducts,
  latestArticles = fallbackArticles,
}: {
  featuredProducts?: HomeProduct[];
  latestArticles?: HomeArticle[];
}) {
  const products = [...featuredProducts, ...fallbackProducts].slice(0, 3);
  const articles = [...latestArticles, ...fallbackArticles].slice(0, 3);
  return h(
    Fragment,
    null,
    h(
      "div",
      { className: "content_site home_site" },
      h(
        "div",
        { className: "container" },
        h(
          "div",
          { className: "box_first" },
          h(
            "div",
            { className: "row" },
            h(
              "div",
              { className: "col-md-9" },
              h(
                "div",
                { className: "box_content_left" },
                h(
                  "div",
                  { className: "row margin-5" },
                  h(
                    "div",
                    { className: "col-md-7 order-sm-last padding-5" },
                    h(
                      "figure",
                      { className: "mark_video" },
                      h("div", { className: "top" }),
                      h("div", { className: "bottom" }),
                      h("div", { className: "red" }),
                      h(
                        "video",
                        { muted: true, loop: true, autoPlay: true },
                        " ",
                        h("source", {
                          src: "/apps/uploads/2018/10/output.mp4",
                          type: "video/mp4",
                        }),
                        " Your browser does not support the video tag.",
                      ),
                    ),
                  ),
                  h(
                    "div",
                    {
                      className:
                        "col-md-5 order-sm-first padding-5 d-none d-md-block",
                    },
                    h(
                      "div",
                      { className: "note" },
                      " ",
                      h("img", {
                        src: "/apps/uploads/2018/10/note.png",
                        className: "img-fluid",
                        alt: "",
                      }),
                    ),
                  ),
                  h(
                    "div",
                    { className: "col-12 d-block d-md-none" },
                    h(
                      "div",
                      { className: "box_content_right" },
                      h(
                        "div",
                        { className: "title_red" },
                        " MỘT VÒNG HÀ THÀNH",
                      ),
                      h(
                        "div",
                        { className: "content_editor" },
                        h(
                          "p",
                          null,
                          "Hà Nội là thủ đô của nước Cộng hòa xã hội chủ nghĩa Việt Nam và cũng là kinh đô của hầu hết các vương triều phong kiến Việt trước đây. Do đó, lịch sử Hà Nội gắn liền với sự thăng trầm của lịch sử Việt Nam qua các thời kỳ.",
                        ),
                        h(
                          "p",
                          null,
                          "Hà Nội là thành phố trực thuộc trung ương có diện tích lớn nhất cả nước từ khi tỉnh Hà Tây sáp nhập vào, đồng thời cũng là địa phương đứng thứ nhì về dân số với gần 8 triệu người (năm 2018), sau Thành phố Hồ Chí Minh. Tuy nhiên, nếu tính những người cư trú không đăng ký thì dân số thực tế của thành phố này năm 2017 là hơn 9 triệu người.",
                        ),
                        h(
                          "p",
                          null,
                          h("img", {
                            decoding: "async",
                            className: "alignnone wp-image-607 size-medium",
                            src: "/apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2-300x201.jpg",
                            alt: "",
                            width: "300",
                            height: "201",
                            srcSet:
                              "/apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2-300x201.jpg 300w, /apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2.jpg 700w",
                            sizes: "(max-width: 300px) 100vw, 300px",
                          }),
                        ),
                      ),
                    ),
                  ),
                ),
                h(
                  "div",
                  { className: "special_food border_gray" },
                  h("div", { className: "dash_line" }),
                  h(
                    "div",
                    { className: "title_gray" },
                    " ĐẶC SẢN ĐẤT HÀ THÀNH",
                  ),
                  h(
                    "div",
                    { className: "row" },
                    h(
                      "div",
                      { className: "col-md-6" },
                      h(
                        "div",
                        { className: "content_editor" },
                        h(
                          "p",
                          null,
                          "Hà Nội là cái nôi của một nền ẩm thực giản dị, đơn sơ nhưng chứa đựng trong từng món ăn sự chăm chút, tinh tế và tỉ mỉ của người nấu. Chỉ cần một chút thay đổi trong cách chế biến thì người Hà Nội cũng nhận ra món ăn đã bị biến thể ít nhiều. Đến đậu hũ cho món bún đậu cũng phải chiên lửa thật khéo, để mặt ngoài vẫn giòn nhưng bên trong thì đậu vẫn còn mềm, béo và thơm khi cắt ra, hay đến món chả rươi cũng phải làm thật kỹ lưỡng để chả không bị khô, và rươi trong chả vẫn không bị mất vị. Đến chén nước chấm cũng phải tỉ mỉ trong từng nguyên liệu thêm vào, vì chỉ thiếu một thành phần thì phần linh hồn của món ăn đã mất đi quá nửa.",
                        ),
                        h(
                          "p",
                          null,
                          h("img", {
                            fetchPriority: "high",
                            decoding: "async",
                            className: "alignnone wp-image-609 size-medium",
                            src: "/apps/uploads/2018/11/IMG_3740-300x200.jpg",
                            alt: "",
                            width: "300",
                            height: "200",
                          }),
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-md-6" },
                      h(
                        "div",
                        {
                          className: "bg_absolute",
                          style: {
                            background:
                              "url('/apps/uploads/2018/10/bundau-e1542700354476.png') no-repeat center center / cover",
                          },
                        },
                        h("div", { className: "top" }),
                        h("div", { className: "bottom" }),
                        h("div", { className: "red" }),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            h(
              "div",
              { className: "col-md-3 d-none d-md-block" },
              h(
                "div",
                { className: "box_content_right" },
                h("div", { className: "title_red" }, " MỘT VÒNG HÀ THÀNH"),
                h(
                  "div",
                  { className: "content_editor" },
                  h(
                    "p",
                    null,
                    "Hà Nội là thủ đô của nước Cộng hòa xã hội chủ nghĩa Việt Nam và cũng là kinh đô của hầu hết các vương triều phong kiến Việt trước đây. Do đó, lịch sử Hà Nội gắn liền với sự thăng trầm của lịch sử Việt Nam qua các thời kỳ.",
                  ),
                  h(
                    "p",
                    null,
                    "Hà Nội là thành phố trực thuộc trung ương có diện tích lớn nhất cả nước từ khi tỉnh Hà Tây sáp nhập vào, đồng thời cũng là địa phương đứng thứ nhì về dân số với gần 8 triệu người (năm 2018), sau Thành phố Hồ Chí Minh. Tuy nhiên, nếu tính những người cư trú không đăng ký thì dân số thực tế của thành phố này năm 2017 là hơn 9 triệu người.",
                  ),
                  h(
                    "p",
                    null,
                    h("img", {
                      decoding: "async",
                      className: "alignnone wp-image-607 size-medium",
                      src: "/apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2-300x201.jpg",
                      alt: "",
                      width: "300",
                      height: "201",
                      srcSet:
                        "/apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2-300x201.jpg 300w, /apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2.jpg 700w",
                      sizes: "(max-width: 300px) 100vw, 300px",
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
        h(
          "div",
          { className: "box_second" },
          h(
            "div",
            { className: "row" },
            h(
              "div",
              { className: "col-md-4" },
              h(
                "div",
                { className: "left_content" },
                h(
                  "div",
                  { className: "content_top" },
                  h("div", { className: "title_gray" }, " HÀNH TRÌNH"),
                  h("div", { className: "title_red" }, " BÚN ĐẬU"),
                  h(
                    "div",
                    null,
                    h(
                      "p",
                      null,
                      "Bún đậu mắm tôm là một món ăn dân dã rất được ưa chuộng tại miền Bắc Việt Nam.",
                      h("br", null),
                      " Một mẹt bún đậu mắm tôm luôn có đầy đủ chất dinh dưỡng: bún lá ép chặt làm từ bột gạo, đậu mơ rán giòn ngoài mặt nhưng vẫn thơm bùi bên trong, thêm vài lát thịt chân giò hấp và chả cốm chiên ráo dầu, ăn kèm với rau kinh giới, rau tía tô và dưa leo. Tất cả đều tạo nên một bản giao hưởng bằng vị giác cuốn hút thực khách, bất kể tuổi tác, địa vị.",
                    ),
                  ),
                ),
                h(
                  "div",
                  { className: "content_mid" },
                  h(
                    "div",
                    { className: "border_gray" },
                    h("div", { className: "title_gray" }, " BÍ QUYẾT MẮM TÔM"),
                    h(
                      "div",
                      { className: "content_editor" },
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          { style: { fontWeight: "400" } },
                          "Để có một bát mắm tôm ngon, chuẩn vị Hà Thành, cần phải pha đúng kiểu:",
                        ),
                      ),
                      h(
                        "ul",
                        null,
                        h(
                          "li",
                          null,
                          h(
                            "span",
                            { style: { fontWeight: "400" } },
                            h("strong", null, "Bước 1:"),
                            " Mắm tôm loại I được cho vào một bát con, vắt thêm 1 – 2 quả quất.",
                          ),
                        ),
                        h(
                          "li",
                          null,
                          h(
                            "span",
                            { style: { fontWeight: "400" } },
                            h("strong", null, "Bước 2:"),
                            " Cho thêm 1 ít đường nâu để mắm có vị ngọt dịu, không hăng, không gắt. Đổ thêm ít dầu chiên nóng còn đang xèo xèo, vừa giúp đánh bông mắm tôm dễ dàng, lại làm mắm tôm vừa thơm vừa chín. ",
                          ),
                        ),
                        h(
                          "li",
                          null,
                          h(
                            "span",
                            { style: { fontWeight: "400" } },
                            h("strong", null, "Bước 3:"),
                            " Dùng đũa nhanh tay đánh hỗn hợp đến khi lớp mắm tôm bông lên.",
                          ),
                        ),
                        h(
                          "li",
                          null,
                          h(
                            "span",
                            { style: { fontWeight: "400" } },
                            h("strong", null, "Bước 4:"),
                            " Ớt tươi thái lát, cho thêm vào bát mắm tôm, tạo vị cay nhẹ “hít hà” ngon ngon.",
                          ),
                        ),
                      ),
                      h(
                        "p",
                        null,
                        h(
                          "span",
                          { style: { fontWeight: "400" } },
                          "Hãy pha một bát mắm tôm theo tuần tự các bước nhà Đậu hướng dẫn, đừng đổ lỗi cho Đậu nếu quý khách lỡ “nghiện” món này nhé!",
                        ),
                      ),
                      h(
                        "p",
                        null,
                        h("img", {
                          decoding: "async",
                          className: "aligncenter wp-image-399 size-full",
                          src: "/apps/uploads/2018/10/mamtom.png",
                          alt: "",
                          width: "360",
                          height: "301",
                          srcSet:
                            "/apps/uploads/2018/10/mamtom.png 360w, /apps/uploads/2018/10/mamtom-300x251.png 300w",
                          sizes: "(max-width: 360px) 100vw, 360px",
                        }),
                      ),
                    ),
                  ),
                ),
                h(
                  "div",
                  { className: "content_bottom d-none d-md-block" },
                  " ",
                  h("img", {
                    src: "/apps/uploads/2018/10/intro.png",
                    className: "img-fluid",
                    alt: "",
                  }),
                ),
              ),
            ),
            h(
              "div",
              { className: "col-md-8" },
              h(
                "div",
                { className: "right_content", id: "trigger" },
                h(
                  "div",
                  {
                    className: "text-center product_detail",
                    id: "scroll_show",
                  },
                  h(
                    "div",
                    { className: "left-top text-right" },
                    h(
                      "div",
                      { className: "text_animate" },
                      h("p", null, "Bún bò"),
                    ),
                  ),
                  h(
                    "div",
                    { className: "right-top" },
                    h(
                      "div",
                      { className: "d-inline text_animate" },
                      h("p", null, "Trái tắc"),
                    ),
                    " ",
                    h("img", {
                      src: "/apps/themes/bundau/img/tac.png",
                      alt: "",
                    }),
                  ),
                  h(
                    "div",
                    { className: "left-bottom" },
                    h(
                      "div",
                      { className: "text_animate" },
                      h("p", null, "Giá trụng"),
                    ),
                    " ",
                    h("img", {
                      src: "/apps/themes/bundau/img/chanhot.png",
                      alt: "",
                    }),
                    h(
                      "div",
                      { className: "text_animate" },
                      h("p", null, "Chanh và ớt"),
                    ),
                  ),
                  h(
                    "div",
                    { className: "right-bottom" },
                    " ",
                    h("img", {
                      src: "/apps/themes/bundau/img/chenmamtom.png",
                      alt: "",
                      className: "clone-chili-bowl",
                    }),
                    h(
                      "div",
                      { className: "text_animate" },
                      h("p", null, "Mắm ớt"),
                    ),
                  ),
                  h(
                    "div",
                    { className: "right-mid" },
                    " ",
                    h("img", {
                      src: "/apps/themes/bundau/img/la.png",
                      alt: "",
                    }),
                    h(
                      "div",
                      { className: "text_animate" },
                      h("p", null, "Thịt bò"),
                    ),
                  ),
                  h(
                    "div",
                    { className: "top_arrow" },
                    " ",
                    h(
                      "svg",
                      {
                        version: "1.0",
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "146.000000pt",
                        height: "161.000000pt",
                        viewBox: "0 0 146.000000 161.000000",
                        preserveAspectRatio: "xMidYMid meet",
                      },
                      " ",
                      h(
                        "metadata",
                        null,
                        " Created by potrace 1.15, written by Peter Selinger 2001-2017 ",
                      ),
                      " ",
                      h(
                        "g",
                        {
                          transform:
                            "translate(0.000000,161.000000) scale(0.100000,-0.100000)",
                          stroke: "#38260E",
                          fill: "none",
                          strokeWidth: "10",
                          strokeLinecap: "round",
                          strokeMiterlimit: "0",
                        },
                        " ",
                        h("path", {
                          id: "top1",
                          d: "M135 1579 c-22 -17 -61 -42 -87 -55 -57 -29 -59 -43 -19 -105 47 -74\n98 -109 157 -109 19 0 24 5 24 25 0 17 -18 43 -60 84 -33 33 -60 61 -60 63 0\n2 24 22 53 43 63 48 69 56 55 72 -14 18 -17 17 -63 -18z",
                        }),
                        " ",
                        h("path", {
                          id: "top2",
                          d: "M177 1503 c-4 -3 -7 -14 -7 -23 0 -15 15 -18 108 -23 137 -7 234 -33\n378 -102 149 -70 293 -173 419 -300 152 -151 237 -290 271 -443 49 -221 -58\n-470 -237 -549 -30 -13 -39 -22 -37 -38 7 -48 152 7 233 90 164 167 195 437\n77 670 -134 267 -484 546 -829 664 -127 43 -355 76 -376 54z",
                        }),
                        " ",
                      ),
                      " ",
                    ),
                  ),
                  h(
                    "div",
                    { className: "right1_arrow" },
                    " ",
                    h(
                      "svg",
                      {
                        version: "1.0",
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "131.000000pt",
                        height: "77.000000pt",
                        viewBox: "0 0 131.000000 77.000000",
                        preserveAspectRatio: "xMidYMid meet",
                      },
                      " ",
                      h(
                        "metadata",
                        null,
                        " Created by potrace 1.15, written by Peter Selinger 2001-2017 ",
                      ),
                      " ",
                      h(
                        "g",
                        {
                          transform:
                            "translate(0.000000,77.000000) scale(0.100000,-0.100000)",
                          stroke: "#38260E",
                          fill: "none",
                          strokeWidth: "10",
                          strokeLinecap: "round",
                          strokeMiterlimit: "0",
                        },
                        " ",
                        h("path", {
                          id: "right1",
                          d: "M41 762 c-19 -4 -36 -13 -39 -20 -3 -9 21 -11 110 -6 193 11 340 -18\n513 -101 184 -89 364 -236 491 -405 63 -83 94 -108 94 -78 0 6 -14 36 -31 67\n-146 259 -429 453 -770 527 -79 17 -312 27 -368 16z",
                        }),
                        " ",
                        h("path", {
                          id: "right2",
                          d: "M1260 170 c0 -93 -2 -102 -17 -95 -54 20 -134 37 -149 31 -17 -6 -17\n-8 2 -25 20 -20 133 -67 184 -77 36 -8 37 -2 14 106 -8 41 -14 92 -12 114 2\n25 -2 41 -9 43 -10 4 -13 -20 -13 -97z",
                        }),
                        " ",
                      ),
                      " ",
                    ),
                  ),
                  // h(
                  //   "div",
                  //   {"className":"right2_arrow"},
                  //   " ",
                  //   h(
                  //     "svg",
                  //     {"version":"1.0","xmlns":"http://www.w3.org/2000/svg","width":"203.000000pt","height":"104.000000pt","viewBox":"0 0 203.000000 104.000000","preserveAspectRatio":"xMidYMid meet"},
                  //     " ",
                  //     h(
                  //       "metadata",
                  //       null,
                  //       " Created by potrace 1.15, written by Peter Selinger 2001-2017 "
                  //     ),
                  //     " ",
                  //     h(
                  //       "g",
                  //       {"transform":"translate(0.000000,104.000000) scale(0.100000,-0.100000)","stroke":"#38260E","fill":"none","strokeWidth":"10","strokeLinecap":"round","strokeMiterlimit":"0"},
                  //       " ",
                  //       h(
                  //         "path",
                  //         {"id":"right3","d":"M965 1016 c-161 -75 -229 -298 -144 -473 31 -64 127 -163 198 -203\n33 -19 61 -38 61 -42 0 -11 -96 -87 -164 -128 -148 -90 -340 -125 -530 -97\n-182 28 -288 91 -336 200 -25 56 -56 66 -45 14 38 -186 261 -297 575 -285 202\n8 369 80 521 226 l46 44 64 -20 c208 -64 474 -54 660 26 l46 20 -5 -24 c-6\n-31 22 -42 48 -19 24 22 70 112 70 137 0 16 -9 18 -75 18 -60 0 -75 -3 -75\n-15 0 -10 10 -15 28 -15 41 0 57 -13 36 -31 -31 -25 -207 -84 -296 -99 -126\n-20 -288 -8 -405 31 l-62 20 64 85 c146 191 186 351 123 496 -25 59 -93 121\n-155 142 -72 25 -187 21 -248 -8z m242 -48 c131 -61 167 -214 90 -381 -26 -57\n-117 -184 -177 -251 -12 -12 -111 48 -175 106 -36 32 -66 73 -87 116 -28 57\n-33 76 -33 142 1 219 195 355 382 268z"}
                  //       ),
                  //       " "
                  //     ),
                  //     " "
                  //   )
                  // ),
                  h(
                    "div",
                    { className: "left_arrow" },
                    " ",
                    h(
                      "svg",
                      {
                        version: "1.0",
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "131.000000pt",
                        height: "77.000000pt",
                        viewBox: "0 0 131.000000 77.000000",
                        preserveAspectRatio: "xMidYMid meet",
                      },
                      " ",
                      h(
                        "metadata",
                        null,
                        " Created by potrace 1.15, written by Peter Selinger 2001-2017 ",
                      ),
                      " ",
                      h(
                        "g",
                        {
                          transform:
                            "translate(0.000000,77.000000) scale(0.100000,-0.100000)",
                          stroke: "#38260E",
                          fill: "none",
                          strokeWidth: "10",
                          strokeLinecap: "round",
                          strokeMiterlimit: "0",
                        },
                        " ",
                        h("path", {
                          id: "left1",
                          d: "M1020 765 c-8 -2 -49 -9 -90 -15 -332 -54 -648 -264 -799 -531 -17\n-31 -31 -61 -31 -67 0 -28 30 -8 66 46 60 89 258 280 354 344 229 150 431 208\n678 194 89 -5 113 -3 110 6 -3 7 -22 16 -44 20 -38 7 -214 9 -244 3z",
                        }),
                        " ",
                        h("path", {
                          id: "left2",
                          d: "M28 264 c-3 -3 -4 -22 -1 -42 2 -20 -2 -71 -11 -112 -23 -108 -22\n-114 14 -106 51 10 164 57 184 77 19 17 19 19 2 25 -15 6 -95 -11 -148 -31\n-16 -7 -18 2 -18 94 0 91 -5 113 -22 95z",
                        }),
                        " ",
                      ),
                      " ",
                    ),
                  ),
                  " ",
                  h("img", {
                    src: "/apps/themes/bundau/img/bundaufull.png",
                    className: "img-fluid margin-auto img_primary scroll",
                    alt: "",
                  }),
                ),
                h(
                  "div",
                  { className: "content-bottom" },
                  h(
                    "div",
                    { className: "title_light" },
                    " ĐẶC SẢN ĐẤT HÀ THÀNH",
                  ),
                  h(
                    "div",
                    { className: "list_product" },
                    h(
                      "div",
                      { className: "row margin-5" },
                      h(
                        "div",
                        { className: "col-md-4 padding-5" },
                        h(
                          "div",
                          { className: "item_product" },
                          h(
                            "figure",
                            { className: "mark_img" },
                            " ",
                            h(
                              "a",
                              { href: `/san-pham/${products[0].slug}/` },
                              " ",
                              h("img", {
                                width: "400",
                                height: "400",
                                src: products[0].imageUrl,
                                className: "img-fluid zoom wp-post-image",
                                alt: products[0].name,
                                decoding: "async",
                                sizes: "(max-width: 400px) 100vw, 400px",
                              }),
                              " ",
                            ),
                          ),
                          h(
                            "div",
                            { className: "title_product text-center" },
                            " ",
                            h(
                              "a",
                              { href: `/san-pham/${products[0].slug}/` },
                              products[0].name,
                            ),
                          ),
                        ),
                      ),
                      h(
                        "div",
                        { className: "col-md-4 padding-5" },
                        h(
                          "div",
                          { className: "item_product" },
                          h(
                            "figure",
                            { className: "mark_img" },
                            " ",
                            h(
                              "a",
                              { href: `/san-pham/${products[1].slug}/` },
                              " ",
                              h("img", {
                                width: "400",
                                height: "400",
                                src: products[1].imageUrl,
                                className: "img-fluid zoom wp-post-image",
                                alt: products[1].name,
                                decoding: "async",
                                sizes: "(max-width: 400px) 100vw, 400px",
                              }),
                              " ",
                            ),
                          ),
                          h(
                            "div",
                            { className: "title_product text-center" },
                            " ",
                            h(
                              "a",
                              { href: `/san-pham/${products[1].slug}/` },
                              products[1].name,
                            ),
                          ),
                        ),
                      ),
                      h(
                        "div",
                        { className: "col-md-4 padding-5" },
                        h(
                          "div",
                          { className: "item_product" },
                          h(
                            "figure",
                            { className: "mark_img" },
                            " ",
                            h(
                              "a",
                              { href: `/san-pham/${products[2].slug}/` },
                              " ",
                              h("img", {
                                width: "400",
                                height: "400",
                                src: products[2].imageUrl,
                                className: "img-fluid zoom wp-post-image",
                                alt: products[2].name,
                                decoding: "async",
                                sizes: "(max-width: 400px) 100vw, 400px",
                              }),
                              " ",
                            ),
                          ),
                          h(
                            "div",
                            { className: "title_product text-center" },
                            " ",
                            h(
                              "a",
                              { href: `/san-pham/${products[2].slug}/` },
                              products[2].name,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  h(
                    "div",
                    { className: "text-center" },
                    " ",
                    h(
                      "a",
                      { href: "/menu/", className: "btn btn-style-site" },
                      "KHÁM PHÁ NGAY",
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        h(
          "div",
          { className: "box_third" },
          h(
            "div",
            { className: "box_inner" },
            h(
              "div",
              { className: "wave_1" },
              " ",
              h("img", {
                src: "/apps/themes/bundau/img/song1.png",
                className: "img-fluid",
                alt: "",
              }),
            ),
            h(
              "div",
              { className: "wave_2" },
              " ",
              h("img", {
                src: "/apps/themes/bundau/img/song2.png",
                className: "img-fluid",
                alt: "",
              }),
            ),
            h(
              "div",
              { className: "wave_3" },
              " ",
              h("img", {
                src: "/apps/themes/bundau/img/song3.png",
                className: "img-fluid",
                alt: "",
              }),
            ),
            h(
              "div",
              { className: "row" },
              h(
                "div",
                { className: "col-md-6 order-md-2" },
                h(
                  "div",
                  { className: "title_light text-center" },
                  " CHƯƠNG TRÌNH",
                  h("br", null),
                  " MÚA RỐI NƯỚC",
                ),
                h(
                  "div",
                  { className: "content_padding" },
                  h(
                    "div",
                    { className: "row" },
                    h(
                      "div",
                      { className: "col-md-6" },
                      h(
                        "div",
                        null,
                        h(
                          "p",
                          null,
                          "Múa Rối Nước là một hình thức biểu diễn văn hoá nghệ thuật đặc trưng tại miền Bắc Việt Nam, nơi có chú Tễu pha trò, mục đồng chăn trâu, bác nông dân cày cấy...",
                        ),
                      ),
                    ),
                    h(
                      "div",
                      { className: "col-md-6" },
                      h(
                        "div",
                        null,
                        h(
                          "p",
                          null,
                          "Múa Rối Nước tại Bún Quê Cô Nga không chỉ mang lại tiếng cười cho các em nhỏ và gia đình, mà còn đem lại những bài học đáng để chúng ta suy ngẫm.",
                        ),
                      ),
                    ),
                  ),
                ),
                h(
                  "div",
                  { className: "text-center" },
                  " ",
                  h(
                    "a",
                    { className: "btn btn-style-site", href: "/mua-roi-nuoc/" },
                    "KHÁM PHÁ NGAY",
                  ),
                ),
              ),
              h(
                "div",
                { className: "col-md-6 order-md-1" },
                h(
                  "div",
                  { className: "puppet_box" },
                  h(
                    "div",
                    { className: "puppet_1" },
                    " ",
                    h("img", {
                      src: "/apps/themes/bundau/img/roinuoc.png",
                      className: "img-fluid",
                      alt: "",
                    }),
                  ),
                  h(
                    "div",
                    { className: "puppet_2" },
                    " ",
                    h("img", {
                      src: "/apps/themes/bundau/img/roinuoc.png",
                      className: "img-fluid",
                      alt: "",
                    }),
                  ),
                  h(
                    "div",
                    { className: "puppet_3" },
                    " ",
                    h("img", {
                      src: "/apps/themes/bundau/img/roinuoc.png",
                      className: "img-fluid",
                      alt: "",
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
        h(
          "div",
          { className: "box_forth border_gray" },
          h("div", { className: "solid_line" }),
          h("div", { className: "title_red text-center" }, "SỰ KIỆN MỚI TỪ"),
          h(
            "div",
            { className: "title_gray text-center" },
            " ",
            h("span", null, "BÚN QUÊ CÔ NGA"),
          ),
          h(
            "div",
            { className: "list_post" },
            h(
              "div",
              { className: "row" },
              h(
                "div",
                { className: "col-md-4" },
                h(
                  "figure",
                  { className: "mark_img" },
                  " ",
                  h(
                    "a",
                    { href: `/${articles[0].slug}/` },
                    " ",
                    h("img", {
                      width: "400",
                      height: "270",
                      src: articles[0].imageUrl,
                      className: "img-fluid zoom wp-post-image",
                      alt: articles[0].title,
                      decoding: "async",
                    }),
                    " ",
                  ),
                ),
                h("div", { className: "date_info" }, homeDate(articles[0])),
                h(
                  "div",
                  { className: "title_post title_gray" },
                  " ",
                  h("a", { href: `/${articles[0].slug}/` }, articles[0].title),
                ),
                h("p", null, articles[0].excerpt),
                " ",
                h(
                  "a",
                  { href: `/${articles[0].slug}/`, className: "read_more" },
                  "ĐỌC TIẾP",
                ),
              ),
              h(
                "div",
                { className: "col-md-4" },
                h(
                  "figure",
                  { className: "mark_img" },
                  " ",
                  h(
                    "a",
                    { href: `/${articles[1].slug}/` },
                    " ",
                    h("img", {
                      width: "400",
                      height: "270",
                      src: articles[1].imageUrl,
                      className: "img-fluid zoom wp-post-image",
                      alt: articles[1].title,
                      decoding: "async",
                    }),
                    " ",
                  ),
                ),
                h("div", { className: "date_info" }, homeDate(articles[1])),
                h(
                  "div",
                  { className: "title_post title_gray" },
                  " ",
                  h("a", { href: `/${articles[1].slug}/` }, articles[1].title),
                ),
                h("p", null, articles[1].excerpt),
                " ",
                h(
                  "a",
                  { href: `/${articles[1].slug}/`, className: "read_more" },
                  "ĐỌC TIẾP",
                ),
              ),
              h(
                "div",
                { className: "col-md-4" },
                h(
                  "figure",
                  { className: "mark_img" },
                  " ",
                  h(
                    "a",
                    { href: `/${articles[2].slug}/` },
                    " ",
                    h("img", {
                      width: "400",
                      height: "270",
                      src: articles[2].imageUrl,
                      className: "img-fluid zoom wp-post-image",
                      alt: articles[2].title,
                      decoding: "async",
                    }),
                    " ",
                  ),
                ),
                h("div", { className: "date_info" }, homeDate(articles[2])),
                h(
                  "div",
                  { className: "title_post title_gray" },
                  " ",
                  h("a", { href: `/${articles[2].slug}/` }, articles[2].title),
                ),
                h("p", null, articles[2].excerpt),
                " ",
                h(
                  "a",
                  { href: `/${articles[2].slug}/`, className: "read_more" },
                  "ĐỌC TIẾP",
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
