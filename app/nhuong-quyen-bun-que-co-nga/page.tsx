import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  title: getStaticPage("nhuong-quyen-bun-que-co-nga").title,
  description: t("vi", "franchiseDescription"),
  alternates: {
    canonical: "/nhuong-quyen-bun-que-co-nga",
    languages: { vi: "/nhuong-quyen-bun-que-co-nga", en: "/en/nhuong-quyen-bun-que-co-nga" },
  },
  openGraph: {
    type: "website",
    title: getStaticPage("nhuong-quyen-bun-que-co-nga").title,
    description: t("vi", "franchiseDescription"),
    url: "/nhuong-quyen-bun-que-co-nga",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};

export default function FranchisePage() {
  return <StaticContentPage slug="nhuong-quyen-bun-que-co-nga" />;
}
