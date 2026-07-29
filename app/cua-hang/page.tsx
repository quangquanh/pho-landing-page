import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import StoreMapRuntime from "@/components/site/store-map-runtime";
import { getStaticPage } from "@/src/site/page-config";
import { listBranches } from "@/src/server/repositories/site";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  title: getStaticPage("cua-hang").title,
  description: t("vi", "storeDescription"),
  alternates: { canonical: "/cua-hang", languages: { vi: "/cua-hang", en: "/en/cua-hang" } },
  openGraph: {
    type: "website",
    title: getStaticPage("cua-hang").title,
    description: t("vi", "storeDescription"),
    url: "/cua-hang",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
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
