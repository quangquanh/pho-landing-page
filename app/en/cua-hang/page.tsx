import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import StoreMapRuntime from "@/components/site/store-map-runtime";
import { listBranches } from "@/src/server/repositories/site";
import { translateBranch } from "@/src/i18n/en-content";

export const metadata: Metadata = {
  title: "Our Stores | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/cua-hang", en: "/en/cua-hang" } },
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
