import type { Metadata } from "next";
import { JobsListClient } from "@/components/admin/jobs-list-client";

export const metadata: Metadata = {
  title: "Tuyển dụng | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminJobsPage() {
  return <JobsListClient />;
}
