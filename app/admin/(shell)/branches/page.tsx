import type { Metadata } from "next";
import { BranchesListClient } from "@/components/admin/branches-list-client";

export const metadata: Metadata = {
  title: "Chi nhánh | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminBranchesPage() {
  return <BranchesListClient />;
}
