import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";

export const metadata: Metadata = {
  title: "Franchise Bún Quê Cô Nga | Bún Quê Cô Nga",
  alternates: {
    languages: { vi: "/nhuong-quyen-dau-homemade", en: "/en/nhuong-quyen-dau-homemade" },
  },
};

export default function FranchisePageEn() {
  return <StaticContentPage slug="nhuong-quyen-dau-homemade" locale="en" />;
}
