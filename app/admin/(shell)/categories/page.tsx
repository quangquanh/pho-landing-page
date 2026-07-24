import type { Metadata } from "next";
import { CategoriesListClient } from "@/components/admin/categories-list-client";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm | Đậu Homemade CMS",
  robots: { index: false, follow: false },
};

export default function AdminCategoriesPage() {
  return <CategoriesListClient />;
}
