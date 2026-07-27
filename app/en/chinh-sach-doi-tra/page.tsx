import type { Metadata } from "next";
import SitePageEn from "@/components/site/site-page-en";
import ChinhSachDoiTraContentEn from "@/components/site/chinh-sach-doi-tra-content-en";

export const metadata: Metadata = {
  title: "Return Policy | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/chinh-sach-doi-tra", en: "/en/chinh-sach-doi-tra" } },
};

export default function ReturnPolicyPageEn() {
  return (
    <SitePageEn bodyClass="wp-singular page-template-default page page-id-956 wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-no-js woocommerce-active">
      <ChinhSachDoiTraContentEn />
    </SitePageEn>
  );
}
