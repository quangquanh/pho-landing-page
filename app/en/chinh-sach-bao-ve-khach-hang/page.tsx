import type { Metadata } from "next";
import SitePageEn from "@/components/site/site-page-en";
import ChinhSachBaoVeKhachHangContentEn from "@/components/site/chinh-sach-bao-ve-khach-hang-content-en";

export const metadata: Metadata = {
  title: "Customer Protection Policy | Bún Quê Cô Nga",
  alternates: {
    languages: { vi: "/chinh-sach-bao-ve-khach-hang", en: "/en/chinh-sach-bao-ve-khach-hang" },
  },
};

export default function CustomerProtectionPageEn() {
  return (
    <SitePageEn bodyClass="wp-singular page-template-default page page-id-1111 wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-no-js woocommerce-active">
      <ChinhSachBaoVeKhachHangContentEn />
    </SitePageEn>
  );
}
