import type { Metadata } from "next";
import { CouponEditor } from "@/components/admin/coupon-editor";

export const metadata: Metadata = {
  title: "Tạo mã giảm giá | Đậu Homemade CMS",
  robots: { index: false, follow: false },
};

export default function NewCouponPage() {
  return <CouponEditor />;
}
