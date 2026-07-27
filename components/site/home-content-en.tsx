import { Fragment } from "react";
import Link from "next/link";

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
      "/apps/uploads/2021/10/dặc-biệt-1-scaled-e1672555436164-400x400.jpg",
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

function HanoiHistoryCopy() {
  return (
    <div className="content_editor">
      <p>
        Hanoi is the capital of the Socialist Republic of Vietnam and was also
        the imperial capital of most of Vietnam&apos;s feudal dynasties. As a
        result, the history of Hanoi is closely intertwined with the ups and
        downs of Vietnamese history through the ages.
      </p>
      <p>
        Hanoi is the largest centrally-governed city in the country by area
        since Ha Tay province was merged into it, and it is also the second most
        populous locality with nearly 8 million people (as of 2018), after Ho
        Chi Minh City. However, if unregistered residents are counted, the
        actual population of the city in 2017 was over 9 million people.
      </p>
      <p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          decoding="async"
          className="alignnone wp-image-607 size-medium"
          src="/apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2-300x201.jpg"
          alt=""
          width="300"
          height="201"
          srcSet="/apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2-300x201.jpg 300w, /apps/uploads/2018/11/den-ngoc-son-tuyet-tac-kien-truc-giua-long-ha-noi-2.jpg 700w"
          sizes="(max-width: 300px) 100vw, 300px"
        />
      </p>
    </div>
  );
}

export default function HomeContentEn({
  featuredProducts = fallbackProducts,
  latestArticles = fallbackArticles,
}: {
  featuredProducts?: HomeProduct[];
  latestArticles?: HomeArticle[];
}) {
  const products = [...featuredProducts, ...fallbackProducts].slice(0, 3);
  const articles = [...latestArticles, ...fallbackArticles].slice(0, 3);

  return (
    <Fragment>
      <div className="content_site home_site">
        <div className="container">
          <div className="box_first">
            <div className="row">
              <div className="col-md-9">
                <div className="box_content_left">
                  <div className="row margin-5">
                    <div className="col-md-7 order-sm-last padding-5">
                      <figure className="mark_video">
                        <div className="top" />
                        <div className="bottom" />
                        <div className="red" />
                        <video muted loop autoPlay>
                          {" "}
                          <source
                            src="/apps/uploads/2018/10/output.mp4"
                            type="video/mp4"
                          />
                          Your browser does not support the video tag.
                        </video>
                      </figure>
                    </div>
                    <div className="col-md-5 order-sm-first padding-5 d-none d-md-block">
                      <div className="note">
                        {" "}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/apps/uploads/2018/10/note.png"
                          className="img-fluid"
                          alt=""
                        />
                      </div>
                    </div>
                    <div className="col-12 d-block d-md-none">
                      <div className="box_content_right">
                        <div className="title_red"> A TOUR OF HANOI</div>
                        <HanoiHistoryCopy />
                      </div>
                    </div>
                  </div>
                  <div className="special_food border_gray">
                    <div className="dash_line" />
                    <div className="title_gray"> SPECIALTIES OF HANOI</div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="content_editor">
                          <p>
                            Hanoi is the cradle of a simple, humble cuisine that
                            carries in every dish the care, subtlety, and
                            meticulousness of the cook. Even the slightest
                            change in preparation is enough for a native of
                            Hanoi to notice that a dish has been altered. Even
                            the tofu for bún đậu must be fried over just the
                            right heat, so the outside stays crisp while the
                            inside remains soft, rich, and fragrant when cut
                            open; even the rươi (sandworm) cake must be made
                            with great care so it doesn&apos;t dry out and the
                            rươi inside keeps its flavor. Even the dipping sauce
                            must be prepared meticulously with every ingredient
                            added, because missing just one component takes away
                            more than half the soul of the dish.
                          </p>
                          <p>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              fetchPriority="high"
                              decoding="async"
                              className="alignnone wp-image-609 size-medium"
                              src="/apps/uploads/2018/11/IMG_3740-300x200.jpg"
                              alt=""
                              width="300"
                              height="200"
                            />
                          </p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div
                          className="bg_absolute"
                          style={{
                            background:
                              "url('/apps/uploads/2018/10/bundau-e1542700354476.png') no-repeat center center / cover",
                          }}
                        >
                          <div className="top" />
                          <div className="bottom" />
                          <div className="red" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3 d-none d-md-block">
                <div className="box_content_right">
                  <div className="title_red"> A TOUR OF HANOI</div>
                  <HanoiHistoryCopy />
                </div>
              </div>
            </div>
          </div>
          <div className="box_second">
            <div className="row">
              <div className="col-md-4">
                <div className="left_content">
                  <div className="content_top">
                    <div className="title_gray"> THE JOURNEY OF</div>
                    <div className="title_red"> BÚN ĐẬU</div>
                    <div>
                      <p>
                        Bún đậu mắm tôm is a rustic dish that is hugely popular
                        in Northern Vietnam.
                        <br /> A tray of bún đậu mắm tôm is always packed with
                        nutrition: tightly pressed rice noodle sheets made from
                        rice flour, fried tofu that is crispy outside yet still
                        soft and fragrant inside, a few slices of steamed pork
                        leg and drained fried cốm cake, served with Vietnamese
                        balm, perilla leaves, and cucumber. Together they create
                        a symphony of flavor that captivates every diner,
                        regardless of age or status.
                      </p>
                    </div>
                  </div>
                  <div className="content_mid">
                    <div className="border_gray">
                      <div className="title_gray">
                        {" "}
                        THE SECRET TO MẮM TÔM SAUCE
                      </div>
                      <div className="content_editor">
                        <p>
                          <span style={{ fontWeight: "400" }}>
                            To make a truly delicious bowl of mắm tôm (fermented
                            shrimp paste), authentic Hanoi style, you need to
                            mix it the right way:
                          </span>
                        </p>
                        <ul>
                          <li>
                            <span style={{ fontWeight: "400" }}>
                              <strong>Step 1:</strong> Put grade-I mắm tôm into
                              a small bowl and squeeze in 1–2 kumquats.
                            </span>
                          </li>
                          <li>
                            <span style={{ fontWeight: "400" }}>
                              <strong>Step 2:</strong> Add a little brown sugar
                              so the sauce has a mild sweetness, without being
                              pungent or harsh. Pour in a bit of still-sizzling
                              hot cooking oil, which makes it easy to whip the
                              sauce into a foam while also making it fragrant
                              and fully &quot;cooked&quot;.{" "}
                            </span>
                          </li>
                          <li>
                            <span style={{ fontWeight: "400" }}>
                              <strong>Step 3:</strong> Use chopsticks to briskly
                              beat the mixture until the mắm tôm turns foamy.
                            </span>
                          </li>
                          <li>
                            <span style={{ fontWeight: "400" }}>
                              <strong>Step 4:</strong> Slice fresh chili and add
                              it to the bowl of mắm tôm for a light, pleasantly
                              sharp spiciness.
                            </span>
                          </li>
                        </ul>
                        <p>
                          <span style={{ fontWeight: "400" }}>
                            Mix a bowl of mắm tôm following Đậu&apos;s
                            step-by-step guide — but don&apos;t blame us if you
                            end up &quot;addicted&quot; to this dish!
                          </span>
                        </p>
                        <p>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            decoding="async"
                            className="aligncenter wp-image-399 size-full"
                            src="/apps/uploads/2018/10/mamtom.png"
                            alt=""
                            width="360"
                            height="301"
                            srcSet="/apps/uploads/2018/10/mamtom.png 360w, /apps/uploads/2018/10/mamtom-300x251.png 300w"
                            sizes="(max-width: 360px) 100vw, 360px"
                          />
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content_bottom d-none d-md-block">
                    {" "}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/apps/uploads/2018/10/intro.png"
                      className="img-fluid"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-8">
                <div className="right_content" id="trigger">
                  <div className="text-center product_detail" id="scroll_show">
                    <div className="left-top text-right">
                      <div className="text_animate">
                        <p>Beef noodle soup</p>
                      </div>
                    </div>
                    <div className="right-top">
                      <div className="d-inline text_animate">
                        <p>Kumquat</p>
                      </div>{" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/apps/themes/bundau/img/tac.png" alt="" />
                    </div>
                    <div className="left-bottom">
                      <div className="text_animate">
                        <p>Bean sprouts</p>
                      </div>{" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/apps/themes/bundau/img/chanhot.png" alt="" />
                      <div className="text_animate">
                        <p>Lime and chili</p>
                      </div>
                    </div>
                    <div className="right-bottom">
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/apps/themes/bundau/img/chenmamtom.png"
                        alt=""
                        className="clone-chili-bowl"
                      />
                      <div className="text_animate">
                        <p>Chili sauce</p>
                      </div>
                    </div>
                    <div className="right-mid">
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/apps/themes/bundau/img/la.png" alt="" />
                      <div className="text_animate">
                        <p>Beef</p>
                      </div>
                    </div>
                    <div className="top_arrow">
                      {" "}
                      <svg
                        version="1.0"
                        xmlns="http://www.w3.org/2000/svg"
                        width="146.000000pt"
                        height="161.000000pt"
                        viewBox="0 0 146.000000 161.000000"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        {" "}
                        <metadata>
                          Created by potrace 1.15, written by Peter Selinger
                          2001-2017
                        </metadata>{" "}
                        <g
                          transform="translate(0.000000,161.000000) scale(0.100000,-0.100000)"
                          stroke="#38260E"
                          fill="none"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeMiterlimit="0"
                        >
                          {" "}
                          <path
                            id="top1"
                            d="M135 1579 c-22 -17 -61 -42 -87 -55 -57 -29 -59 -43 -19 -105 47 -74
98 -109 157 -109 19 0 24 5 24 25 0 17 -18 43 -60 84 -33 33 -60 61 -60 63 0
2 24 22 53 43 63 48 69 56 55 72 -14 18 -17 17 -63 -18z"
                          />{" "}
                          <path
                            id="top2"
                            d="M177 1503 c-4 -3 -7 -14 -7 -23 0 -15 15 -18 108 -23 137 -7 234 -33
378 -102 149 -70 293 -173 419 -300 152 -151 237 -290 271 -443 49 -221 -58
-470 -237 -549 -30 -13 -39 -22 -37 -38 7 -48 152 7 233 90 164 167 195 437
77 670 -134 267 -484 546 -829 664 -127 43 -355 76 -376 54z"
                          />{" "}
                        </g>{" "}
                      </svg>
                    </div>
                    <div className="right1_arrow">
                      {" "}
                      <svg
                        version="1.0"
                        xmlns="http://www.w3.org/2000/svg"
                        width="131.000000pt"
                        height="77.000000pt"
                        viewBox="0 0 131.000000 77.000000"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        {" "}
                        <metadata>
                          Created by potrace 1.15, written by Peter Selinger
                          2001-2017
                        </metadata>{" "}
                        <g
                          transform="translate(0.000000,77.000000) scale(0.100000,-0.100000)"
                          stroke="#38260E"
                          fill="none"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeMiterlimit="0"
                        >
                          {" "}
                          <path
                            id="right1"
                            d="M41 762 c-19 -4 -36 -13 -39 -20 -3 -9 21 -11 110 -6 193 11 340 -18
513 -101 184 -89 364 -236 491 -405 63 -83 94 -108 94 -78 0 6 -14 36 -31 67
-146 259 -429 453 -770 527 -79 17 -312 27 -368 16z"
                          />{" "}
                          <path
                            id="right2"
                            d="M1260 170 c0 -93 -2 -102 -17 -95 -54 20 -134 37 -149 31 -17 -6 -17
-8 2 -25 20 -20 133 -67 184 -77 36 -8 37 -2 14 106 -8 41 -14 92 -12 114 2
25 -2 41 -9 43 -10 4 -13 -20 -13 -97z"
                          />{" "}
                        </g>{" "}
                      </svg>
                    </div>
                    <div className="right2_arrow">
                      {" "}
                      {/* <svg version="1.0" xmlns="http://www.w3.org/2000/svg" width="203.000000pt" height="104.000000pt" viewBox="0 0 203.000000 104.000000" preserveAspectRatio="xMidYMid meet">
                        {" "}
                        <metadata>Created by potrace 1.15, written by Peter Selinger 2001-2017</metadata>
                        {" "}
                        <g transform="translate(0.000000,104.000000) scale(0.100000,-0.100000)" stroke="#38260E" fill="none" strokeWidth="10" strokeLinecap="round" strokeMiterlimit="0">
                          {" "}
                          <path id="right3" d="M965 1016 c-161 -75 -229 -298 -144 -473 31 -64 127 -163 198 -203
33 -19 61 -38 61 -42 0 -11 -96 -87 -164 -128 -148 -90 -340 -125 -530 -97
-182 28 -288 91 -336 200 -25 56 -56 66 -45 14 38 -186 261 -297 575 -285 202
8 369 80 521 226 l46 44 64 -20 c208 -64 474 -54 660 26 l46 20 -5 -24 c-6
-31 22 -42 48 -19 24 22 70 112 70 137 0 16 -9 18 -75 18 -60 0 -75 -3 -75
-15 0 -10 10 -15 28 -15 41 0 57 -13 36 -31 -31 -25 -207 -84 -296 -99 -126
-20 -288 -8 -405 31 l-62 20 64 85 c146 191 186 351 123 496 -25 59 -93 121
-155 142 -72 25 -187 21 -248 -8z m242 -48 c131 -61 167 -214 90 -381 -26 -57
-117 -184 -177 -251 -12 -12 -111 48 -175 106 -36 32 -66 73 -87 116 -28 57
-33 76 -33 142 1 219 195 355 382 268z" />
                          {" "}
                        </g>
                        {" "}
                      </svg> */}
                    </div>
                    <div className="left_arrow">
                      {" "}
                      <svg
                        version="1.0"
                        xmlns="http://www.w3.org/2000/svg"
                        width="131.000000pt"
                        height="77.000000pt"
                        viewBox="0 0 131.000000 77.000000"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        {" "}
                        <metadata>
                          Created by potrace 1.15, written by Peter Selinger
                          2001-2017
                        </metadata>{" "}
                        <g
                          transform="translate(0.000000,77.000000) scale(0.100000,-0.100000)"
                          stroke="#38260E"
                          fill="none"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeMiterlimit="0"
                        >
                          {" "}
                          <path
                            id="left1"
                            d="M1020 765 c-8 -2 -49 -9 -90 -15 -332 -54 -648 -264 -799 -531 -17
-31 -31 -61 -31 -67 0 -28 30 -8 66 46 60 89 258 280 354 344 229 150 431 208
678 194 89 -5 113 -3 110 6 -3 7 -22 16 -44 20 -38 7 -214 9 -244 3z"
                          />{" "}
                          <path
                            id="left2"
                            d="M28 264 c-3 -3 -4 -22 -1 -42 2 -20 -2 -71 -11 -112 -23 -108 -22
-114 14 -106 51 10 164 57 184 77 19 17 19 19 2 25 -15 6 -95 -11 -148 -31
-16 -7 -18 2 -18 94 0 91 -5 113 -22 95z"
                          />{" "}
                        </g>{" "}
                      </svg>
                    </div>{" "}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/apps/themes/bundau/img/bundaufull.png"
                      className="img-fluid margin-auto img_primary scroll"
                      alt=""
                    />
                  </div>
                  <div className="content-bottom">
                    <div className="title_light"> SPECIALTIES OF HANOI</div>
                    <div className="list_product">
                      <div className="row margin-5">
                        <div className="col-md-4 padding-5">
                          <div className="item_product">
                            <figure className="mark_img">
                              {" "}
                              <a href={`/san-pham/${products[0].slug}/`}>
                                {" "}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  width="400"
                                  height="400"
                                  src={products[0].imageUrl}
                                  className="img-fluid zoom wp-post-image"
                                  alt={products[0].name}
                                  decoding="async"
                                  sizes="(max-width: 400px) 100vw, 400px"
                                />{" "}
                              </a>
                            </figure>
                            <div className="title_product text-center">
                              {" "}
                              <a href={`/san-pham/${products[0].slug}/`}>
                                {products[0].name}
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4 padding-5">
                          <div className="item_product">
                            <figure className="mark_img">
                              {" "}
                              <a href={`/san-pham/${products[1].slug}/`}>
                                {" "}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  width="400"
                                  height="400"
                                  src={products[1].imageUrl}
                                  className="img-fluid zoom wp-post-image"
                                  alt={products[1].name}
                                  decoding="async"
                                  sizes="(max-width: 400px) 100vw, 400px"
                                />{" "}
                              </a>
                            </figure>
                            <div className="title_product text-center">
                              {" "}
                              <a href={`/san-pham/${products[1].slug}/`}>
                                {products[1].name}
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4 padding-5">
                          <div className="item_product">
                            <figure className="mark_img">
                              {" "}
                              <a href={`/san-pham/${products[2].slug}/`}>
                                {" "}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  width="400"
                                  height="400"
                                  src={products[2].imageUrl}
                                  className="img-fluid zoom wp-post-image"
                                  alt={products[2].name}
                                  decoding="async"
                                  sizes="(max-width: 400px) 100vw, 400px"
                                />{" "}
                              </a>
                            </figure>
                            <div className="title_product text-center">
                              {" "}
                              <a href={`/san-pham/${products[2].slug}/`}>
                                {products[2].name}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      {" "}
                      <Link href="/en/menu" className="btn btn-style-site">
                        DISCOVER NOW
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="box_third">
            <div className="box_inner">
              <div className="wave_1">
                {" "}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/apps/themes/bundau/img/song1.png"
                  className="img-fluid"
                  alt=""
                />
              </div>
              <div className="wave_2">
                {" "}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/apps/themes/bundau/img/song2.png"
                  className="img-fluid"
                  alt=""
                />
              </div>
              <div className="wave_3">
                {" "}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/apps/themes/bundau/img/song3.png"
                  className="img-fluid"
                  alt=""
                />
              </div>
              <div className="row">
                <div className="col-md-6 order-md-2">
                  <div className="title_light text-center">
                    {" "}
                    WATER PUPPET
                    <br /> SHOW PROGRAM
                  </div>
                  <div className="content_padding">
                    <div className="row">
                      <div className="col-md-6">
                        <div>
                          <p>
                            Water Puppetry is a distinctive folk performing art
                            of Northern Vietnam, featuring Uncle Teu clowning
                            around, young herders tending buffalo, and farmers
                            plowing their fields...
                          </p>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div>
                          <p>
                            Water Puppetry at Bún Quê Cô Nga doesn&apos;t just
                            bring laughter to children and families — it also
                            offers lessons worth reflecting on.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    {" "}
                    <Link
                      className="btn btn-style-site"
                      href="/en/mua-roi-nuoc"
                    >
                      DISCOVER NOW
                    </Link>
                  </div>
                </div>
                <div className="col-md-6 order-md-1">
                  <div className="puppet_box">
                    <div className="puppet_1">
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/apps/themes/bundau/img/roinuoc.png"
                        className="img-fluid"
                        alt=""
                      />
                    </div>
                    <div className="puppet_2">
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/apps/themes/bundau/img/roinuoc.png"
                        className="img-fluid"
                        alt=""
                      />
                    </div>
                    <div className="puppet_3">
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/apps/themes/bundau/img/roinuoc.png"
                        className="img-fluid"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="box_forth border_gray">
            <div className="solid_line" />
            <div className="title_red text-center">LATEST NEWS FROM</div>
            <div className="title_gray text-center">
              {" "}
              <span>BÚN QUÊ CÔ NGA</span>
            </div>
            <div className="list_post">
              <div className="row">
                <div className="col-md-4">
                  <figure className="mark_img">
                    {" "}
                    <a href={`/${articles[0].slug}/`}>
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        width="400"
                        height="270"
                        src={articles[0].imageUrl}
                        className="img-fluid zoom wp-post-image"
                        alt={articles[0].title}
                        decoding="async"
                      />{" "}
                    </a>
                  </figure>
                  <div className="date_info">{homeDate(articles[0])}</div>
                  <div className="title_post title_gray">
                    {" "}
                    <a href={`/${articles[0].slug}/`}>{articles[0].title}</a>
                  </div>
                  <p>{articles[0].excerpt}</p>{" "}
                  <a href={`/${articles[0].slug}/`} className="read_more">
                    READ MORE
                  </a>
                </div>
                <div className="col-md-4">
                  <figure className="mark_img">
                    {" "}
                    <a href={`/${articles[1].slug}/`}>
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        width="400"
                        height="270"
                        src={articles[1].imageUrl}
                        className="img-fluid zoom wp-post-image"
                        alt={articles[1].title}
                        decoding="async"
                      />{" "}
                    </a>
                  </figure>
                  <div className="date_info">{homeDate(articles[1])}</div>
                  <div className="title_post title_gray">
                    {" "}
                    <a href={`/${articles[1].slug}/`}>{articles[1].title}</a>
                  </div>
                  <p>{articles[1].excerpt}</p>{" "}
                  <a href={`/${articles[1].slug}/`} className="read_more">
                    READ MORE
                  </a>
                </div>
                <div className="col-md-4">
                  <figure className="mark_img">
                    {" "}
                    <a href={`/${articles[2].slug}/`}>
                      {" "}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        width="400"
                        height="270"
                        src={articles[2].imageUrl}
                        className="img-fluid zoom wp-post-image"
                        alt={articles[2].title}
                        decoding="async"
                      />{" "}
                    </a>
                  </figure>
                  <div className="date_info">{homeDate(articles[2])}</div>
                  <div className="title_post title_gray">
                    {" "}
                    <a href={`/${articles[2].slug}/`}>{articles[2].title}</a>
                  </div>
                  <p>{articles[2].excerpt}</p>{" "}
                  <a href={`/${articles[2].slug}/`} className="read_more">
                    READ MORE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
