import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import StoreMapRuntime from "@/components/site/store-map-runtime";
import { listBranches } from "@/src/server/repositories/site";
import { translateBranch } from "@/src/i18n/en-content";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  title: "Our Stores | Bún Quê Cô Nga",
  description: t("en", "storeDescription"),
  alternates: { canonical: "/en/cua-hang", languages: { vi: "/cua-hang", en: "/en/cua-hang" } },
  openGraph: {
    type: "website",
    title: "Our Stores | Bún Quê Cô Nga",
    description: t("en", "storeDescription"),
    url: "/en/cua-hang",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};

export default async function StoresPageEn() {
  const branchesVi = await listBranches({ published: true });
  const branches = branchesVi.map((branch) => translateBranch(branch, "en"));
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
      <StaticContentPage slug="cua-hang" locale="en" />
      <StoreMapRuntime branches={branches} locale="en" />
    </>
  );
}
