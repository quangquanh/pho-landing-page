import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";

export const metadata: Metadata = { title: getStaticPage("cua-hang").title };

export default function StoresPage() {
  return <StaticContentPage slug="cua-hang" />;
}
