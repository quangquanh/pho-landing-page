import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./clone-overrides.css";
import "./thoi-bao-theme.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002",
  ),
  title: "Bún Quê Cô Nga | Bún Đậu Mắm Tôm",
  description:
    "Giao diện trang chủ Bún Quê Cô Nga được dựng lại bằng Next.js từ bản tham chiếu công khai.",
  icons: { icon: "/apps/uploads/2020/01/cropped-favicon.jpg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* CSS snapshot được phục vụ tĩnh để giữ nguyên các URL font/ảnh tương đối. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link
          rel="stylesheet"
          href="/apps/cache/autoptimize/css/autoptimize_04ae941eb073dfbb869ea6bfa6496d58.css"
        />
      </head>
      <body
        suppressHydrationWarning
        className="home wp-singular page-template page-template-front-page page-template-front-page-php page page-id-6 wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-js woocommerce-active"
      >
        {children}
      </body>
    </html>
  );
}
