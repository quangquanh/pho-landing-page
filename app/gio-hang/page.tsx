import type { Metadata } from "next";
import { CartPageContent } from "@/components/commerce/cart-pages";
import SitePage from "@/components/site/site-page";
import { getStaticPage } from "@/src/site/page-config";

const page = getStaticPage("gio-hang");
export const metadata: Metadata = {
  title: page.title,
  alternates: { languages: { vi: "/gio-hang", en: "/en/gio-hang" } },
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <SitePage bodyClass={page.bodyClass}><CartPageContent /></SitePage>;
}
