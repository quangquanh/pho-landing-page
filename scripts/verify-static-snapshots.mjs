import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const pagesDirectory = path.join(root, "src/content/pages");
const detailsDirectory = path.join(root, "src/content/details");
const generatedDirectory = path.join(root, "src/generated/content");
const expectedSlugs = [
  "menu",
  "mua-roi-nuoc",
  "tuyen-dung",
  "cua-hang",
  "tin-tuc",
  "nhuong-quyen-dau-homemade",
  "chinh-sach-bao-ve-khach-hang",
  "chinh-sach-doi-tra",
  "tai-khoan",
  "gio-hang",
  "thanh-toan",
  "cam-on-dat-ban",
];

const manifest = JSON.parse(
  readFileSync(path.join(root, "src/content/static-pages.json"), "utf8"),
);
const actualSlugs = Object.keys(manifest).sort();
const missingRoutes = expectedSlugs.filter((slug) => !actualSlugs.includes(slug));
const unexpectedRoutes = actualSlugs.filter((slug) => !expectedSlugs.includes(slug));
const detailManifest = JSON.parse(
  readFileSync(path.join(root, "src/content/detail-pages.json"), "utf8"),
);
const expectedArticle = "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon";
const expectedProduct = "bun-dau-homemade-2";
const missingDetails = [
  expectedArticle in detailManifest.articles ? null : expectedArticle,
  expectedProduct in detailManifest.products ? null : expectedProduct,
].filter(Boolean);
const expectedGeneratedFiles = [
  "home.tsx",
  ...expectedSlugs.map((slug) => `page-${slug}.tsx`),
  `articles-${expectedArticle}.tsx`,
  `products-${expectedProduct}.tsx`,
  "index.ts",
];
const missingGeneratedFiles = expectedGeneratedFiles.filter(
  (file) => !existsSync(path.join(generatedDirectory, file)),
);

const htmlFiles = [
  path.join(root, "src/content/home-body.html"),
  ...readdirSync(pagesDirectory)
    .filter((file) => file.endsWith(".html"))
    .map((file) => path.join(pagesDirectory, file)),
  ...["articles", "products"].flatMap((kind) =>
    readdirSync(path.join(detailsDirectory, kind))
      .filter((file) => file.endsWith(".html"))
      .map((file) => path.join(detailsDirectory, kind, file)),
  ),
];

const assetUrls = new Set();
const oldSiteLinks = [];

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const oldLinks = html.match(/href=["']https?:\/\/(?:www\.)?dauhomemade\.vn\/[^"']*["']/gi) ?? [];
  oldSiteLinks.push(...oldLinks.map((link) => `${path.basename(file)}: ${link}`));

  for (const match of html.matchAll(/(?:src|href|poster)=["']([^"']+)["']/gi)) {
    if (match[1].startsWith("/apps/")) assetUrls.add(match[1]);
  }

  for (const match of html.matchAll(/srcset=["']([^"']+)["']/gi)) {
    for (const candidate of match[1].split(",")) {
      const url = candidate.trim().split(/\s+/)[0];
      if (url.startsWith("/apps/")) assetUrls.add(url);
    }
  }

  for (const match of html.matchAll(/url\(["']?(\/apps\/[^"')]+)["']?\)/gi)) {
    assetUrls.add(match[1]);
  }
}

const missingAssets = [];
for (const assetUrl of assetUrls) {
  const pathname = assetUrl.split(/[?#]/)[0];
  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    // Giữ nguyên URL nếu tên file chứa chuỗi percent không hợp lệ.
  }

  if (!existsSync(path.join(root, "public", decodedPath))) missingAssets.push(assetUrl);
}

if (
  missingRoutes.length ||
  unexpectedRoutes.length ||
  missingDetails.length ||
  missingGeneratedFiles.length ||
  oldSiteLinks.length ||
  missingAssets.length
) {
  if (missingRoutes.length) console.error("Thiếu route:", missingRoutes.join(", "));
  if (unexpectedRoutes.length) console.error("Route ngoài phạm vi:", unexpectedRoutes.join(", "));
  if (missingDetails.length) console.error("Thiếu page chi tiết mẫu:", missingDetails.join(", "));
  if (missingGeneratedFiles.length) {
    console.error("Thiếu React TSX đã sinh:\n", missingGeneratedFiles.join("\n"));
  }
  if (oldSiteLinks.length) console.error("Link còn trỏ site cũ:\n", oldSiteLinks.join("\n"));
  if (missingAssets.length) console.error("Asset local bị thiếu:\n", missingAssets.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Đã kiểm tra ${htmlFiles.length} trang HTML/TSX, ${actualSlugs.length + 1} route chính, 2 route chi tiết mẫu và ${assetUrls.size} asset local.`,
  );
}
