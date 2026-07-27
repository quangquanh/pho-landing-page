import type { Metadata } from "next";
import { ReservationsListClient } from "@/components/admin/reservations-list-client";

export const metadata: Metadata = {
  title: "Đặt bàn | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminReservationsPage() {
  return <ReservationsListClient />;
}
