import type { Metadata } from "next";
import { CheckoutPageContent } from "@/components/commerce/cart-pages";
import SitePage from "@/components/site/site-page";
import { getStaticPage } from "@/src/site/page-config";

const page = getStaticPage("thanh-toan");
export const metadata: Metadata = {
  title: "Checkout | Bún Quê Cô Nga",
  alternates: { languages: { vi: "/thanh-toan", en: "/en/thanh-toan" } },
  robots: { index: false, follow: false },
};

export default function CheckoutPageEn() {
  return (
    <SitePage bodyClass={page.bodyClass} locale="en">
      <CheckoutPageContent />
    </SitePage>
  );
}
