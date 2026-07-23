import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";

export const metadata: Metadata = {
  title: getStaticPage("nhuong-quyen-dau-homemade").title,
};

export default function FranchisePage() {
  return <StaticContentPage slug="nhuong-quyen-dau-homemade" />;
}
