import type { Metadata } from "next";
import { PuppetBookingsListClient } from "@/components/admin/puppet-bookings-list-client";

export const metadata: Metadata = {
  title: "Đăng ký múa rối | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminPuppetBookingsPage() {
  return <PuppetBookingsListClient />;
}
