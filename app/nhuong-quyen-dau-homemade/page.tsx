import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  title: getStaticPage("nhuong-quyen-dau-homemade").title,
  description: t("vi", "franchiseDescription"),
  alternates: {
    canonical: "/nhuong-quyen-dau-homemade",
    languages: { vi: "/nhuong-quyen-dau-homemade", en: "/en/nhuong-quyen-dau-homemade" },
  },
  openGraph: {
    type: "website",
    title: getStaticPage("nhuong-quyen-dau-homemade").title,
    description: t("vi", "franchiseDescription"),
    url: "/nhuong-quyen-dau-homemade",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};

export default function FranchisePage() {
  return <StaticContentPage slug="nhuong-quyen-dau-homemade" />;
}
