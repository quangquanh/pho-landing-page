import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  title: "Franchise Bún Quê Cô Nga | Bún Quê Cô Nga",
  description: t("en", "franchiseDescription"),
  alternates: {
    canonical: "/en/nhuong-quyen-bun-que-co-nga",
    languages: { vi: "/nhuong-quyen-bun-que-co-nga", en: "/en/nhuong-quyen-bun-que-co-nga" },
  },
  openGraph: {
    type: "website",
    title: "Franchise Bún Quê Cô Nga | Bún Quê Cô Nga",
    description: t("en", "franchiseDescription"),
    url: "/en/nhuong-quyen-bun-que-co-nga",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};

export default function FranchisePageEn() {
  return <StaticContentPage slug="nhuong-quyen-bun-que-co-nga" locale="en" />;
}
