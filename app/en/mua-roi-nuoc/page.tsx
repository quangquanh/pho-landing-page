import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";

export const metadata: Metadata = {
  title: "Water Puppet Show | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/mua-roi-nuoc", en: "/en/mua-roi-nuoc" } },
};

export default function WaterPuppetPageEn() {
  return <StaticContentPage slug="mua-roi-nuoc" locale="en" />;
}
