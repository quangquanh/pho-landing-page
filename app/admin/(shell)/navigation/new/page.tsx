import type { Metadata } from "next";
import { NavigationEditor } from "@/components/admin/navigation-editor";

export const metadata: Metadata = {
  title: "Thêm mục menu | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function NewNavigationPage() {
  return <NavigationEditor />;
}
