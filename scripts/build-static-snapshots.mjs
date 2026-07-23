import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const staticSlugs = [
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

const localRoutes = ["", ...staticSlugs];
const detailPages = {
  articles: [
    {
      slug: "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon",
      remotePath: "dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon",
      localPath: "/dau-42-nguyen-truong-to-khong-gian-ha-noi-heritage-giua-long-sai-gon/",
    },
  ],
  products: [
    {
      slug: "bun-dau-homemade-2",
      remotePath: "san-pham/bun-dau-homemade-2",
      localPath: "/san-pham/bun-dau-homemade-2/",
    },
  ],
};

const linkedDetailRoutes = [
  ...detailPages.articles,
  ...detailPages.products,
  {
    remotePath: "san-pham/cha-muc",
    localPath: "/san-pham/cha-muc/",
  },
  {
    remotePath: "san-pham/bun-dau-homemade-1",
    localPath: "/san-pham/bun-dau-homemade-1/",
  },
  {
    remotePath: "nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi",
    localPath: "/nha-moi-42-nguyen-truong-to-moi-ca-nha-ghe-choi/",
  },
  {
    remotePath: "quay-nong-ha-noi-mon-ngon-moi-nha-dau",
    localPath: "/quay-nong-ha-noi-mon-ngon-moi-nha-dau/",
  },
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function decodeTitle(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_match, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&#([0-9]+);/g, (_match, code) => String.fromCodePoint(Number.parseInt(code, 10)))
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#039;", "'");
}

function cleanDocument(documentHtml, currentSlug, currentPath = currentSlug ? `/${currentSlug}/` : "/") {
  const bodyMatch = documentHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyClass = documentHtml.match(/<body[^>]*class="([^"]*)"/i)?.[1] ?? "";
  const title = decodeTitle(
    documentHtml.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "Đậu Homemade",
  );

  if (!bodyMatch) throw new Error(`Không tìm thấy <body> của trang ${currentSlug || "home"}.`);

  let bodyHtml = bodyMatch[1]
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, "")
    .replace(/<div class="bg_ddirty">[\s\S]*?<\/div>/gi, "")
    .replace(/\sdata-magnify-src="https:\/\/dauhomemade\.vn[^"]*"/g, "")
    .replace(/https?:\/\/(?:www\.)?dauhomemade\.vn\/apps\//gi, "/apps/")
    .replace(/((?:src|href|poster)=['"])(?:\.\.\/)*apps\//gi, "$1/apps/")
    .replace(/(url\(['"]?)(?:\.\.\/)*apps\//gi, "$1/apps/")
    .replace(/(^|[\s,(='"])(?:\.\.\/)*apps\//g, "$1/apps/");

  for (const slug of localRoutes) {
    const localPath = slug ? `/${slug}/` : "/";
    const escapedSlug = escapeRegExp(slug);

    if (slug) {
      bodyHtml = bodyHtml
        .replaceAll(`https://dauhomemade.vn/${slug}/`, localPath)
        .replace(new RegExp(`href=["'](?:\\.\\.\\/)*${escapedSlug}\\/index\\.html["']`, "gi"), `href="${localPath}"`);
    }
  }

  for (const slug of staticSlugs) {
    const escapedSlug = escapeRegExp(slug);
    bodyHtml = bodyHtml.replace(
      new RegExp(`href=(["'])https?:\\/\\/(?:www\\.)?dauhomemade\\.vn\\/${escapedSlug}\\/?([^"']*)\\1`, "gi"),
      (_match, quote, suffix) => `href=${quote}/${slug}/${suffix}${quote}`,
    );
  }

  for (const detail of linkedDetailRoutes) {
    const escapedPath = escapeRegExp(detail.remotePath);
    bodyHtml = bodyHtml.replace(
      new RegExp(`href=(["'])https?:\\/\\/(?:www\\.)?dauhomemade\\.vn\\/${escapedPath}\\/?([^"']*)\\1`, "gi"),
      (_match, quote, suffix) => `href=${quote}${detail.localPath}${suffix}${quote}`,
    );
  }

  bodyHtml = bodyHtml
    .replace(
      /href=(["'])https?:\/\/(?:www\.)?dauhomemade\.vn\/en(?:\/|[?#])[^"']*\1/gi,
      'href="javascript:;" data-clone-backend-pending="true"',
    )
    .replace(
      /href=(["'])https?:\/\/(?:www\.)?dauhomemade\.vn\/(?:san-pham|danh-muc-sp)\/[^"']*\1/gi,
      'href="/menu/"',
    )
    .replace(
      /href=(["'])https?:\/\/(?:www\.)?dauhomemade\.vn\/(?!en(?:\/|[?#]|$))[^"']+\1/gi,
      'href="/tin-tuc/"',
    );

  bodyHtml = bodyHtml
    .replace(/href=["']https:\/\/dauhomemade\.vn\/?["']/gi, 'href="/"')
    .replace(/href=["'](?:\.\.\/)+index\.html["']/gi, 'href="/"')
    .replace(/href=["']index\.html["']/gi, `href="${currentPath}"`)
    .replace(/action=["']index\.html(#[^"']*)?["']/gi, `action="${currentPath}$1"`)
    .trim();

  return { bodyHtml, bodyClass, title };
}

const pagesDirectory = path.join(root, "src/content/pages");
const articleDirectory = path.join(root, "src/content/details/articles");
const productDirectory = path.join(root, "src/content/details/products");
await mkdir(pagesDirectory, { recursive: true });
await mkdir(articleDirectory, { recursive: true });
await mkdir(productDirectory, { recursive: true });

const homeSource = await readFile(path.join(root, "reference-site/raw/index.html"), "utf8");
const home = cleanDocument(homeSource, "");
await writeFile(path.join(root, "src/content/home-body.html"), home.bodyHtml, "utf8");

const pageManifest = {};

for (const slug of staticSlugs) {
  const source = await readFile(path.join(root, `reference-site/raw/${slug}/index.html`), "utf8");
  const page = cleanDocument(source, slug);
  await writeFile(path.join(pagesDirectory, `${slug}.html`), page.bodyHtml, "utf8");
  pageManifest[slug] = { title: page.title, bodyClass: page.bodyClass };
}

await writeFile(
  path.join(root, "src/content/static-pages.json"),
  `${JSON.stringify(pageManifest, null, 2)}\n`,
  "utf8",
);

const detailManifest = { articles: {}, products: {} };

for (const [kind, details] of Object.entries(detailPages)) {
  for (const detail of details) {
    const source = await readFile(
      path.join(root, `reference-site/raw/details/${kind}/${detail.slug}/index.html`),
      "utf8",
    );
    const page = cleanDocument(source, detail.slug, detail.localPath);
    const outputDirectory = kind === "articles" ? articleDirectory : productDirectory;
    await writeFile(path.join(outputDirectory, `${detail.slug}.html`), page.bodyHtml, "utf8");
    detailManifest[kind][detail.slug] = {
      title: page.title,
      bodyClass: page.bodyClass,
      path: detail.localPath,
    };
  }
}

await writeFile(
  path.join(root, "src/content/detail-pages.json"),
  `${JSON.stringify(detailManifest, null, 2)}\n`,
  "utf8",
);

console.log(
  `Đã tạo trang chủ, ${staticSlugs.length} page cấp 1 và ${detailPages.articles.length + detailPages.products.length} page chi tiết mẫu.`,
);
