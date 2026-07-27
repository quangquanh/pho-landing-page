import type { Metadata } from "next";
import { SettingsFormClient } from "@/components/admin/settings-form-client";

export const metadata: Metadata = {
  title: "Thiết lập bán hàng | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminSettingsPage() {
  return <SettingsFormClient />;
}
