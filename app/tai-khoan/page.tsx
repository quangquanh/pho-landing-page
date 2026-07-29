import type { Metadata } from "next";
import AccountPageContent from "@/components/account/account-page";
import SitePage from "@/components/site/site-page";
import { getStaticPage } from "@/src/site/page-config";
import { getCurrentCustomer } from "@/src/server/auth/customer-session";

export const metadata: Metadata = {
  title: getStaticPage("tai-khoan").title,
  alternates: { languages: { vi: "/tai-khoan", en: "/en/tai-khoan" } },
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const customer = await getCurrentCustomer();
  const initialUser = customer
    ? { ...customer, createdAt: customer.createdAt.toISOString() }
    : null;
  return (
    <SitePage bodyClass={getStaticPage("tai-khoan").bodyClass}>
      <AccountPageContent initialUser={initialUser} />
    </SitePage>
  );
}
