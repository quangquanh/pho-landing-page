import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/api/",
          "/tai-khoan",
          "/don-hang",
          "/gio-hang",
          "/thanh-toan",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
