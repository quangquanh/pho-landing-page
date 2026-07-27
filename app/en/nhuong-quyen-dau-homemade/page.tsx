import type { Metadata } from "next";
import SitePageEn from "@/components/site/site-page-en";
import NhuongQuyenContentEn from "@/components/site/nhuong-quyen-content-en";

export const metadata: Metadata = {
  title: "Franchise Bún Quê Cô Nga | Bún Quê Cô Nga",
  alternates: {
    languages: { vi: "/nhuong-quyen-dau-homemade", en: "/en/nhuong-quyen-dau-homemade" },
  },
};

const BODY_CLASS =
  "wp-singular page-template-default page page-id-67763 wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-no-js woocommerce-active";

export default function FranchisePageEn() {
  return (
    <SitePageEn bodyClass={BODY_CLASS}>
      <NhuongQuyenContentEn />
    </SitePageEn>
  );
}
