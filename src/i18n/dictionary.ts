export type Locale = "vi" | "en";

// Chuỗi giao diện tĩnh dùng chung (header/footer/danh sách món - bài viết -
// tuyển dụng...). Nội dung lấy từ CSDL (tên món, bài viết, tin tuyển dụng...)
// được dịch riêng trong src/i18n/en-content.ts.
const dict = {
  // Header / masthead
  navHome: { vi: "Trang chủ", en: "Home" },
  navMenu: { vi: "Thực đơn", en: "Menu" },
  navAbout: { vi: "Giới thiệu", en: "About" },
  navNews: { vi: "Tin tức", en: "News" },
  navContact: { vi: "Liên hệ", en: "Contact" },
  issueDate: {
    vi: "NGÀY “BÚN” THÁNG “QUÊ” NĂM “CÔ NGA”",
    en: "DAY “BÚN” · MONTH “QUÊ” · YEAR “CÔ NGA”",
  },
  officeLabel: { vi: "TÒA SOẠN", en: "HEAD OFFICE" },
  addressLabel: { vi: "Địa chỉ:", en: "Address:" },
  officeAddress: {
    vi: "Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, P. Tân Bình, TP.HCM",
    en: "Lot 006, Bàu Cát 1 Apartments, Bàu Cát 6 street, Tân Bình Ward, Ho Chi Minh City",
  },
  phoneLabel: { vi: "Điện thoại:", en: "Phone:" },
  hoursLabel: { vi: "Mở cửa:", en: "Open:" },
  hoursValue: {
    vi: "06:00 – 19:00 (Mỗi ngày)",
    en: "06:00 AM – 07:00 PM (Daily)",
  },
  cartLabel: { vi: "Giỏ hàng", en: "Cart" },
  bookBtn: { vi: "Đặt bàn", en: "Book a table" },
  tagline: {
    vi: "TÂN THỜI - MÁT MẺ - TIỆN NGHI",
    en: "MODERN · FRESH · CONVENIENT",
  },
  thoiBao: { vi: "THỜI BÁO", en: "THE GAZETTE" },

  // Homepage
  newsToday: { vi: "BẢN TIN HÔM NAY", en: "TODAY'S HEADLINES" },
  sectionHowMade: { vi: "BÚN VÀ CÁCH LÀM BÚN", en: "BÚN & HOW IT'S MADE" },
  storyTitle: { vi: "CUỘC PHIÊU LƯU CỦA BÚN", en: "THE JOURNEY OF BÚN" },
  storyBody: {
    vi: "Là một loại thực phẩm chế biến từ gạo, bún đã trở thành món ăn quen thuộc với đời sống người Việt. Qua bàn tay nghệ nhân ở mỗi vùng miền, bún kết hợp cùng các đặc sản từng địa phương để tạo nên những món ăn đặc sắc.",
    en: "Made from rice, bún has become a staple of everyday Vietnamese life. In the hands of artisans across each region, it pairs with local specialties to create dishes with their own distinct character.",
  },
  viewDetail: { vi: "Xem chi tiết", en: "Learn more" },
  processTitle: { vi: "QUY TRÌNH LÀM BÚN TƯƠI", en: "HOW WE MAKE FRESH BÚN" },
  kitchenLabel: { vi: "Góc bếp Cô Nga", en: "Cô Nga's Kitchen" },
  specialtiesBanner: { vi: "ĐẶC SẢN MIỀN TRUNG", en: "CENTRAL VIETNAM SPECIALTIES" },
  addToCart: { vi: "Thêm vào giỏ", en: "Add to cart" },
  carouselHint: {
    vi: "Vuốt hoặc bấm mũi tên để xem hết {count} món →",
    en: "Swipe or use the arrows to see all {count} dishes →",
  },
  hotDishesTitle: { vi: "MÓN ĐƯỢC THÍCH NHẤT", en: "CUSTOMER FAVORITES" },
  testimonialsTitle: { vi: "KHÁCH NÓI GÌ", en: "WHAT GUESTS SAY" },
  videoReportTitle: { vi: "VIDEO PHÓNG SỰ", en: "FEATURE VIDEO" },
  watchMoreVideo: { vi: "Xem thêm video", en: "Watch more videos" },
  bunQueWord: { vi: "BÚN QUÊ", en: "BÚN QUÊ" },
  coNgaWord: { vi: "CÔ NGA", en: "CÔ NGA" },

  // Process steps (B1..B6)
  stepRiceTitle: { vi: "Chọn và ngâm gạo", en: "Select and soak the rice" },
  stepRiceDesc: {
    vi: "Chọn loại gạo tẻ ngon, đãi kỹ và ngâm nước sạch cho hạt gạo nở đều.",
    en: "Quality plain rice is cleaned and soaked in fresh water until evenly swollen.",
  },
  stepFermentTitle: { vi: "Xay và ủ bột", en: "Mill and ferment the batter" },
  stepFermentDesc: {
    vi: "Gạo được xay nhuyễn mịn rồi ủ đúng thời gian để bột lên men vừa đủ chua.",
    en: "Rice is milled into a fine batter and fermented just long enough for a mild tang.",
  },
  stepKneadTitle: { vi: "Nhào và pha bột", en: "Knead the batter" },
  stepKneadDesc: {
    vi: "Bột được khuấy tay tỉ mỉ để có độ dẻo dai vừa phải cho sợi bún.",
    en: "The batter is hand-mixed with care for just the right chew.",
  },
  stepStrandTitle: { vi: "Tạo sợi bún", en: "Shape the noodles" },
  stepStrandDesc: {
    vi: "Bột được ép qua khuôn tạo sợi mảnh, đều tay theo bí quyết gia truyền.",
    en: "The batter is pressed through a mold into fine, even strands using a family recipe.",
  },
  stepBoilTitle: { vi: "Luộc bún", en: "Boil the noodles" },
  stepBoilDesc: {
    vi: "Sợi bún chín tới trong nước sôi, giữ được độ dai và mùi thơm tự nhiên.",
    en: "Noodles are boiled until just done, keeping their bite and natural aroma.",
  },
  stepCoolTitle: { vi: "Làm nguội và ráo nước", en: "Cool and drain" },
  stepCoolDesc: {
    vi: "Bún được xả nước mát, để ráo trên mẹt tre trước khi dọn ra bàn.",
    en: "Noodles are rinsed in cool water and drained on a bamboo tray before serving.",
  },

  // Trust badges
  badgeFresh: { vi: "Làm mỗi sáng", en: "Made every morning" },
  badgeNoChem: { vi: "Không hoá chất", en: "No additives" },
  badgeIngredients: { vi: "Nguyên liệu tốt", en: "Quality ingredients" },
  badgeHeirloom: { vi: "Gia truyền", en: "Family recipe" },
  badgeSkilled: { vi: "Có tay nghề", en: "Skilled hands" },

  // Reservation form
  reserveKicker: { vi: "ĐẶT BÀN NGAY", en: "BOOK A TABLE NOW" },
  reserveSubtitle: {
    vi: "Đặt bàn ngay để nhận được sự phục vụ tốt nhất đến từ Bún Quê Cô Nga",
    en: "Book a table now for the best service from Bún Quê Cô Nga",
  },
  fieldFullName: { vi: "Họ và tên", en: "Full name" },
  fieldPhone: { vi: "Số điện thoại", en: "Phone number" },
  fieldDate: { vi: "NGÀY / THÁNG / NĂM", en: "DD / MM / YYYY" },
  fieldTime: { vi: "THỜI GIAN", en: "TIME" },
  fieldNote: { vi: "Yêu cầu khác (không bắt buộc)", en: "Other requests (optional)" },
  personCount: { vi: "NGƯỜI", en: "PEOPLE" },
  personCountSingular: { vi: "NGƯỜI", en: "PERSON" },
  personCountPlus: { vi: "10 NGƯỜI TRỞ LÊN", en: "10+ PEOPLE" },
  submitBook: { vi: "Đặt bàn", en: "Book" },
  submitSend: { vi: "Gửi ngay", en: "Send" },

  // Footer
  companyName: {
    vi: "CÔNG TY TRÁCH NHIỆM HỮU HẠN BÚN QUÊ CÔ NGA",
    en: "BÚN QUÊ CÔ NGA CO., LTD.",
  },
  emailLabel: { vi: "Email:", en: "Email:" },
  bizRegLabel: {
    vi: "Số chứng nhận đăng ký kinh doanh:",
    en: "Business registration No.:",
  },
  bizDateLabel: { vi: "Ngày cấp:", en: "Date issued:" },
  bizPlaceLabel: { vi: "Nơi cấp:", en: "Issued by:" },
  bizPlaceValue: {
    vi: "Sở kế hoạch & đầu tư TP.Hồ Chí Minh",
    en: "Ho Chi Minh City Dept. of Planning & Investment",
  },
  siteMapLabel: { vi: "site map", en: "site map" },
  footerStores: { vi: "Cửa hàng", en: "Stores" },
  footerPuppet: { vi: "Múa rối nước", en: "Water Puppet Show" },
  footerCareers: { vi: "Tuyển dụng", en: "Careers" },
  footerNews: { vi: "Tin tức – sự kiện", en: "News & Events" },
  footerCustomerPolicy: {
    vi: "Chính sách bảo vệ khách hàng",
    en: "Customer Protection Policy",
  },
  footerReturnPolicy: { vi: "Chính sách đổi trả", en: "Return Policy" },
  connectWith: { vi: "Liên kết với", en: "Connect with us" },
  copyright: {
    vi: "Copyright © 2026 Bún Quê Cô Nga. All rights reserved",
    en: "Copyright © 2026 Bún Quê Cô Nga. All rights reserved",
  },
  websiteBy: { vi: "Website by", en: "Website by" },

  // Menu / news / jobs (backend-content.tsx)
  menuHeading: { vi: "Món ngon Bún Quê Cô Nga", en: "Dishes at Bún Quê Cô Nga" },
  newsMasthead: { vi: "TIN TỨC\nBÚN QUÊ CÔ NGA", en: "NEWS\nBÚN QUÊ CÔ NGA" },
  readMore: { vi: "ĐỌC TIẾP", en: "READ MORE" },
  findOutMore: { vi: "Tìm hiểu thêm", en: "Find out more" },
  newsKicker: { vi: "Tin tức", en: "News" },
  inStock: { vi: "Còn hàng", en: "In stock" },
  outOfStock: { vi: "Hết hàng", en: "Out of stock" },
  applyNow: { vi: "Ứng tuyển ngay", en: "Apply now" },

  // Store page
  storeHeading: { vi: "Cửa hàng\nBún Quê Cô Nga", en: "Our Store\nBún Quê Cô Nga" },

  // Careers page
  careersCorner: { vi: "Góc tuyển dụng", en: "Careers Corner" },
  careersIntro: {
    vi: "Chúng tôi luôn trăn trở trong việc tìm kiếm những người đồng nghiệp chia sẻ chung đam mê. Nếu bạn đang tìm kiếm cho mình một công việc ổn định, hoặc có mong muốn được làm việc trong một môi trường chuyên nghiệp nhưng vẫn đầm ấm tình thương như gia đình, hoặc có khát vọng mang Bún Quê Cô Nga và nền văn hoá Việt Nam đi xa hơn nữa, chúng tôi xin đón chào!",
    en: "We're always looking for colleagues who share our passion. If you're looking for stable work, want to join a professional yet family-like environment, or dream of taking Bún Quê Cô Nga and Vietnamese food culture further, we'd love to welcome you!",
  },

  // Water puppet booking modal
  puppetModalTitle: { vi: "CÙNG TRẢI NGHIỆM", en: "COME EXPERIENCE" },
  puppetModalHighlight: { vi: "NGHỆ THUẬT DÂN GIAN", en: "VIETNAMESE FOLK ART" },

  // SEO meta descriptions
  homeDescription: {
    vi: "Bún Quê Cô Nga phục vụ bún mắm, bún nước lèo và bánh tráng cuốn - gỏi tại đường Bàu Cát 6, phường Tân Bình, TP.HCM. Bún tươi làm mỗi sáng, không phụ gia, không chất bảo quản.",
    en: "Bún Quê Cô Nga serves bún mắm, bún nước lèo, and bánh tráng cuốn - gỏi in Tân Bình, Ho Chi Minh City. Fresh bún made every morning, with no additives or preservatives.",
  },
  menuDescription: {
    vi: "Thực đơn Bún Quê Cô Nga: bún mắm, bún nước lèo, bánh tráng cuốn - gỏi và các món đặc sản miền Trung. Xem đầy đủ các món cùng giá và mô tả chi tiết.",
    en: "Bún Quê Cô Nga's menu: bún mắm, bún nước lèo, bánh tráng cuốn - gỏi, and other Central Vietnamese specialties. Browse every dish with prices and descriptions.",
  },
  storeDescription: {
    vi: "Bún Quê Cô Nga tại Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, phường Tân Bình, TP.HCM. Xem địa chỉ, giờ mở cửa và số điện thoại đặt bàn.",
    en: "Bún Quê Cô Nga is located at Lot 006, Bàu Cát 1 Apartments, Bàu Cát 6 street, Tân Bình Ward, Ho Chi Minh City. Find our address, opening hours, and phone number.",
  },
  newsDescription: {
    vi: "Tin tức và câu chuyện về bún, ẩm thực miền Trung và Bún Quê Cô Nga.",
    en: "News and stories about bún, Central Vietnamese cuisine, and Bún Quê Cô Nga.",
  },
  franchiseDescription: {
    vi: "Thông tin nhượng quyền thương hiệu Bún Quê Cô Nga.",
    en: "Franchise information for Bún Quê Cô Nga.",
  },
  customerProtectionDescription: {
    vi: "Chính sách bảo vệ khách hàng của Bún Quê Cô Nga.",
    en: "Bún Quê Cô Nga's customer protection policy.",
  },
} as const;

export type DictKey = keyof typeof dict;

export function t(locale: Locale, key: DictKey, vars?: Record<string, string | number>) {
  let text: string = dict[key][locale];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}
