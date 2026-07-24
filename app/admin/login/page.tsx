import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getCurrentCustomer } from "@/src/server/auth/customer-session";

export const metadata: Metadata = {
  title: "Đăng nhập quản trị | Đậu Homemade",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const user = await getCurrentCustomer();
  if (user?.role === "admin") {
    redirect("/admin");
  }
  return <AdminLoginForm />;
}
