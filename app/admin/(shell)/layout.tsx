import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { getCurrentCustomer } from "@/src/server/auth/customer-session";

export default async function AdminShellLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentCustomer();
  if (!user || user.role !== "admin") {
    redirect("/admin/login");
  }
  return <AdminShell adminName={user.fullName || user.email}>{children}</AdminShell>;
}
