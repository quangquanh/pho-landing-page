import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";

export const metadata: Metadata = {
  title: getStaticPage("chinh-sach-bao-ve-khach-hang").title,
  alternates: {
    languages: { vi: "/chinh-sach-bao-ve-khach-hang", en: "/en/chinh-sach-bao-ve-khach-hang" },
  },
};

export default function CustomerProtectionPage() {
  return <StaticContentPage slug="chinh-sach-bao-ve-khach-hang" />;
}
