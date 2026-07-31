import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";

export const metadata: Metadata = {
  title: getStaticPage("cam-on-dat-ban").title,
  robots: { index: false, follow: false },
};

export default function ReservationSuccessPage() {
  return <StaticContentPage slug="cam-on-dat-ban" />;
}
