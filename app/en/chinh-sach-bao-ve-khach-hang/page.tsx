import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";

export const metadata: Metadata = {
  title: "Customer Protection Policy | Bún Quê Cô Nga",
  alternates: {
    languages: { vi: "/chinh-sach-bao-ve-khach-hang", en: "/en/chinh-sach-bao-ve-khach-hang" },
  },
};

export default function CustomerProtectionPageEn() {
  return <StaticContentPage slug="chinh-sach-bao-ve-khach-hang" locale="en" />;
}
