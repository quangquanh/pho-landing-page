import "dotenv/config";
import { prisma } from "../src/server/db/prisma";
import { hashPassword } from "../src/server/security/password";

// Thực đơn thật lấy từ bảng menu in tại quán (chụp ngày 2026-07-28).
// Ảnh món ăn dùng ảnh chụp thật trên menu (cắt theo từng nhóm món), lưu tại
// public/uploads/menu — mỗi nhóm chỉ có một ảnh đại diện vì menu gốc không
// có ảnh riêng cho từng món.
const IMG_BUN_MAM = "/uploads/menu/bun-mam.jpg";
const IMG_BUN_NUOC_LEO = "/uploads/menu/bun-nuoc-leo.jpg";
const IMG_BANH_TRANG_CUON = "/uploads/menu/banh-trang-cuon-goi.jpg";

const products = [
  // Bún mắm (tô)
  ["bun-nuoc-mam-nuoc-tuong", "Bún nước mắm/ nước tương", 15000, IMG_BUN_MAM, "Bún trắng ăn kèm nước mắm hoặc nước tương pha chua ngọt."],
  ["bun-mam-nem-thit-luoc", "Bún mắm nêm thịt luộc", 45000, IMG_BUN_MAM, "Bún mắm nêm đậm đà ăn kèm thịt luộc thái mỏng."],
  ["bun-mam-nem-tai-chua", "Bún mắm nêm tai chua", 45000, IMG_BUN_MAM, "Bún mắm nêm ăn kèm tai heo chua giòn."],
  ["bun-mam-nem-thap-cam", "Bún mắm nêm thập cẩm", 50000, IMG_BUN_MAM, "Bún mắm nêm đầy đủ topping thập cẩm."],
  // Bún nước lèo (tô)
  ["bun-gio-heo", "Bún giò heo", 60000, IMG_BUN_NUOC_LEO, "Bún nước lèo với giò heo hầm mềm, nước dùng đậm đà."],
  ["bun-xuong", "Bún xương", 40000, IMG_BUN_NUOC_LEO, "Bún nước lèo nấu cùng xương heo ngọt thanh."],
  ["bun-suon-heo", "Bún sườn heo", 45000, IMG_BUN_NUOC_LEO, "Bún nước lèo ăn kèm sườn heo mềm."],
  ["bun-tai", "Bún tái", 50000, IMG_BUN_NUOC_LEO, "Bún nước lèo với thịt bò tái mềm."],
  ["bun-tai-nam", "Bún tái nạm", 60000, IMG_BUN_NUOC_LEO, "Bún nước lèo với thịt bò tái và nạm bò."],
  ["bun-bap-bo", "Bún bắp bò", 60000, IMG_BUN_NUOC_LEO, "Bún nước lèo với bắp bò thái lát."],
  ["bun-dac-biet", "Bún đặc biệt", 80000, IMG_BUN_NUOC_LEO, "Bún nước lèo đầy đủ topping, phần đặc biệt của quán."],
  ["bun-tai-bap-hoa", "Bún tái bắp hoa", 90000, IMG_BUN_NUOC_LEO, "Bún nước lèo với tái và bắp hoa bò cao cấp."],
  // Bánh tráng cuốn - Gỏi (phần)
  ["banh-trang-cuon-thit-heo-luoc", "Bánh tráng cuốn thịt heo luộc", 70000, IMG_BANH_TRANG_CUON, "Bánh tráng cuốn rau sống và thịt heo luộc."],
  ["banh-trang-cuon-thit-dam-chua", "Bánh tráng cuốn thịt dằm chua", 80000, IMG_BANH_TRANG_CUON, "Bánh tráng cuốn rau sống và thịt dằm chua."],
  ["goi-tai-heo", "Gỏi tai heo", 80000, IMG_BANH_TRANG_CUON, "Gỏi tai heo giòn trộn chua ngọt."],
] as const;

const productCategories = [
  ["bun-mam", "Bún mắm"],
  ["bun-nuoc-leo", "Bún nước lèo"],
  ["banh-trang-cuon-goi", "Bánh tráng cuốn - Gỏi"],
] as const;

// Danh mục/món của thực đơn "bún đậu" cũ — xoá khỏi CSDL khi seed lại vì đã
// được thay hoàn toàn bằng thực đơn thật ở trên.
const legacyProductSlugs = [
  "bao-tu-om-sau",
  "cha-muc",
  "bun-dau-homemade-1",
  "bun-dau-homemade-2",
  "ca-chep-gion-them",
  "cha-ca-thac-lac-them",
  "cha-muc-dai-duong",
  "cha-muc-hut-chan-khong",
  "chan-ga-sa-tac",
  "che-com",
  "che-khoai-deo",
  "combo-gap-go",
  "combo-lien-hoan",
  "dau-hu-hap-muoi-tieu-rau-ram",
] as const;

const legacyCategorySlugs = [
  "combo-nha-dau",
  "ngoi-sao-nha-dau",
  "mon-ngon-ha-noi",
  "bun-dau-mam-tom",
  "mon-chinh-nha-dau",
  "la-set-trang-mieng",
  "ai-roi-cung-khat",
  "luong-thuc-nha-dau",
] as const;

const branches = [
  ["nguyen-gia-tri", "CHI NHÁNH NGUYỄN GIA TRÍ", "213 Nguyễn Gia Trí, phường Thạnh Mỹ Tây, TP.HCM", "0901.088.284", 10.80161, 106.71479],
  ["phu-my-hung", "CHI NHÁNH PHÚ MỸ HƯNG", "Shop S75-1 Sky Garden 3 - R1-3, 24 Phạm Văn Nghị, phường Tân Hưng, TP.HCM", "0939.708.486", 10.72974, 106.70429],
  ["quoc-huong", "CHI NHÁNH QUỐC HƯƠNG", "14R Quốc Hương, phường An Khánh, TP.HCM", "0937.888.284", 10.80388, 106.73527],
  ["dong-den", "CHI NHÁNH ĐỒNG ĐEN", "241 Đồng Đen, phường Bảy Hiền, TP.HCM", "0932.488.284", 10.786847, 106.643531],
  ["nguyen-truong-to", "CHI NHÁNH NGUYỄN TRƯỜNG TỘ", "42 Nguyễn Trường Tộ, phường Xóm Chiếu, TP.HCM", "0931.088.284", 10.7640249, 106.7043575],
  ["nguyen-van-trang", "CHI NHÁNH NGUYỄN VĂN TRÁNG", "01 Nguyễn Văn Tráng, phường Bến Thành, TP.HCM", "0939.888.284", 10.76973, 106.69265],
  ["phan-xich-long", "CHI NHÁNH PHAN XÍCH LONG", "25 Phan Xích Long, phường Gia Định, TP.HCM", "0938.888.284", 10.7967425, 106.6908972],
  ["hong-ha", "CHI NHÁNH HỒNG HÀ", "06 Hồng Hà, phường Tân Sơn Hòa, TP.HCM", "0938.088.284", 10.8132619, 106.6665338],
] as const;

const primaryNavigation = [
  ["Trang chủ", "/"],
  ["Menu", "/menu/"],
  ["Múa rối nước", "/mua-roi-nuoc/"],
  ["Tin tức – sự kiện", "/tin-tuc/"],
  ["Tuyển dụng", "/tuyen-dung/"],
  ["Hệ thống cửa hàng", "/cua-hang/"],
  ["NHƯỢNG QUYỀN BÚN QUÊ CÔ NGA", "/nhuong-quyen-dau-homemade/"],
] as const;

const footerNavigation = [
  ["Trang chủ", "/"],
  ["Cửa hàng", "/cua-hang/"],
  ["Múa rối nước", "/mua-roi-nuoc/"],
  ["Menu", "/menu/"],
  ["Tuyển dụng", "/tuyen-dung/"],
  ["Tin tức – sự kiện", "/tin-tuc/"],
  ["Chính sách bảo vệ khách hàng", "/chinh-sach-bao-ve-khach-hang/"],
  ["Chính sách đổi trả", "/chinh-sach-doi-tra/"],
] as const;

const siteSettings = {
  company_name: "CÔNG TY TRÁCH NHIỆM HỮU HẠN BÚN QUÊ CÔ NGA",
  company_address: "91 Xuân Thuỷ, phường Thảo Điền, TP. Hồ Chí Minh",
  company_phone: "0938088284",
  company_email: "info@dauhomemade.com",
  company_tax_code: "0314520024",
  facebook_url: "https://www.facebook.com/BunDauMamTomDauHomemade",
  youtube_url: "https://www.youtube.com/channel/UCkWJsDes9HksyaD65sKZbOw/featured",
  shipping_fee: "30000",
  free_shipping_threshold: "500000",
} as const;

const productCategoryBySlug: Record<string, string> = {
  "bun-nuoc-mam-nuoc-tuong": "bun-mam",
  "bun-mam-nem-thit-luoc": "bun-mam",
  "bun-mam-nem-tai-chua": "bun-mam",
  "bun-mam-nem-thap-cam": "bun-mam",
  "bun-gio-heo": "bun-nuoc-leo",
  "bun-xuong": "bun-nuoc-leo",
  "bun-suon-heo": "bun-nuoc-leo",
  "bun-tai": "bun-nuoc-leo",
  "bun-tai-nam": "bun-nuoc-leo",
  "bun-bap-bo": "bun-nuoc-leo",
  "bun-dac-biet": "bun-nuoc-leo",
  "bun-tai-bap-hoa": "bun-nuoc-leo",
  "banh-trang-cuon-thit-heo-luoc": "banh-trang-cuon-goi",
  "banh-trang-cuon-thit-dam-chua": "banh-trang-cuon-goi",
  "goi-tai-heo": "banh-trang-cuon-goi",
};

const articles = [
  {
    slug: "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon",
    title: "CÔ NGA 42 NGUYỄN TRƯỜNG TỘ – KHÔNG GIAN HÀ NỘI HERITAGE GIỮA LÒNG SÀI GÒN",
    excerpt: "Ngôi nhà mới của Cô Nga mang một dáng vẻ rất riêng và gần Hà Nội hơn.",
    content: "Bún Quê Cô Nga 42 Nguyễn Trường Tộ giữ nguyên hầu hết kiến trúc của ngôi nhà cũ, tạo nên một không gian ấm cúng mang tinh thần Hà Nội.",
    imageUrl: "/apps/uploads/2026/07/IMG_9941-scaled.jpg",
    publishedAt: new Date("2026-07-13T07:00:00+07:00"),
  },
  {
    slug: "nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi",
    title: "NHÀ MỚI 42 NGUYỄN TRƯỜNG TỘ MỜI CẢ NHÀ GHÉ CHƠI",
    excerpt: "Sau những ngày tất bật chuẩn bị, căn nhà mới của Cô Nga đã chính thức mở cửa.",
    content: "Mời cả nhà ghé thăm không gian mới của Bún Quê Cô Nga tại 42 Nguyễn Trường Tộ.",
    imageUrl: "/apps/uploads/2026/07/DSC03158-400x270.jpg",
    publishedAt: new Date("2026-07-11T07:10:00+07:00"),
  },
  {
    slug: "quay-nong-ha-noi-mon-ngon-moi-nha-dau",
    title: "QUẨY NÓNG HÀ NỘI – MÓN NGON MỚI NHÀ CÔ NGA",
    excerpt: "Có những món ăn không chỉ để no mà còn để nhớ.",
    content: "Quẩy nóng vàng ruộm là món ngon mới mang hương vị Hà Nội tại nhà Cô Nga.",
    imageUrl: "/apps/uploads/2026/07/Untitled-3-01-400x270.png",
    publishedAt: new Date("2026-07-01T07:12:00+07:00"),
  },
  {
    slug: "dau-homemade-phan-xich-long-khong-gian-ha-noi-dam-chat-tho",
    title: "BÚN QUÊ CÔ NGA PHAN XÍCH LONG – KHÔNG GIAN HÀ NỘI ĐẬM CHẤT THƠ",
    excerpt: "Giữa con phố ẩm thực hiện đại, Bún Quê Cô Nga vẫn mang nét Hà Nội bình yên và đậm chất thơ.",
    content: "Không gian Bún Quê Cô Nga Phan Xích Long mang tinh thần Hà Nội giữa lòng Sài Gòn.",
    imageUrl: "/apps/uploads/2025/08/TAN_0161-400x270.jpg",
    publishedAt: new Date("2026-06-19T06:17:00+07:00"),
  },
  {
    slug: "mua-roi-nuoc-nha-dau-toi-thu-7-hang-tuan",
    title: "MÚA RỐI NƯỚC NHÀ CÔ NGA – TỐI THỨ 7 HÀNG TUẦN",
    excerpt: "Mời các ông bà, cô chú và các em nhỏ thưởng thức nghệ thuật múa rối nước tại nhà Cô Nga.",
    content: "Chương trình múa rối nước diễn ra vào tối thứ Bảy hàng tuần.",
    imageUrl: "/apps/uploads/2026/06/Untitled-1_Zalo-OA-copy-4_Zalo-OA-copy-2-400x270.png",
    publishedAt: new Date("2026-06-18T06:10:00+07:00"),
  },
  {
    slug: "nha-hang-mon-bac-khong-the-bo-lo-tai-tphcm",
    title: "NHÀ HÀNG MÓN BẮC MÀ BẠN KHÔNG THỂ BỎ LỠ KHI ĐẾN THÀNH PHỐ HỒ CHÍ MINH",
    excerpt: "Bún Quê Cô Nga là chuỗi nhà hàng món ăn Hà Nội nổi tiếng với bún đậu mắm tôm.",
    content: "Khám phá hương vị Bắc Bộ tại các chi nhánh Bún Quê Cô Nga ở Thành phố Hồ Chí Minh.",
    imageUrl: "/apps/uploads/2025/08/6-Hong-Ha.2-400x270.jpg",
    publishedAt: new Date("2026-06-17T06:10:00+07:00"),
  },
  {
    slug: "thang-6-nha-dau-ron-rang-uu-dai",
    title: "THÁNG 6 NHÀ CÔ NGA RỘN RÀNG ƯU ĐÃI",
    excerpt: "Tháng 6 nhà Cô Nga có nhiều món quà tinh thần dành tặng thực khách.",
    content: "Tổng hợp chương trình ưu đãi tháng 6 tại Bún Quê Cô Nga.",
    imageUrl: "/apps/uploads/2026/06/Thang-6-400x270.png",
    publishedAt: new Date("2026-06-02T06:14:00+07:00"),
  },
  {
    slug: "vui-tet-thieu-nhi-nha-dau-co-gi",
    title: "VUI TẾT THIẾU NHI, NHÀ CÔ NGA CÓ GÌ",
    excerpt: "Quốc tế Thiếu nhi năm nay, nhà Cô Nga có nhiều hoạt động và chương trình vui cho cả gia đình.",
    content: "Các hoạt động dành cho gia đình và em nhỏ tại nhà Cô Nga dịp Quốc tế Thiếu nhi.",
    imageUrl: "/apps/uploads/2026/05/Zalo-OA-copy-400x270.png",
    publishedAt: new Date("2026-05-29T05:17:00+07:00"),
  },
  {
    slug: "tiec-dong-vui-goi-ngay-party-box-dau",
    title: "TIỆC ĐÔNG VUI, GỌI NGAY PARTY BOX CÔ NGA",
    excerpt: "Party Box Cô Nga phù hợp liên hoan văn phòng, tụ tập sân vườn hoặc ăn uống tại nhà.",
    content: "Giải pháp món ngon nhà Cô Nga dành cho những buổi tiệc đông người.",
    imageUrl: "/apps/uploads/2026/05/DES-Zalo-OA-T04-400x270.png",
    publishedAt: new Date("2026-05-13T05:16:00+07:00"),
  },
  {
    slug: "doi-voucher-hoa-trung-qua-cuc-da",
    title: "ĐỔI VOUCHER HOA – TRÚNG QUÀ CỰC ĐÃ",
    excerpt: "Tháng 3 này, Cô Nga dành trọn yêu thương đến những bóng hồng xinh đẹp.",
    content: "Chương trình đổi voucher và nhận quà trong tháng 3 tại Bún Quê Cô Nga.",
    imageUrl: "/apps/uploads/2026/03/1-400x270.png",
    publishedAt: new Date("2026-03-13T03:10:00+07:00"),
  },
  {
    slug: "lau-ca-chep-gion-nhung-me-mon-signature-nha-dau",
    title: "LẨU CÁ CHÉP GIÒN NHÚNG MẺ – MÓN ĂN SIGNATURE NHẤT ĐỊNH BẠN PHẢI THỬ KHI ĐẾN CÔ NGA",
    excerpt: "Lẩu cá chép giòn nhúng mẻ là món ăn mang đậm tinh thần Bắc Bộ tại nhà Cô Nga.",
    content: "Món lẩu signature với cá chép giòn và vị mẻ chua dịu đặc trưng.",
    imageUrl: "/apps/uploads/2026/03/Untitled-2-01-400x270.png",
    publishedAt: new Date("2026-03-10T03:17:00+07:00"),
  },
  {
    slug: "mung-ngay-8-3-nhan-voucher-xinh-boc-tham-rinh-qua-xin",
    title: "MỪNG NGÀY 8.3: NHẬN VOUCHER XINH – BỐC THĂM RINH QUÀ XỊN",
    excerpt: "Thay lời tri ân, nhà Cô Nga gửi tặng nhiều voucher và quà xinh trong ngày 8.3.",
    content: "Chương trình ưu đãi dành tặng thực khách nữ nhân ngày Quốc tế Phụ nữ.",
    imageUrl: "/apps/uploads/2026/03/Web-768x512-1-400x270.png",
    publishedAt: new Date("2026-03-06T03:10:00+07:00"),
  },
  {
    slug: "thang-3-ngap-tran-uu-dai-tai-dau",
    title: "THÁNG 3 NGẬP TRÀN ƯU ĐÃI TẠI CÔ NGA",
    excerpt: "Đến Cô Nga thưởng thức món ngon cùng nhiều ưu đãi hấp dẫn trong tháng 3.",
    content: "Tổng hợp các chương trình ưu đãi tháng 3 tại Bún Quê Cô Nga.",
    imageUrl: "/apps/uploads/2026/03/image-400x270.png",
    publishedAt: new Date("2026-03-01T03:17:00+07:00"),
  },
] as const;

const featuredArticleHtml = `
  <h2>NGÔI NHÀ MỚI CỦA CÔ NGA</h2>
  <p>Ngôi nhà mới của Cô Nga tọa lạc trên con đường Nguyễn Trường Tộ, phường Xóm Chiếu, TP. Hồ Chí Minh mang một dáng vẻ rất riêng. Không còn là những ngôi nhà bề thế 3, 4 tầng lầu với 2 mặt tiền giữa các ngã tư sầm uất, không còn bức tường vàng, mái ngói đen quen thuộc; mà thay vào đó là một không gian ấm cúng hơn, gần Hà Nội hơn.</p>
  <figure><img src="/apps/uploads/2026/07/IMG_9941-scaled.jpg" alt="Mặt tiền Bún Quê Cô Nga 42 Nguyễn Trường Tộ"><figcaption>Ngôi nhà mới của Cô Nga tại 42 Nguyễn Trường Tộ.</figcaption></figure>
  <h2>KHÔNG GIAN HÀ NỘI HERITAGE</h2>
  <p>Bún Quê Cô Nga 42 Nguyễn Trường Tộ giữ nguyên hầu hết kiến trúc của ngôi nhà cũ, không gian một trệt xuyên suốt, mái tôn đen với khung cửa gỗ và bức tường ngả vàng đúng kiểu Cô Nga yêu. Buổi chiều nắng chiếu qua hàng cây, tạo nên một không gian nên thơ, xanh mướt.</p>
  <figure><img src="/apps/uploads/2026/07/IMG_9935-scaled.jpg" alt="Không gian Hà Nội heritage tại Bún Quê Cô Nga"></figure>
  <p>Không gian bên trong là những dãy bàn gỗ nâu mà Cô Nga phải đi tìm tận nơi, đặt tận xưởng mới làm ra được cái vibe đúng chất Hà Nội. Những nét trang trí được nhấn nhá khéo léo, thả hồn vào họa tiết vân mây truyền thống và không thể thiếu những con rối nước quen thuộc của nhà Cô Nga.</p>
  <p><img src="/apps/uploads/2026/07/IMG_9911-scaled.jpg" alt="Dãy bàn gỗ nâu bên trong nhà hàng Bún Quê Cô Nga"></p>
  <p><img src="/apps/uploads/2026/07/IMG_9920-scaled.jpg" alt="Bàn ăn và khung cửa gỗ tại Bún Quê Cô Nga"></p>
  <p><img src="/apps/uploads/2026/07/IMG_9917-scaled.jpg" alt="Họa tiết trang trí mang tinh thần Hà Nội"></p>
  <p><img src="/apps/uploads/2026/07/IMG_9907-scaled.jpg" alt="Không gian nội thất Bún Quê Cô Nga Nguyễn Trường Tộ"></p>
  <p><img src="/apps/uploads/2026/07/IMG_9905-scaled.jpg" alt="Con rối nước trang trí trong nhà hàng Bún Quê Cô Nga"></p>
  <h2>THOẢI MÁI VÀ TIỆN NGHI</h2>
  <p>Không gian nhỏ nhưng thoáng mát nhờ được trang bị máy lạnh, vẫn giữ được sự thoải mái, tiện nghi cho thực khách ghé ăn. Bún Quê Cô Nga 42 Nguyễn Trường Tộ cách không quá xa nhà cũ 104 Hoàng Diệu, chỉ 2 phút đi bộ.</p>
  <p><img src="/apps/uploads/2026/07/DSC03132-scaled.jpg" alt="Không gian ăn uống thoáng mát tại Bún Quê Cô Nga"></p>
  <p><img src="/apps/uploads/2026/07/DSC03089-scaled.jpg" alt="Thực khách dùng bữa tại Bún Quê Cô Nga Nguyễn Trường Tộ"></p>
  <h2>HƯƠNG VỊ QUEN KHÔNG ĐỔI</h2>
  <p>Nhà mới, nhưng vẫn là những món Cô Nga khách hàng thương mến suốt bao năm: mẹt bún đậu với bát mắm tôm đánh bông, nồi lẩu riêu cua bắp bò sườn sụn nghi ngút khói, bánh gối, bánh tôm, nem chua rán hay ly chè Cô Nga nhâm nhi mỗi chiều.</p>
  <p><img src="/apps/uploads/2026/07/Untitled-3-03-scaled.png" alt="Mẹt bún đậu và các món ngon quen thuộc của Bún Quê Cô Nga"></p>
  <p><img src="/apps/uploads/2026/06/IMG_2101-scaled.jpg" alt="Món ngon nhà Bún Quê Cô Nga"></p>
  <p style="color:#b34b29"><strong>Mời bạn ghé căn nhà mới của Cô Nga tại 42 Nguyễn Trường Tộ, phường Xóm Chiếu, TP. Hồ Chí Minh nhé!</strong></p>
`;

const jobs = [
  ["ke-toan-quan-2", "[QUẬN 2] BÚN QUÊ CÔ NGA TUYỂN DỤNG KẾ TOÁN", "/apps/uploads/2023/02/ktwweb-400x270.png", "Đã có kinh nghiệm trong lĩnh vực sản xuất, nhà hàng; biết tính giá thành và quản lý chứng từ."],
  ["content-team-leader", "TUYỂN DỤNG CONTENT TEAM LEADER", "/apps/uploads/2023/02/tuyển-dụng-website-400x270.png", "Lập kế hoạch nội dung trên các kênh truyền thông và phối hợp sản xuất ấn phẩm nhận diện."],
  ["nhan-vien-bao-tri", "[NGƯNG TUYỂN DỤNG] – NHÂN VIÊN BẢO TRÌ", "/apps/uploads/2022/06/2-400x270.png", "Trực tiếp xử lý các vấn đề kỹ thuật, bảo hành và bảo trì chuỗi nhà hàng."],
  ["media-executive", "BÚN QUÊ CÔ NGA ĐANG CHIÊU MỘ NHÂN TÀI – VỊ TRÍ MEDIA EXECUTIVE", "/apps/uploads/2022/04/web-media-400x270.jpg", "Chịu trách nhiệm sản xuất hình ảnh món ăn và hoạt động của chuỗi nhà hàng."],
  ["graphic-designer", "CÔ NGA TUYỂN ĐÌ – ZAI, ẠP – LAI NGAY KẺO LỠ", "/apps/uploads/2022/04/wb-400x270.jpg", "Lên kế hoạch và thiết kế các ấn phẩm nhận diện thương hiệu nhà Cô Nga."],
  ["phuc-vu-da-nang", "CÔ NGA TÌM NGƯỜI NHÀ – VỊ TRÍ PHỤC VỤ ĐA NĂNG", "/apps/uploads/2021/10/6-400x270.png", "Tìm đồng đội phục vụ đa năng cho các chi nhánh Bún Quê Cô Nga."],
  ["bep-trung-tam-phu-bep", "CÔ NGA TÌM NGƯỜI NHÀ – VỊ TRÍ BẾP TRUNG TÂM & PHỤ BẾP", "/apps/uploads/2021/10/4-400x270.png", "Tìm đồng đội cho bếp trung tâm và vị trí phụ bếp."],
  ["gia-dinh-dau-homemade-tim-nguoi-nha", "GIA ĐÌNH BÚN QUÊ CÔ NGA TÌM NGƯỜI NHÀ", "/apps/uploads/2020/07/tuyendungWEB-02-400x270.jpg", "Chúng tôi tìm kiếm những người đồng nghiệp cùng chia sẻ đam mê văn hóa ẩm thực Việt Nam."],
] as const;

async function main() {
  for (const [index, [slug, name, address, phone, latitude, longitude]] of branches.entries()) {
    await prisma.branch.upsert({
      where: { slug },
      update: {
        name,
        address,
        phone,
        latitude,
        longitude,
        sortOrder: index,
        published: true,
        capacity: 60,
        slotMinutes: 30,
        openingTime: "10:00",
        closingTime: "22:00",
      },
      create: {
        slug,
        name,
        address,
        phone,
        latitude,
        longitude,
        sortOrder: index,
        published: true,
        capacity: 60,
        slotMinutes: 30,
        openingTime: "10:00",
        closingTime: "22:00",
      },
    });
  }

  for (const [placement, items] of [
    ["primary", primaryNavigation],
    ["footer", footerNavigation],
  ] as const) {
    await prisma.navigationItem.deleteMany({ where: { placement } });
    await prisma.navigationItem.createMany({
      data: items.map(([label, href], sortOrder) => ({
        label,
        href,
        placement,
        sortOrder,
        published: true,
      })),
    });
  }

  for (const [key, value] of Object.entries(siteSettings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value, group: "general" },
      create: { key, value, group: "general" },
    });
  }

  const demoEmail = "demo@dauhomemade.local";
  const demoPasswordHash = await hashPassword("DauHomemade123!");
  await prisma.user.upsert({
    where: { email: demoEmail },
    update: { fullName: "Khách hàng Cô Nga", phone: "0900000000", active: true },
    create: {
      email: demoEmail,
      passwordHash: demoPasswordHash,
      fullName: "Khách hàng Cô Nga",
      phone: "0900000000",
      active: true,
    },
  });

  const adminEmail = process.env.ADMIN_SEED_EMAIL ?? "admin@dauhomemade.local";
  const adminPasswordHash = await hashPassword(
    process.env.ADMIN_SEED_PASSWORD ?? "DauAdmin123!",
  );
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "admin", active: true },
    create: {
      email: adminEmail,
      passwordHash: adminPasswordHash,
      fullName: "Quản trị viên",
      phone: "",
      role: "admin",
      active: true,
    },
  });

  // Dọn thực đơn "bún đậu" cũ trước khi nạp thực đơn thật ở trên.
  await prisma.cartItem.deleteMany({
    where: { product: { slug: { in: [...legacyProductSlugs] } } },
  });
  await prisma.product.deleteMany({
    where: { slug: { in: [...legacyProductSlugs] } },
  });
  await prisma.productCategory.deleteMany({
    where: { slug: { in: [...legacyCategorySlugs] } },
  });

  for (const [index, [slug, name]] of productCategories.entries()) {
    await prisma.productCategory.upsert({
      where: { slug },
      update: { name, sortOrder: index, published: true },
      create: { slug, name, sortOrder: index, published: true },
    });
  }

  for (const [slug, name, price, imageUrl, description] of products) {
    const categorySlug = productCategoryBySlug[slug];
    const categoryName =
      productCategories.find(([candidate]) => candidate === categorySlug)?.[1] ?? "";
    const featured =
      slug === "bun-dac-biet" ||
      slug === "bun-mam-nem-thap-cam" ||
      slug === "goi-tai-heo";
    await prisma.product.upsert({
      where: { slug },
      update: {
        name,
        price,
        imageUrl,
        description,
        featured,
        stock: 100,
        trackInventory: true,
        category: categoryName,
        categoryRecord: { connect: { slug: categorySlug } },
      },
      create: {
        slug,
        name,
        price,
        imageUrl,
        images: [imageUrl],
        description,
        category: categoryName,
        categoryRecord: { connect: { slug: categorySlug } },
        featured,
        stock: 100,
        trackInventory: true,
        published: true,
        sortOrder: products.findIndex((product) => product[0] === slug),
      },
    });
  }

  for (const article of articles) {
    const content =
      article.slug ===
      "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon"
        ? featuredArticleHtml
        : `<p>${article.content}</p><p><img src="${article.imageUrl}" alt="${article.title}"></p>`;
    const articleData = {
      ...article,
      content,
      seoTitle: article.title,
      seoDescription: article.excerpt,
      ogImageUrl: article.imageUrl,
      canonicalUrl: `/${article.slug}/`,
      noIndex: false,
    };
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: articleData,
      create: {
        ...articleData,
        published: true,
      },
    });
  }

  for (const [slug, title, imageUrl, description] of jobs) {
    await prisma.jobPosting.upsert({
      where: { slug },
      update: { title, imageUrl, description, published: true },
      create: {
        slug,
        title,
        imageUrl,
        description,
        content: description,
        location: "TP. Hồ Chí Minh",
        department: "Bún Quê Cô Nga",
        employmentType: "full-time",
        published: true,
      },
    });
  }

  await prisma.coupon.upsert({
    where: { code: "CHAONHADAU" },
    update: {
      description: "Giảm 10% cho đơn đầu tiên, tối đa 50.000 ₫",
      discountType: "percent",
      value: 10,
      minOrder: 200000,
      maxDiscount: 50000,
      active: true,
    },
    create: {
      code: "CHAONHADAU",
      description: "Giảm 10% cho đơn đầu tiên, tối đa 50.000 ₫",
      discountType: "percent",
      value: 10,
      minOrder: 200000,
      maxDiscount: 50000,
      active: true,
    },
  });

  console.log(
    `Đã seed ${branches.length} chi nhánh, ${productCategories.length} danh mục, ${products.length} sản phẩm, ${articles.length} bài viết, ${jobs.length} tin tuyển dụng và tài khoản demo.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
