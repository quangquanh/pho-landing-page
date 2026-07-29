import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";
import { t } from "@/src/i18n/dictionary";

export const metadata: Metadata = {
  title: getStaticPage("chinh-sach-bao-ve-khach-hang").title,
  description: t("vi", "customerProtectionDescription"),
  alternates: {
    canonical: "/chinh-sach-bao-ve-khach-hang",
    languages: { vi: "/chinh-sach-bao-ve-khach-hang", en: "/en/chinh-sach-bao-ve-khach-hang" },
  },
  openGraph: {
    type: "website",
    title: getStaticPage("chinh-sach-bao-ve-khach-hang").title,
    description: t("vi", "customerProtectionDescription"),
    url: "/chinh-sach-bao-ve-khach-hang",
    images: [{ url: "/og-default.jpg", alt: "Bún Quê Cô Nga" }],
  },
};

export default function CustomerProtectionPage() {
  return <StaticContentPage slug="chinh-sach-bao-ve-khach-hang" />;
}
