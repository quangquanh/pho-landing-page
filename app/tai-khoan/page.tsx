import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";

export const metadata: Metadata = { title: getStaticPage("tai-khoan").title };

export default function AccountPage() {
  return <StaticContentPage slug="tai-khoan" />;
}
