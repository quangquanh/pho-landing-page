import type { Metadata } from "next";
import { JobEditor } from "@/components/admin/job-editor";

export const metadata: Metadata = {
  title: "Đăng tuyển dụng | Đậu Homemade CMS",
  robots: { index: false, follow: false },
};

export default function NewJobPage() {
  return <JobEditor />;
}
