import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";

export const metadata: Metadata = {
  title: "Return Policy | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/chinh-sach-doi-tra", en: "/en/chinh-sach-doi-tra" } },
};

export default function ReturnPolicyPageEn() {
  return <StaticContentPage slug="chinh-sach-doi-tra" locale="en" />;
}
