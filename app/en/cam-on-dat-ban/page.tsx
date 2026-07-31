import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";

export const metadata: Metadata = {
  title: "Thank You | Bún Quê Cô Nga",
  robots: { index: false, follow: false },
};

export default function ReservationSuccessPageEn() {
  return <StaticContentPage slug="cam-on-dat-ban" locale="en" />;
}
