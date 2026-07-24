import type { Metadata } from "next";
import { ArticlesListClient } from "@/components/admin/articles-list-client";

export const metadata: Metadata = {
  title: "Bài viết | Đậu Homemade CMS",
  robots: { index: false, follow: false },
};

export default function AdminArticlesPage() {
  return <ArticlesListClient />;
}
