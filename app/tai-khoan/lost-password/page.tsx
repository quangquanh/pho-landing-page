import type { Metadata } from "next";
import PasswordReset from "@/components/account/password-reset";
import SitePage from "@/components/site/site-page";

export const metadata: Metadata = {
  title: "Quên mật khẩu | Bún Quê Cô Nga",
  robots: { index: false, follow: true },
};

export default function LostPasswordPage() {
  return (
    <SitePage bodyClass="woocommerce-account wp-theme-bundau woocommerce-page">
      <PasswordReset />
    </SitePage>
  );
}
