# Đậu Homemade — Next.js TSX frontend clone

Bản dựng frontend các trang công khai của `dauhomemade.vn` bằng Next.js 16. Nội dung và tài nguyên công khai của trang gốc được lưu cục bộ để đối chiếu và để giao diện chạy độc lập với website gốc.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở [http://localhost:3002](http://localhost:3002).

Trang quản trị: [http://localhost:3002/admin](http://localhost:3002/admin). Đăng nhập bằng
tài khoản có `role=admin` (mặc định seed sẵn `ADMIN_SEED_EMAIL`/`ADMIN_SEED_PASSWORD` trong
`.env.example`, đăng nhập tại `/admin/login`).

Khởi tạo SQLite, chạy migration và seed dữ liệu mẫu:

```bash
cp .env.example .env
npm run db:setup
```

Mở Prisma Studio (script tự dùng Node.js tương thích với SQLite):

```bash
npm run db:studio
```

Khi chạy production, đổi `ADMIN_SEED_EMAIL`/`ADMIN_SEED_PASSWORD` trong `.env` trước khi seed,
hoặc cập nhật mật khẩu quản trị trực tiếp trong CSDL sau khi seed.

Kiểm tra bản production:

```bash
npm run lint
npm run build
npm start
```

## Cấu trúc chính

- `app/`: App Router với route riêng cho từng trang; `[slug]` chỉ còn dùng cho bài viết chi tiết.
- `components/site/site-page.tsx`: shell dùng chung nối App Router với giao diện được bảo toàn từ website gốc.
- `components/site/`: runtime client được chia nhỏ theo trách nhiệm: body class, menu/modal, active navigation, kính lúp và hiệu ứng cuộn.
- `components/backend-content.tsx`: các khối sản phẩm, bài viết và tuyển dụng render từ Prisma.
- `components/backend-detail.tsx`: template chi tiết động cho sản phẩm, bài viết và tuyển dụng lấy từ database.
- `src/client/api.ts`: HTTP client typed dùng cho các thao tác từ trình duyệt.
- `src/generated/content/site-chrome.tsx`: header, footer, modal và menu nổi dùng chung, chỉ sinh một lần.
- `src/generated/content/`: React TSX chỉ chứa phần nội dung riêng của từng route.
- `src/content/`: snapshot HTML đã lọc tracking/script WordPress, chỉ dùng làm nguồn sinh mã và đối chiếu giao diện.
- `src/content/static-pages.json`: tiêu đề và body class gốc của từng route.
- `src/site/page-config.ts`: lớp truy cập cấu hình trang có type.
- `public/apps/`: ảnh, video, font và CSS gốc được phục vụ hoàn toàn tại local.
- `reference-site/raw/`: bản tải tham chiếu chưa chỉnh sửa.
- `scripts/build-static-snapshots.mjs`: tạo lại toàn bộ HTML sạch từ bản tham chiếu.
- `scripts/generate-tsx-snapshots.mjs`: chuyển các snapshot sạch thành React Server Components `.tsx`.
- `prisma/schema.prisma`: schema ORM cho nội dung rich HTML, metadata SEO, media, đặt bàn, múa rối, giỏ hàng và đơn hàng.
- `prisma/migrations/`: migration SQLite có đánh version.
- `prisma/seed.ts`: seed 8 danh mục món, 14 sản phẩm, 13 bài viết và 8 tin tuyển dụng từ dữ liệu trang tham chiếu.
- `src/server/`: Prisma Client, repository, validation và tiện ích API.
- `app/api/`: Route Handlers cho backend JSON và upload ảnh.
- `data/dau-homemade.sqlite`: database local được tạo bởi `npm run db:setup` và không commit vào Git.

Tạo lại snapshot sau khi cập nhật dữ liệu tham chiếu:

```bash
npm run snapshot:static
npm run generate:tsx
npm run verify:snapshots
```

`snapshot:static` tự chạy lại cả bước sinh TSX. Có thể chạy riêng `generate:tsx` khi chỉ sửa snapshot đã chuẩn hóa. Lệnh kiểm tra xác nhận đủ 13 route chính, 2 route chi tiết mẫu, không còn link điều hướng nội bộ về website cũ và mọi asset được tham chiếu đều tồn tại trong `public/apps`.

## Trạng thái hiện tại

- Runtime không còn đọc file HTML hoặc dùng `dangerouslySetInnerHTML`; toàn bộ nội dung được render bằng TSX.
- Header/footer/overlay không còn bị lặp trong từng snapshot; tổng mã TSX sinh tự động đã giảm từ khoảng 29.800 xuống còn khoảng 8.700 dòng.
- Menu, danh mục món, tin tức và tuyển dụng là các route App Router độc lập, lấy dữ liệu qua repository phía server.
- Trang chủ desktop và mobile đã được dựng, gồm kính lúp cho các ảnh nội dung/sản phẩm và hiệu ứng hiện dần ở phần mẹt bún đậu.
- Đã prerender 12 route page cấp 1: `/menu`, `/mua-roi-nuoc`, `/tuyen-dung`, `/cua-hang`, `/tin-tuc`, `/nhuong-quyen-dau-homemade`, `/chinh-sach-bao-ve-khach-hang`, `/chinh-sach-doi-tra`, `/tai-khoan`, `/gio-hang`, `/thanh-toan`, `/cam-on-dat-ban`.
- Cùng với `/`, bản clone hiện có đủ 13 trang chính cùng trang chi tiết động cho bài viết, sản phẩm và tuyển dụng.
- CSS, font, video, logo, ảnh món ăn và icon của các route trên được phục vụ từ local.
- Backend dùng Prisma ORM 7 với SQLite/libSQL adapter; có migration và seed chạy lặp lại an toàn.
- `/menu`, `/tin-tuc` và `/tuyen-dung` lấy dữ liệu Prisma trực tiếp trong React Server Components; nội dung vẫn có trong HTML ban đầu để giữ SEO.
- Toàn bộ 14 sản phẩm, 13 bài viết và 8 tin tuyển dụng có trang chi tiết theo slug.
- `/admin/articles/new` và `/admin/articles/:slug` cung cấp trình soạn thảo WYSIWYG kiểu WordPress với heading, font, cỡ chữ, màu, căn lề, danh sách, liên kết và ảnh.
- Ảnh được paste hoặc kéo thả vào trình soạn thảo sẽ upload qua `/api/uploads` rồi chèn đúng vị trí con trỏ.
- Nội dung được lưu thành rich HTML trong `Article.content`; backend loại script, event handler và thuộc tính nguy hiểm nhưng giữ các định dạng được cho phép.
- Trang bài viết sinh SSR đầy đủ với canonical, robots, Open Graph Article và JSON-LD; cấu hình domain bằng `NEXT_PUBLIC_SITE_URL`.
- API danh mục món, sản phẩm, bài viết và tuyển dụng hỗ trợ đọc, tạo, sửa và xóa; sản phẩm có thể lọc theo slug danh mục.
- Mỗi thao tác ghi dữ liệu tự làm mới cache trang tương ứng bằng `revalidatePath`.
- API upload nhận JPEG, PNG, WebP, GIF hoặc AVIF tối đa 8 MB, lưu trong `public/uploads` và ghi metadata vào database.
- API đặt bàn nhận yêu cầu công khai; danh sách, đổi trạng thái và xóa yêu cầu cần khóa quản trị.
- Hai form đặt bàn gọi trực tiếp `POST /api/reservations`, có validation, trạng thái đang gửi, thông báo lỗi và mã yêu cầu thành công.
- Form đăng ký múa rối gọi API riêng và được quản lý độc lập với đặt bàn.
- Giỏ hàng dùng cookie HttpOnly ẩn danh, lưu SQLite; checkout tạo đơn hàng và chi tiết món trong một transaction.
- `/admin` là bảng điều hành chung cho sản phẩm/danh mục, bài viết, tuyển dụng,
  thư viện ảnh, chi nhánh, menu, cấu hình, đặt bàn, múa rối, đơn hàng, tồn kho
  và mã giảm giá.
- Đặt bàn được kiểm tra theo giờ mở cửa, bước khung giờ và sức chứa từng chi
  nhánh; endpoint availability trả số chỗ còn lại cho từng khung.
- Checkout hỗ trợ giao tận nơi hoặc tự nhận, phí giao hàng, ngưỡng miễn phí,
  mã giảm giá phần trăm/số tiền và kiểm soát tồn kho trong transaction.
- Khi hủy/xóa đơn, tồn kho được hoàn lại; khách có thể tra cứu trạng thái tại
  `/don-hang/:orderNumber` bằng mã đơn và số điện thoại.
- Theo yêu cầu hiện tại, chưa tích hợp cổng thanh toán, SMS hoặc email.

## Backend API

Các API đọc công khai:

- `GET /api/health`
- `GET /api/product-categories`
- `GET /api/product-categories/:slug`
- `GET /api/products?page=1&limit=20&q=&category=bun-dau-mam-tom&featured=true`
- `GET /api/products/:slug`
- `GET /api/articles?page=1&limit=20&q=`
- `GET /api/articles/:slug`
- `GET /api/jobs?page=1&limit=20&q=`
- `GET /api/jobs/:slug`
- `POST /api/reservations`
- `GET /api/reservations/availability?branch=:slug&date=YYYY-MM-DD`
- `POST /api/puppet-bookings`
- `GET|POST|DELETE /api/cart`
- `PATCH|DELETE /api/cart/:itemId`
- `POST /api/orders`
- `POST /api/checkout/quote`
- `GET /api/orders/track?orderNumber=&phone=`

Các API quản trị yêu cầu đăng nhập bằng tài khoản `role=admin` (cookie phiên
`dau_customer_session` lấy từ `POST /api/auth/login`):

- `POST /api/products`, `PATCH|DELETE /api/products/:slug`
- `POST /api/product-categories`, `PATCH|DELETE /api/product-categories/:slug`
- `POST /api/articles`, `PATCH|DELETE /api/articles/:slug`
- `POST /api/jobs`, `PATCH|DELETE /api/jobs/:slug`
- `GET|POST /api/uploads`, `DELETE /api/uploads/:id`
- `GET /api/reservations`, `PATCH|DELETE /api/reservations/:id`
- `GET /api/puppet-bookings`, `PATCH|DELETE /api/puppet-bookings/:id`
- `GET /api/orders`, `PATCH|DELETE /api/orders/:id`
- `GET|POST /api/coupons`, `PATCH|DELETE /api/coupons/:id`
- `GET /api/admin/summary`
- CRUD `/api/branches`, `/api/navigation` và `PATCH /api/site-settings`

Ví dụ upload ảnh (sau khi đăng nhập, dùng cookie `dau_customer_session`):

```bash
curl -X POST http://localhost:3002/api/uploads \
  -b "dau_customer_session=$SESSION_TOKEN" \
  -F "file=@./photo.jpg" \
  -F "altText=Mẹt bún đậu đặc biệt"
```
