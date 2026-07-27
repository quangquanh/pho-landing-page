import type { Metadata } from "next";
import { ArticleEditor } from "@/components/admin/article-editor";

export const metadata: Metadata = {
  title: "Tạo bài viết | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function NewArticlePage() {
  return <ArticleEditor />;
}
