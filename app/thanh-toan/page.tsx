import type { Metadata } from "next";
import { CheckoutPageContent } from "@/components/commerce/cart-pages";
import SitePage from "@/components/site/site-page";
import { getStaticPage } from "@/src/site/page-config";

const page = getStaticPage("thanh-toan");
export const metadata: Metadata = {
  title: page.title,
  alternates: { languages: { vi: "/thanh-toan", en: "/en/thanh-toan" } },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <SitePage bodyClass={page.bodyClass}><CheckoutPageContent /></SitePage>;
}
