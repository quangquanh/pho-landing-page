import type { Metadata } from "next";
import { OrdersListClient } from "@/components/admin/orders-list-client";

export const metadata: Metadata = {
  title: "Đơn hàng | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminOrdersPage() {
  return <OrdersListClient />;
}
