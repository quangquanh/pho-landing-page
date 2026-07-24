import type { MetadataRoute } from "next";
import { listArticles } from "@/src/server/repositories/articles";
import { listJobs } from "@/src/server/repositories/jobs";
import { listProducts } from "@/src/server/repositories/products";

const STATIC_ROUTES = [
  "",
  "menu",
  "mua-roi-nuoc",
  "tuyen-dung",
  "cua-hang",
  "tin-tuc",
  "nhuong-quyen-dau-homemade",
  "chinh-sach-bao-ve-khach-hang",
  "chinh-sach-doi-tra",
];

const ENGLISH_ROUTES = [
  "",
  "menu",
  "mua-roi-nuoc",
  "tuyen-dung",
  "cua-hang",
  "nhuong-quyen-dau-homemade",
  "chinh-sach-bao-ve-khach-hang",
  "chinh-sach-doi-tra",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002").replace(/\/$/, "");

  const [{ items: products }, { items: articles }, { items: jobs }] = await Promise.all([
    listProducts({ limit: 1000, offset: 0, published: true }),
    listArticles({ limit: 1000, offset: 0, published: true }),
    listJobs({ limit: 1000, offset: 0, published: true }),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => {
    const path = route ? `/${route}` : "";
    const hasEnglish = ENGLISH_ROUTES.includes(route);
    return {
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
      alternates: hasEnglish
        ? {
            languages: {
              vi: `${siteUrl}${path}`,
              en: `${siteUrl}/en${path}`,
            },
          }
        : undefined,
    };
  });

  const englishEntries: MetadataRoute.Sitemap = ENGLISH_ROUTES.map((route) => {
    const path = route ? `/${route}` : "";
    return {
      url: `${siteUrl}/en${path}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          vi: `${siteUrl}${path}`,
          en: `${siteUrl}/en${path}`,
        },
      },
    };
  });

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/san-pham/${product.slug}`,
    lastModified: product.updatedAt,
  }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/${article.slug}`,
    lastModified: article.updatedAt,
  }));

  const jobEntries: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: `${siteUrl}/tuyen-dung/${job.slug}`,
    lastModified: job.updatedAt,
  }));

  return [
    ...staticEntries,
    ...englishEntries,
    ...productEntries,
    ...articleEntries,
    ...jobEntries,
  ];
}
