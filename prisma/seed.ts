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

// Bún Quê Cô Nga chỉ có đúng một địa điểm (theo bảng hiệu quán) — toạ độ lấy
// từ OpenStreetMap Nominatim cho "Bàu Cát 6, phường Tân Bình, TP.HCM".
const branches = [
  ["bau-cat-6", "BÚN QUÊ CÔ NGA - BÀU CÁT 6", "Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, phường Tân Bình, TP.HCM", "0945.753.168", 10.7905528, 106.6422688],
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
  company_address: "Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, phường Tân Bình, TP.HCM",
  company_phone: "0945753168",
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

// Bài viết thật xoay quanh bún (thay toàn bộ nội dung "bún đậu" cũ).
// Ảnh dùng ảnh món thật (public/uploads/menu) và ảnh nội thất không dính logo
// "đậu homemade" cũ (một số ảnh gốc trong 2026/07 còn lộ bảng hiệu cũ nên
// tránh dùng: IMG_9935, IMG_9941, DSC03132, DSC03158).
const articles = [
  {
    slug: "khai-truong-bun-que-co-nga-bau-cat-6",
    title: "KHAI TRƯƠNG BÚN QUÊ CÔ NGA TẠI BÀU CÁT 6, TÂN BÌNH",
    excerpt: "Quán chính thức mở cửa đón khách tại Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, Tân Bình.",
    content: "Bún Quê Cô Nga cam kết \"mỗi ngày ăn sạch, là một ngày an\" — không phụ gia, không chất bảo quản, phục vụ từ 06:00 đến 19:00 mỗi ngày.",
    imageUrl: "/apps/uploads/2026/07/IMG_9911-scaled.jpg",
    publishedAt: new Date("2026-07-27T08:00:00+07:00"),
  },
  {
    slug: "bi-quyet-chon-gao-lam-bun-ngon",
    title: "BÍ QUYẾT CHỌN GẠO LÀM SỢI BÚN NGON",
    excerpt: "Không phải loại gạo nào cũng cho ra sợi bún trắng, dai và thơm như ý.",
    content: "Gạo tẻ cũ, đãi kỹ và ngâm đủ thời gian là bước đầu tiên quyết định chất lượng sợi bún tại Bún Quê Cô Nga.",
    imageUrl: "/apps/uploads/2026/07/IMG_9907-scaled.jpg",
    publishedAt: new Date("2026-07-24T08:00:00+07:00"),
  },
  {
    slug: "banh-trang-cuon-mon-an-kem-khong-the-thieu",
    title: "BÁNH TRÁNG CUỐN – MÓN ĂN KÈM KHÔNG THỂ THIẾU",
    excerpt: "Rau sống tươi, thịt luộc mềm và bánh tráng dẻo dai tạo nên món cuốn thanh mát.",
    content: "Bánh tráng cuốn thịt heo luộc hoặc thịt dằm chua là lựa chọn nhẹ nhàng, ăn kèm hoặc dùng riêng đều hợp.",
    imageUrl: "/uploads/menu/banh-trang-cuon-goi.jpg",
    publishedAt: new Date("2026-07-20T08:00:00+07:00"),
  },
  {
    slug: "bun-nuoc-leo-to-bun-day-vi",
    title: "BÚN NƯỚC LÈO – TÔ BÚN ĐẦY VỊ CHO NGÀY MỚI",
    excerpt: "Nước lèo ngọt thanh ninh từ xương, ăn kèm giò heo, sườn hoặc bắp bò tuỳ chọn.",
    content: "Từ bún xương bình dân đến bún đặc biệt đầy đủ topping, thực khách có thể chọn khẩu phần phù hợp với mình.",
    imageUrl: "/uploads/menu/bun-nuoc-leo.jpg",
    publishedAt: new Date("2026-07-15T08:00:00+07:00"),
  },
  {
    slug: "bun-mam-huong-vi-mien-trung-giua-sai-gon",
    title: "BÚN MẮM MIỀN TRUNG – HƯƠNG VỊ QUÊ NHÀ GIỮA SÀI GÒN",
    excerpt: "Tô bún mắm nêm đậm đà mang trọn hương vị miền Trung ra Sài Gòn.",
    content: "Bún mắm nêm tại Bún Quê Cô Nga được pha theo công thức riêng, ăn kèm thịt luộc, tai chua hoặc thập cẩm tuỳ khẩu vị.",
    imageUrl: "/uploads/menu/bun-mam.jpg",
    publishedAt: new Date("2026-07-10T08:00:00+07:00"),
  },
  {
    slug: "quy-trinh-lam-bun-tuoi-moi-ngay",
    title: "QUY TRÌNH LÀM BÚN TƯƠI MỖI NGÀY TẠI BÚN QUÊ CÔ NGA",
    excerpt: "Từ hạt gạo tẻ đến sợi bún trắng dẻo dai, mỗi mẻ bún đều được làm mới mỗi sáng.",
    content: "Bún được làm mới mỗi ngày qua các công đoạn chọn gạo, xay bột, nhào bột, tạo sợi và luộc chín, giữ trọn vị thơm tự nhiên và độ dai vừa phải.",
    imageUrl: "/apps/uploads/2026/07/IMG_9920-scaled.jpg",
    publishedAt: new Date("2026-07-02T08:00:00+07:00"),
  },
] as const;

const legacyArticleSlugs = [
  "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon",
  "nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi",
  "quay-nong-ha-noi-mon-ngon-moi-nha-dau",
  "dau-homemade-phan-xich-long-khong-gian-ha-noi-dam-chat-tho",
  "mua-roi-nuoc-nha-dau-toi-thu-7-hang-tuan",
  "nha-hang-mon-bac-khong-the-bo-lo-tai-tphcm",
  "thang-6-nha-dau-ron-rang-uu-dai",
  "vui-tet-thieu-nhi-nha-dau-co-gi",
  "tiec-dong-vui-goi-ngay-party-box-dau",
  "doi-voucher-hoa-trung-qua-cuc-da",
  "lau-ca-chep-gion-nhung-me-mon-signature-nha-dau",
  "mung-ngay-8-3-nhan-voucher-xinh-boc-tham-rinh-qua-xin",
  "thang-3-ngap-tran-uu-dai-tai-dau",
] as const;

const featuredArticleHtml = `
  <h2>KHAI TRƯƠNG BÚN QUÊ CÔ NGA TẠI BÀU CÁT 6</h2>
  <p>Bún Quê Cô Nga chính thức mở cửa tại Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, phường Tân Bình, TP.HCM. Quán phục vụ các món bún mắm, bún nước lèo và bánh tráng cuốn - gỏi theo phong cách miền Trung.</p>
  <figure><img src="/apps/uploads/2026/07/IMG_9911-scaled.jpg" alt="Không gian Bún Quê Cô Nga"><figcaption>Không gian ấm cúng tại Bún Quê Cô Nga.</figcaption></figure>
  <h2>KHÔNG PHỤ GIA, KHÔNG CHẤT BẢO QUẢN</h2>
  <p>"Mỗi ngày ăn sạch, là một ngày an" là cam kết xuyên suốt của Bún Quê Cô Nga: bún tươi làm mới mỗi ngày, nguyên liệu chọn lọc, không phụ gia và không chất bảo quản.</p>
  <p><img src="/uploads/menu/bun-mam.jpg" alt="Bún mắm tại Bún Quê Cô Nga"></p>
  <p><img src="/uploads/menu/bun-nuoc-leo.jpg" alt="Bún nước lèo tại Bún Quê Cô Nga"></p>
  <p><img src="/uploads/menu/banh-trang-cuon-goi.jpg" alt="Bánh tráng cuốn - gỏi tại Bún Quê Cô Nga"></p>
  <h2>GIỜ MỞ CỬA</h2>
  <p>Quán phục vụ từ 06:00 đến 19:00 mỗi ngày. Liên hệ đặt bàn qua số điện thoại 0945.753.168.</p>
  <p><img src="/apps/uploads/2026/07/IMG_9920-scaled.jpg" alt="Không gian dùng bữa tại Bún Quê Cô Nga"></p>
  <p style="color:#b34b29"><strong>Mời bạn ghé Bún Quê Cô Nga tại Bàu Cát 6, phường Tân Bình, TP.HCM nhé!</strong></p>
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

const legacyBranchSlugs = [
  "nguyen-gia-tri",
  "phu-my-hung",
  "quoc-huong",
  "dong-den",
  "nguyen-truong-to",
  "nguyen-van-trang",
  "phan-xich-long",
  "hong-ha",
] as const;

async function main() {
  // Dọn các chi nhánh giả của thực đơn cũ — quán chỉ có một địa chỉ thật.
  await prisma.branch.deleteMany({
    where: { slug: { in: [...legacyBranchSlugs] } },
  });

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

  // Dọn bài viết "bún đậu" cũ — quán chỉ đăng bài mới xoay quanh bún.
  await prisma.article.deleteMany({
    where: { slug: { in: [...legacyArticleSlugs] } },
  });

  for (const article of articles) {
    const content =
      article.slug === "khai-truong-bun-que-co-nga-bau-cat-6"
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
