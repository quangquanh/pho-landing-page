import type { Metadata } from "next";
import SitePageEn from "@/components/site/site-page-en";
import MuaRoiNuocContentEn from "@/components/site/mua-roi-nuoc-content-en";

export const metadata: Metadata = {
  title: "Water Puppet Show | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/mua-roi-nuoc", en: "/en/mua-roi-nuoc" } },
};

const BODY_CLASS =
  "wp-singular page-template page-template-page-mua-roi-nuoc page-template-page-mua-roi-nuoc-php page page-id-17 wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child page_puppet_style theme-bundau woocommerce-no-js woocommerce-active";

export default function WaterPuppetPageEn() {
  return (
    <SitePageEn bodyClass={BODY_CLASS}>
      <MuaRoiNuocContentEn />
    </SitePageEn>
  );
}
