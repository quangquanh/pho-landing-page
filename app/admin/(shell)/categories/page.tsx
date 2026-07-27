import type { Metadata } from "next";
import { CategoriesListClient } from "@/components/admin/categories-list-client";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminCategoriesPage() {
  return <CategoriesListClient />;
}
