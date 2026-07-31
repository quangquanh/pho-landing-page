// Trang chủ đã được viết lại tay theo bản thiết kế "Thời báo Bún Quê Cô Nga"
// (mẫu Design11) nên không còn khớp 1-1 với snapshot gốc; generate:tsx sẽ
// ghi đè phần này nếu chạy lại — xem README trước khi chạy lại script đó.
import Link from "next/link";
import ProductCarousel from "@/components/site/product-carousel";
import { t, type Locale } from "@/src/i18n/dictionary";
import { translateArticle, translateProduct } from "@/src/i18n/en-content";
import {
  IconBaskets,
  IconBasket,
  IconBoil,
  IconCyclo,
  IconHat,
  IconHeirloom,
  IconKnead,
  IconLeaf,
  IconMortar,
  IconPlay,
  IconRice,
  IconStar,
  IconStrand,
  IconSunrise,
  IconWheat,
} from "@/components/site/thoi-bao-icons";

type HomeProduct = {
  slug: string;
  name: string;
  imageUrl: string;
  price?: number;
  currency?: string;
  description?: string;
};

type HomeArticle = {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  publishedAt: Date | string | null;
  createdAt: Date | string;
};

const IMG_BUN_MAM = "/uploads/menu/bun-mam.jpg";
const IMG_BUN_NUOC_LEO = "/uploads/menu/bun-nuoc-leo.jpg";
const IMG_BANH_TRANG_CUON = "/uploads/menu/banh-trang-cuon-goi.jpg";

// Toàn bộ thực đơn thật (khớp prisma/seed.ts) — dùng làm dữ liệu dự phòng khi
// chưa kết nối được CSDL, để carousel "Đặc sản miền Trung" vẫn hiển thị đủ món.
const fallbackProducts: HomeProduct[] = [
  { slug: "bun-nuoc-mam-nuoc-tuong", name: "Bún nước mắm/ nước tương", imageUrl: IMG_BUN_MAM, price: 15000, description: "Bún trắng ăn kèm nước mắm hoặc nước tương pha chua ngọt." },
  { slug: "bun-mam-nem-thit-luoc", name: "Bún mắm nêm thịt luộc", imageUrl: IMG_BUN_MAM, price: 45000, description: "Bún mắm nêm đậm đà ăn kèm thịt luộc thái mỏng." },
  { slug: "bun-mam-nem-tai-chua", name: "Bún mắm nêm tai chua", imageUrl: IMG_BUN_MAM, price: 45000, description: "Bún mắm nêm ăn kèm tai heo chua giòn." },
  { slug: "bun-mam-nem-thap-cam", name: "Bún mắm nêm thập cẩm", imageUrl: IMG_BUN_MAM, price: 50000, description: "Bún mắm nêm đầy đủ topping thập cẩm." },
  { slug: "bun-gio-heo", name: "Bún giò heo", imageUrl: IMG_BUN_NUOC_LEO, price: 60000, description: "Bún nước lèo với giò heo hầm mềm, nước dùng đậm đà." },
  { slug: "bun-xuong", name: "Bún xương", imageUrl: IMG_BUN_NUOC_LEO, price: 40000, description: "Bún nước lèo nấu cùng xương heo ngọt thanh." },
  { slug: "bun-suon-heo", name: "Bún sườn heo", imageUrl: IMG_BUN_NUOC_LEO, price: 45000, description: "Bún nước lèo ăn kèm sườn heo mềm." },
  { slug: "bun-tai", name: "Bún tái", imageUrl: IMG_BUN_NUOC_LEO, price: 50000, description: "Bún nước lèo với thịt bò tái mềm." },
  { slug: "bun-tai-nam", name: "Bún tái nạm", imageUrl: IMG_BUN_NUOC_LEO, price: 60000, description: "Bún nước lèo với thịt bò tái và nạm bò." },
  { slug: "bun-bap-bo", name: "Bún bắp bò", imageUrl: IMG_BUN_NUOC_LEO, price: 60000, description: "Bún nước lèo với bắp bò thái lát." },
  { slug: "bun-dac-biet", name: "Bún đặc biệt", imageUrl: IMG_BUN_NUOC_LEO, price: 80000, description: "Bún nước lèo đầy đủ topping, phần đặc biệt của quán." },
  { slug: "bun-tai-bap-hoa", name: "Bún tái bắp hoa", imageUrl: IMG_BUN_NUOC_LEO, price: 90000, description: "Bún nước lèo với tái và bắp hoa bò cao cấp." },
  { slug: "banh-trang-cuon-thit-heo-luoc", name: "Bánh tráng cuốn thịt heo luộc", imageUrl: IMG_BANH_TRANG_CUON, price: 70000, description: "Bánh tráng cuốn rau sống và thịt heo luộc." },
  { slug: "banh-trang-cuon-thit-dam-chua", name: "Bánh tráng cuốn thịt dằm chua", imageUrl: IMG_BANH_TRANG_CUON, price: 80000, description: "Bánh tráng cuốn rau sống và thịt dằm chua." },
  { slug: "goi-tai-heo", name: "Gỏi tai heo", imageUrl: IMG_BANH_TRANG_CUON, price: 80000, description: "Gỏi tai heo giòn trộn chua ngọt." },
];

const fallbackHotProducts: HomeProduct[] = [
  fallbackProducts.find((p) => p.slug === "bun-dac-biet")!,
  fallbackProducts.find((p) => p.slug === "bun-mam-nem-thap-cam")!,
  fallbackProducts.find((p) => p.slug === "goi-tai-heo")!,
];

const fallbackArticles: HomeArticle[] = [
  {
    slug: "khai-truong-bun-que-co-nga-bau-cat-6",
    title: "KHAI TRƯƠNG BÚN QUÊ CÔ NGA TẠI BÀU CÁT 6, TÂN BÌNH",
    excerpt: "Quán chính thức mở cửa đón khách tại Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, Tân Bình.",
    imageUrl: "/apps/uploads/2026/07/IMG_9911-scaled.jpg",
    publishedAt: "2026-07-27T08:00:00+07:00",
    createdAt: "2026-07-27T08:00:00+07:00",
  },
  {
    slug: "bi-quyet-chon-gao-lam-bun-ngon",
    title: "BÍ QUYẾT CHỌN GẠO LÀM SỢI BÚN NGON",
    excerpt: "Không phải loại gạo nào cũng cho ra sợi bún trắng, dai và thơm như ý.",
    imageUrl: "/apps/uploads/2026/07/IMG_9907-scaled.jpg",
    publishedAt: "2026-07-24T08:00:00+07:00",
    createdAt: "2026-07-24T08:00:00+07:00",
  },
  {
    slug: "banh-trang-cuon-mon-an-kem-khong-the-thieu",
    title: "BÁNH TRÁNG CUỐN – MÓN ĂN KÈM KHÔNG THỂ THIẾU",
    excerpt: "Rau sống tươi, thịt luộc mềm và bánh tráng dẻo dai tạo nên món cuốn thanh mát.",
    imageUrl: "/uploads/menu/banh-trang-cuon-goi.jpg",
    publishedAt: "2026-07-20T08:00:00+07:00",
    createdAt: "2026-07-20T08:00:00+07:00",
  },
];

const processSteps = [
  { icon: IconRice, titleKey: "stepRiceTitle", descKey: "stepRiceDesc" },
  { icon: IconMortar, titleKey: "stepFermentTitle", descKey: "stepFermentDesc" },
  { icon: IconKnead, titleKey: "stepKneadTitle", descKey: "stepKneadDesc" },
  { icon: IconStrand, titleKey: "stepStrandTitle", descKey: "stepStrandDesc" },
  { icon: IconBoil, titleKey: "stepBoilTitle", descKey: "stepBoilDesc" },
  { icon: IconBasket, titleKey: "stepCoolTitle", descKey: "stepCoolDesc" },
] as const;

const trustBadges = [
  { icon: IconSunrise, labelKey: "badgeFresh" },
  { icon: IconLeaf, labelKey: "badgeNoChem" },
  { icon: IconWheat, labelKey: "badgeIngredients" },
  { icon: IconHeirloom, labelKey: "badgeHeirloom" },
  { icon: IconMortar, labelKey: "badgeSkilled" },
] as const;

const kitchenGallery = [
  "/apps/uploads/2026/07/khong-gian-quan-1.jpg",
  "/apps/uploads/2026/07/mat-tien-quan.jpg",
  "/apps/uploads/2026/07/khai-truong-quan.jpg",
  "/apps/uploads/2026/07/khong-gian-quan-2.jpg",
];

const testimonials = [
  {
    name: { vi: "Chị Phương", en: "Ms. Phuong" },
    quote: {
      vi: "Húp một ngụm nước dùng nóng hổi, thanh thanh, cả ngày mệt mỏi cũng tan biến.",
      en: "One sip of the hot, light broth and the whole day's tiredness melts away.",
    },
  },
  {
    name: { vi: "Anh Khoa", en: "Mr. Khoa" },
    quote: {
      vi: "Bún dai, rau tươi, chỗ nào cũng sạch sẽ. Tuần nào gia đình mình cũng ghé.",
      en: "Chewy noodles, fresh herbs, spotless everywhere. My family stops by every week.",
    },
  },
  {
    name: { vi: "Chị Hà", en: "Ms. Ha" },
    quote: {
      vi: "Vị Bắc chuẩn giữa Sài Gòn, y hệt như bún mẹ nấu ở quê.",
      en: "An authentic northern taste in Saigon, just like my mother's bún back home.",
    },
  },
] as const;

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
  hotProducts: hotProductsProp = fallbackHotProducts,
  latestArticles = fallbackArticles,
  locale = "vi",
}: {
  featuredProducts?: HomeProduct[];
  hotProducts?: HomeProduct[];
  latestArticles?: HomeArticle[];
  locale?: Locale;
}) {
  const products = (featuredProducts.length ? featuredProducts : fallbackProducts).map(
    (product) => translateProduct(product, locale),
  );
  const articles = (latestArticles.length ? latestArticles : fallbackArticles)
    .slice(0, 4)
    .map((article) => translateArticle(article, locale));
  const hotProducts = (hotProductsProp.length ? hotProductsProp : products.slice(0, 3)).map(
    (product) => translateProduct(product, locale),
  );

  return (
    <div className="content_site home_site">
      <div className="container">
        {/* Video giới thiệu + bản tin hôm nay */}
        <div className="row margin-5">
          <div className="col-md-7 padding-5">
            <figure className="mark_video" id="video">
              <div className="top" />
              <div className="bottom" />
              <div className="red" />
              <span className="tb-ribbon">VIDEO</span>
              <span className="tb-video-badge">
                <img
                  src="/apps/uploads/2018/09/logo.png"
                  alt=""
                  width={26}
                  height={26}
                  style={{ borderRadius: "50%", objectFit: "cover" }}
                />
              </span>
              <video muted loop autoPlay playsInline>
                <source src="/apps/uploads/2018/10/output.mp4" type="video/mp4" />
                {locale === "vi"
                  ? "Trình duyệt của bạn không hỗ trợ thẻ video."
                  : "Your browser does not support the video tag."}
              </video>
            </figure>
          </div>
          <div className="col-md-5 padding-5">
            <div className="tb-news-box">
              <div className="tb-news-head">{t(locale, "newsToday")}</div>
              <ul className="tb-news-list">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <a href={`/${article.slug}/`}>{article.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bún và cách làm bún */}
        <h2 className="tb-section-banner">{t(locale, "sectionHowMade")}</h2>
        <div className="row margin-5">
          <div className="col-md-5 padding-5">
            <div className="tb-story-figure">
              <img
                src="/apps/uploads/2026/07/bun-tuoi-cuoc-phieu-luu.jpg"
                alt={t(locale, "storyTitle")}
              />
            </div>
            <h1 className="title_red">{t(locale, "storyTitle")}</h1>
            <p>{t(locale, "storyBody")}</p>
            <Link className="tb-btn-red" href={locale === "vi" ? "/menu/" : "/en/menu"}>
              {t(locale, "viewDetail")}
            </Link>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginTop: 10,
              }}
            >
              <IconBaskets width={64} height={64} />
              <IconCyclo width={96} height={52} />
            </div>
          </div>
          <div className="col-md-7 padding-5">
            <div className="tb-process">
              <h2 className="tb-process-head">{t(locale, "processTitle")}</h2>
              <div className="tb-process-grid">
                {processSteps.map((step, index) => (
                  <div className="tb-process-step" key={step.titleKey}>
                    <span className="tb-process-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="tb-process-icon">
                      <step.icon size={30} />
                    </div>
                    <h3 className="tb-process-title">
                      B{index + 1}: {t(locale, step.titleKey)}
                    </h3>
                    <div className="tb-process-desc">{t(locale, step.descKey)}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="tb-badge-strip">
              {trustBadges.map((badge) => (
                <div className="tb-badge-item" key={badge.labelKey}>
                  <badge.icon size={24} />
                  <span>{t(locale, badge.labelKey)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bún Quê / Cô Nga + Góc bếp */}
        <div className="tb-hero-compose">
          <div className="tb-hero-stack">
            <div className="tb-hero-word is-top">{t(locale, "bunQueWord")}</div>
            <img src="/apps/uploads/2018/09/logo.png" alt="Bún Quê Cô Nga" />
            <div className="tb-hero-word is-bottom">{t(locale, "coNgaWord")}</div>
          </div>
          <div className="tb-kitchen">
            <div className="tb-kitchen-label">{t(locale, "kitchenLabel")}</div>
            <div className="tb-kitchen-grid">
              {kitchenGallery.map((src, index) => (
                <img
                  key={src}
                  className={index === 0 ? "tb-kitchen-hero" : undefined}
                  src={src}
                  alt={t(locale, "kitchenLabel")}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Đặc sản miền Trung */}
        <h2 className="tb-section-banner">{t(locale, "specialtiesBanner")}</h2>
        <ProductCarousel products={products} locale={locale} />

        {/* Món được thích nhất / khách nói gì / video phóng sự */}
        <div className="tb-trio">
          <div className="tb-panel">
            <h2 className="tb-panel-head">{t(locale, "hotDishesTitle")}</h2>
            {hotProducts.map((product) => (
              <div className="tb-hot-item" key={product.slug}>
                <img src={product.imageUrl} alt={product.name} />
                <div>
                  <h3 className="tb-hot-name">{product.name}</h3>
                  <div className="tb-hot-desc">{product.description}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="tb-panel">
            <h2 className="tb-panel-head">{t(locale, "testimonialsTitle")}</h2>
            {testimonials.map((item) => (
              <div className="tb-testimonial" key={item.name.vi}>
                <div className="tb-testimonial-head">
                  <div className="tb-testimonial-name">{item.name[locale]}</div>
                </div>
                <div className="tb-stars">
                  <IconStar />
                  <IconStar />
                  <IconStar />
                  <IconStar />
                  <IconStar />
                </div>
                <p>“{item.quote[locale]}”</p>
              </div>
            ))}
          </div>
          <div className="tb-panel">
            <h2 className="tb-panel-head">{t(locale, "videoReportTitle")}</h2>
            <a className="tb-video-report" href="#video">
              <img
                src="/apps/uploads/2026/07/IMG_9920-768x512.jpg"
                alt={t(locale, "processTitle")}
              />
              <span className="tb-video-report-play">
                <IconPlay size={20} />
              </span>
            </a>
            <div className="tb-video-report-cap">
              <div className="title_gray" style={{ fontSize: 15 }}>
                {t(locale, "processTitle")}
              </div>
              <a className="tb-btn-red" href="#video">
                {t(locale, "watchMoreVideo")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
