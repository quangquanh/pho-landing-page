// Trang chủ đã được viết lại tay theo bản thiết kế "Thời báo Bún Quê Cô Nga"
// (mẫu Design11) nên không còn khớp 1-1 với snapshot gốc; generate:tsx sẽ
// ghi đè phần này nếu chạy lại — xem README trước khi chạy lại script đó.
import Link from "next/link";
import ProductCarousel from "@/components/site/product-carousel";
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
    slug: "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon",
    title:
      "CÔ NGA 42 NGUYỄN TRƯỜNG TỘ – KHÔNG GIAN HÀ NỘI HERITAGE GIỮA LÒNG SÀI GÒN",
    excerpt: "Ngôi nhà mới của Cô Nga mang một dáng vẻ rất riêng và gần Hà Nội hơn.",
    imageUrl: "/apps/uploads/2026/07/IMG_9941-400x270.jpg",
    publishedAt: "2026-07-13T07:00:00+07:00",
    createdAt: "2026-07-13T07:00:00+07:00",
  },
  {
    slug: "nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi",
    title: "NHÀ MỚI 42 NGUYỄN TRƯỜNG TỘ MỜI CẢ NHÀ GHÉ CHƠI",
    excerpt: "Sau những ngày tất bật chuẩn bị, căn nhà mới của Cô Nga đã chính thức mở cửa.",
    imageUrl: "/apps/uploads/2026/07/DSC03158-400x270.jpg",
    publishedAt: "2026-07-11T07:10:00+07:00",
    createdAt: "2026-07-11T07:10:00+07:00",
  },
  {
    slug: "quay-nong-ha-noi-mon-ngon-moi-nha-dau",
    title: "QUẨY NÓNG HÀ NỘI – MÓN NGON MỚI NHÀ CÔ NGA",
    excerpt: "Có những món ăn không chỉ để no mà còn để nhớ.",
    imageUrl: "/apps/uploads/2026/07/Untitled-3-01-400x270.png",
    publishedAt: "2026-07-01T07:12:00+07:00",
    createdAt: "2026-07-01T07:12:00+07:00",
  },
];

const processSteps = [
  {
    icon: IconRice,
    title: "Chọn và ngâm gạo",
    desc: "Chọn loại gạo tẻ ngon, đãi kỹ và ngâm nước sạch cho hạt gạo nở đều.",
  },
  {
    icon: IconMortar,
    title: "Xay và ủ bột",
    desc: "Gạo được xay nhuyễn mịn rồi ủ đúng thời gian để bột lên men vừa đủ chua.",
  },
  {
    icon: IconKnead,
    title: "Nhào và pha bột",
    desc: "Bột được khuấy tay tỉ mỉ để có độ dẻo dai vừa phải cho sợi bún.",
  },
  {
    icon: IconStrand,
    title: "Tạo sợi bún",
    desc: "Bột được ép qua khuôn tạo sợi mảnh, đều tay theo bí quyết gia truyền.",
  },
  {
    icon: IconBoil,
    title: "Luộc bún",
    desc: "Sợi bún chín tới trong nước sôi, giữ được độ dai và mùi thơm tự nhiên.",
  },
  {
    icon: IconBasket,
    title: "Làm nguội và ráo nước",
    desc: "Bún được xả nước mát, để ráo trên mẹt tre trước khi dọn ra bàn.",
  },
];

const trustBadges = [
  { icon: IconSunrise, label: "Làm mỗi sáng" },
  { icon: IconLeaf, label: "Không hoá chất" },
  { icon: IconWheat, label: "Nguyên liệu tốt" },
  { icon: IconHeirloom, label: "Gia truyền" },
  { icon: IconMortar, label: "Có tay nghề" },
];

const kitchenGallery = [
  "/apps/uploads/2026/07/IMG_9905-300x450.jpg",
  "/apps/uploads/2026/07/IMG_9911-300x450.jpg",
  "/apps/uploads/2026/07/IMG_9917-300x450.jpg",
  "/apps/uploads/2026/07/IMG_9935-300x450.jpg",
];

const testimonials = [
  {
    name: "Chị Phương",
    quote:
      "Húp một ngụm nước dùng nóng hổi, thanh thanh, cả ngày mệt mỏi cũng tan biến.",
  },
  {
    name: "Anh Khoa",
    quote: "Bún dai, rau tươi, chỗ nào cũng sạch sẽ. Tuần nào gia đình mình cũng ghé.",
  },
  {
    name: "Chị Hà",
    quote: "Vị Bắc chuẩn giữa Sài Gòn, y hệt như bún mẹ nấu ở quê.",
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
  hotProducts: hotProductsProp = fallbackHotProducts,
  latestArticles = fallbackArticles,
}: {
  featuredProducts?: HomeProduct[];
  hotProducts?: HomeProduct[];
  latestArticles?: HomeArticle[];
}) {
  const products = featuredProducts.length ? featuredProducts : fallbackProducts;
  const articles = (latestArticles.length ? latestArticles : fallbackArticles).slice(0, 4);
  const hotProducts = hotProductsProp.length ? hotProductsProp : products.slice(0, 3);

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
                Trình duyệt của bạn không hỗ trợ thẻ video.
              </video>
            </figure>
          </div>
          <div className="col-md-5 padding-5">
            <div className="tb-news-box">
              <div className="tb-news-head">BẢN TIN HÔM NAY</div>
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
        <div className="tb-section-banner">BÚN VÀ CÁCH LÀM BÚN</div>
        <div className="row margin-5">
          <div className="col-md-5 padding-5">
            <div className="tb-story-figure">
              <img
                src="/apps/uploads/2026/07/DSC03089-768x512.jpg"
                alt="Cuộc phiêu lưu của bún"
              />
            </div>
            <div className="title_red">CUỘC PHIÊU LƯU CỦA BÚN</div>
            <p>
              Là một loại thực phẩm chế biến từ gạo, bún đã trở thành món ăn quen
              thuộc với đời sống người Việt. Qua bàn tay nghệ nhân ở mỗi vùng
              miền, bún kết hợp cùng các đặc sản từng địa phương để tạo nên
              những món ăn đặc sắc.
            </p>
            <Link className="tb-btn-red" href="/menu/">
              Xem chi tiết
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
              <div className="tb-process-head">QUY TRÌNH LÀM BÚN TƯƠI</div>
              <div className="tb-process-grid">
                {processSteps.map((step, index) => (
                  <div className="tb-process-step" key={step.title}>
                    <span className="tb-process-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="tb-process-icon">
                      <step.icon size={30} />
                    </div>
                    <div className="tb-process-title">
                      B{index + 1}: {step.title}
                    </div>
                    <div className="tb-process-desc">{step.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="tb-badge-strip">
              {trustBadges.map((badge) => (
                <div className="tb-badge-item" key={badge.label}>
                  <badge.icon size={24} />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bún Quê / Cô Nga + Góc bếp */}
        <div className="tb-hero-compose">
          <div className="tb-hero-stack">
            <div className="tb-hero-word is-top">BÚN QUÊ</div>
            <img src="/apps/uploads/2018/09/logo.png" alt="Bún Quê Cô Nga" />
            <div className="tb-hero-word is-bottom">CÔ NGA</div>
          </div>
          <div className="tb-kitchen">
            <div className="tb-kitchen-label">Góc bếp Cô Nga</div>
            <div className="tb-kitchen-grid">
              {kitchenGallery.map((src) => (
                <img key={src} src={src} alt="Góc bếp Cô Nga" />
              ))}
            </div>
          </div>
        </div>

        {/* Đặc sản miền Trung */}
        <div className="tb-section-banner">ĐẶC SẢN MIỀN TRUNG</div>
        <ProductCarousel products={products} />

        {/* Món được thích nhất / khách nói gì / video phóng sự */}
        <div className="tb-trio">
          <div className="tb-panel">
            <div className="tb-panel-head">MÓN ĐƯỢC THÍCH NHẤT</div>
            {hotProducts.map((product) => (
              <div className="tb-hot-item" key={product.slug}>
                <img src={product.imageUrl} alt={product.name} />
                <div>
                  <div className="tb-hot-name">{product.name}</div>
                  <div className="tb-hot-desc">{product.description}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="tb-panel">
            <div className="tb-panel-head">KHÁCH NÓI GÌ</div>
            {testimonials.map((item) => (
              <div className="tb-testimonial" key={item.name}>
                <div className="tb-testimonial-head">
                  <div className="tb-testimonial-name">{item.name}</div>
                </div>
                <div className="tb-stars">
                  <IconStar />
                  <IconStar />
                  <IconStar />
                  <IconStar />
                  <IconStar />
                </div>
                <p>“{item.quote}”</p>
              </div>
            ))}
          </div>
          <div className="tb-panel">
            <div className="tb-panel-head">VIDEO PHÓNG SỰ</div>
            <a className="tb-video-report" href="#video">
              <img
                src="/apps/uploads/2026/07/DSC03132-768x512.jpg"
                alt="Quy trình làm bún tươi"
              />
              <span className="tb-video-report-play">
                <IconPlay size={20} />
              </span>
            </a>
            <div className="tb-video-report-cap">
              <div className="title_gray" style={{ fontSize: 15 }}>
                QUY TRÌNH LÀM BÚN TƯƠI
              </div>
              <a className="tb-btn-red" href="#video">
                Xem thêm video
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
