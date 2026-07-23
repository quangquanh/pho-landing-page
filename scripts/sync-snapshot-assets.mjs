import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const htmlFiles = [
  path.join(root, "src/content/home-body.html"),
  ...readdirSync(path.join(root, "src/content/pages")).map((file) =>
    path.join(root, "src/content/pages", file),
  ),
  ...["articles", "products"].flatMap((kind) =>
    readdirSync(path.join(root, "src/content/details", kind)).map((file) =>
      path.join(root, "src/content/details", kind, file),
    ),
  ),
].filter((file) => file.endsWith(".html"));

const assetUrls = new Set();

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");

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

const missingAssets = [...assetUrls].filter((assetUrl) => {
  const pathname = assetUrl.split(/[?#]/)[0];
  return !existsSync(path.join(root, "public", decodeURIComponent(pathname)));
});

async function downloadAsset(assetUrl) {
  const pathname = decodeURIComponent(assetUrl.split(/[?#]/)[0]);
  const response = await fetch(new URL(assetUrl, "https://dauhomemade.vn"));
  if (!response.ok) throw new Error(`${response.status} ${assetUrl}`);

  const data = Buffer.from(await response.arrayBuffer());
  const destinations = [
    path.join(root, "public", pathname),
    path.join(root, "reference-site/raw", pathname),
  ];

  for (const destination of destinations) {
    mkdirSync(path.dirname(destination), { recursive: true });
    writeFileSync(destination, data);
  }
}

for (let index = 0; index < missingAssets.length; index += 6) {
  const batch = missingAssets.slice(index, index + 6);
  await Promise.all(batch.map(downloadAsset));
  console.log(`Đã tải ${Math.min(index + batch.length, missingAssets.length)}/${missingAssets.length} asset.`);
}

console.log(
  missingAssets.length
    ? `Đã đồng bộ ${missingAssets.length} asset còn thiếu.`
    : "Không có asset nào bị thiếu.",
);
