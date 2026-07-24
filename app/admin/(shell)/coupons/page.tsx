import type { Metadata } from "next";
import { CouponsListClient } from "@/components/admin/coupons-list-client";

export const metadata: Metadata = {
  title: "Mã giảm giá | Đậu Homemade CMS",
  robots: { index: false, follow: false },
};

export default function AdminCouponsPage() {
  return <CouponsListClient />;
}
