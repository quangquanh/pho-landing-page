import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./clone-overrides.css";
import "./thoi-bao-theme.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002",
  ),
  title: "Bún Quê Cô Nga | Bún mắm, bún nước lèo, bánh tráng cuốn - gỏi",
  description:
    "Bún Quê Cô Nga phục vụ bún mắm, bún nước lèo và bánh tráng cuốn - gỏi tại Lô 006, Chung cư Bàu Cát 1, đường Bàu Cát 6, phường Tân Bình, TP.HCM. Bún tươi làm mỗi sáng, không phụ gia, không chất bảo quản.",
  icons: { icon: "/favicon.png" },
  twitter: { card: "summary_large_image" },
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
