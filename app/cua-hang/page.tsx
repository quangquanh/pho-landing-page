import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import StoreMapRuntime from "@/components/site/store-map-runtime";
import { getStaticPage } from "@/src/site/page-config";
import { listBranches } from "@/src/server/repositories/site";

export const metadata: Metadata = {
  title: getStaticPage("cua-hang").title,
  alternates: { languages: { vi: "/cua-hang", en: "/en/cua-hang" } },
};

export default async function StoresPage() {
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
      <StaticContentPage slug="cua-hang" />
      <StoreMapRuntime branches={branches} />
    </>
  );
}
