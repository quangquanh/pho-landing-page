import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";

export const metadata: Metadata = { title: getStaticPage("chinh-sach-doi-tra").title };

export default function ReturnPolicyPage() {
  return <StaticContentPage slug="chinh-sach-doi-tra" />;
}
