import type { Metadata } from "next";
import { JobEditor } from "@/components/admin/job-editor";

export const metadata: Metadata = {
  title: "Chỉnh sửa tin tuyển dụng | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default async function EditJobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <JobEditor jobSlug={slug} />;
}
