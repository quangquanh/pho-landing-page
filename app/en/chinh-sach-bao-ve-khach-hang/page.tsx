import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  title: "Customer Protection Policy | Bún Quê Cô Nga",
  description: t("en", "customerProtectionDescription"),
  alternates: {
    canonical: "/en/chinh-sach-bao-ve-khach-hang",
    languages: { vi: "/chinh-sach-bao-ve-khach-hang", en: "/en/chinh-sach-bao-ve-khach-hang" },
  },
  openGraph: {
    type: "website",
    title: "Customer Protection Policy | Bún Quê Cô Nga",
    description: t("en", "customerProtectionDescription"),
    url: "/en/chinh-sach-bao-ve-khach-hang",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};

export default function CustomerProtectionPageEn() {
  return <StaticContentPage slug="chinh-sach-bao-ve-khach-hang" locale="en" />;
}
