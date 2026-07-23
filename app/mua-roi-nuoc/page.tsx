import type { Metadata } from "next";
import StaticContentPage from "@/components/site/static-content-page";
import { getStaticPage } from "@/src/site/page-config";

export const metadata: Metadata = { title: getStaticPage("mua-roi-nuoc").title };

export default function WaterPuppetPage() {
  return <StaticContentPage slug="mua-roi-nuoc" />;
}
