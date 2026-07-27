import type { Metadata } from "next";
import CuaHangContentEn from "@/components/site/cua-hang-content-en";
import SitePageEn from "@/components/site/site-page-en";
import StoreMapRuntimeEn from "@/components/site/store-map-runtime-en";
import { listBranches } from "@/src/server/repositories/site";

export const metadata: Metadata = {
  title: "Our Stores | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/cua-hang", en: "/en/cua-hang" } },
};

const BODY_CLASS =
  "wp-singular page-template page-template-page-cua-hang page-template-page-cua-hang-php page page-id-12 wp-custom-logo wp-theme-bundau wp-child-theme-bundau-child theme-bundau woocommerce-no-js woocommerce-active";

export default async function StoresPageEn() {
  const branches = await listBranches({ published: true });
  const jsonLd = branches.map((branch) => ({
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: `Bún Quê Cô Nga - ${branch.name}`,
    address: { "@type": "PostalAddress", streetAddress: branch.address },
    telephone: branch.phone || undefined,
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.latitude,
      longitude: branch.longitude,
    },
    openingHours: `Mo-Su ${branch.openingTime}-${branch.closingTime}`,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SitePageEn bodyClass={BODY_CLASS}>
        <CuaHangContentEn />
      </SitePageEn>
      <StoreMapRuntimeEn branches={branches} />
    </>
  );
}
