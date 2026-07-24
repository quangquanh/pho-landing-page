import type { Metadata } from "next";
import { SettingsFormClient } from "@/components/admin/settings-form-client";

export const metadata: Metadata = {
  title: "Thiết lập bán hàng | Đậu Homemade CMS",
  robots: { index: false, follow: false },
};

export default function AdminSettingsPage() {
  return <SettingsFormClient />;
}
