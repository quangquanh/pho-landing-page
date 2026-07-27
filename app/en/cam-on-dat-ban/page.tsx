import type { Metadata } from "next";
import SitePageEn from "@/components/site/site-page-en";
import CamOnDatBanContentEn from "@/components/site/cam-on-dat-ban-content-en";

export const metadata: Metadata = {
  title: "Thank You | Bún Quê Cô Nga",
  robots: { index: false, follow: false },
};

export default function ReservationSuccessPageEn() {
  return (
    <SitePageEn bodyClass="wp-singular page-template-default page page-id-770 wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-no-js woocommerce-active">
      <CamOnDatBanContentEn />
    </SitePageEn>
  );
}
