import type { Metadata } from "next";
import PasswordReset from "@/components/account/password-reset";
import SitePage from "@/components/site/site-page";

export const metadata: Metadata = {
  title: "Đặt lại mật khẩu | Bún Quê Cô Nga",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : undefined;
  return (
    <SitePage bodyClass="woocommerce-account wp-theme-bundau woocommerce-page">
      <PasswordReset token={token} />
    </SitePage>
  );
}
