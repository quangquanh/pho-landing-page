import type { Metadata } from "next";
import { CategoryEditor } from "@/components/admin/category-editor";

export const metadata: Metadata = {
  title: "Thêm danh mục | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function NewCategoryPage() {
  return <CategoryEditor />;
}
