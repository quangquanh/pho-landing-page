import type { Metadata } from "next";
import { NavigationListClient } from "@/components/admin/navigation-list-client";

export const metadata: Metadata = {
  title: "Menu điều hướng | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminNavigationPage() {
  return <NavigationListClient />;
}
